/**
 * x-express 数据库连接管理器
 * 支持多种环境配置和数据库连接
 * 专门为x-express项目优化的数据库管理
 */

const mongoose = require('mongoose');
require('dotenv').config();

// 导入配置文件
const localConfig = require('../config/db.config');
const cloudConfig = require('../config/cloud.mongo.config');

class DatabaseManager {
  constructor() {
    this.connection = null;
    this.isConnected = false;
    this.retryCount = 0;
    this.maxRetries = 5;
    this.retryDelay = 5000; // 5秒
  }

  /**
   * 获取数据库连接字符串
   */
  getConnectionString() {
    const provider = process.env.MONGO_PROVIDER || 'local';
    
    console.log(` [x-express] 数据库提供商: ${provider}`);
    
    switch (provider) {
      case 'cloud':
        // 云数据库配置 - 优先使用环境变量，其次使用配置文件
        if (process.env.MONGO_CLOUD_URI) {
          console.log(' [x-express] 使用云数据库URI配置');
          return process.env.MONGO_CLOUD_URI;
        }
        
        const { username, password, host, port, databasename, authSource } = cloudConfig;
        
        if (!username || !password || !host) {
          throw new Error('云数据库配置缺少必要的用户名、密码或主机信息，请检查配置文件是否存在并正确');
        }
        
        console.log(' [x-express] 使用云数据库配置文件配置');
        return `mongodb://${username}:${password}@${host}:${port}/${databasename}?authSource=${authSource}`;
        
      case 'local':
      default:
        // 本地数据库配置 - 优先使用环境变量，其次使用配置文件
        const { DBHOST, DBPORT, DBNAME } = localConfig;
        console.log(` [x-express] 使用本地数据库，数据库名: ${DBNAME}`);
        return `mongodb://${DBHOST}:${DBPORT}/${DBNAME}`;
    }
  }

  /**
   * 获取连接选项
   */
  getConnectionOptions() {
    const provider = process.env.MONGO_PROVIDER || 'local';
    
    const baseOptions = {
      // 使用Mongoose 8.x数据库连接选项
      serverSelectionTimeoutMS: 30000, // 30秒
      socketTimeoutMS: 45000, // 45秒
      maxPoolSize: 10, // 连接池大小
      minPoolSize: 1,
      maxIdleTimeMS: 30000,
      bufferCommands: false, // 禁用缓冲
    };

    if (provider === 'cloud') {
      return {
        ...baseOptions,
        authSource: 'admin'
      };
    }

    return baseOptions;
  }

  /**
   * 连接数据库
   */
  async connect() {
    try {
      const connectionString = this.getConnectionString();
      const options = this.getConnectionOptions();
      
      console.log(` [x-express] 连接数据库... (提供商: ${process.env.MONGO_PROVIDER || 'local'})`);
      
      this.connection = await mongoose.connect(connectionString, options);
      this.isConnected = true;
      this.retryCount = 0;
      
      console.log(' [x-express] 数据库连接成功');
      console.log(` [x-express] 连接的数据库: ${mongoose.connection.name}`);
      
      // 设置事件监听
      this.setupEventListeners();
      
      return this.connection;
    } catch (error) {
      console.error(' [x-express] 数据库连接失败:', error.message);
      
      if (this.retryCount < this.maxRetries) {
        this.retryCount++;
        console.log(` [x-express] ${this.retryDelay/1000}秒后第${this.retryCount}次重试...`);
        
        await new Promise(resolve => setTimeout(resolve, this.retryDelay));
        return this.connect();
      } else {
        throw new Error(`[x-express] 数据库连接失败，已重试${this.maxRetries}次: ${error.message}`);
      }
    }
  }

  /**
   * 设置事件监听
   */
  setupEventListeners() {
    const connection = mongoose.connection;
    
    connection.on('connected', () => {
      console.log(' [x-express] Mongoose 连接成功');
      this.isConnected = true;
    });
    
    connection.on('error', (error) => {
      console.error(' [x-express] Mongoose 连接错误:', error);
      this.isConnected = false;
    });
    
    connection.on('disconnected', () => {
      console.log(' [x-express] Mongoose 连接断开');
      this.isConnected = false;
    });
    
    connection.on('reconnected', () => {
      console.log(' [x-express] Mongoose 重新连接成功');
      this.isConnected = true;
    });
    
    // 优雅关闭
    process.on('SIGINT', async () => {
      console.log(' [x-express] 收到关闭信号，正在关闭数据库连接...');
      await this.disconnect();
      process.exit(0);
    });
  }

  /**
   * 关闭数据库连接
   */
  async disconnect() {
    try {
      if (this.connection) {
        await mongoose.disconnect();
        this.isConnected = false;
        console.log(' [x-express] 数据库连接已关闭');
      }
    } catch (error) {
      console.error(' [x-express] 关闭数据库连接时出错:', error);
      throw error;
    }
  }

  /**
   * 获取数据库连接状态
   */
  isHealthy() {
    return this.isConnected && mongoose.connection.readyState === 1;
  }

  /**
   * 获取连接状态信息
   */
  getStatus() {
    const states = {
      0: 'disconnected',
      1: 'connected',
      2: 'connecting',
      3: 'disconnecting'
    };
    
    return {
      isConnected: this.isConnected,
      readyState: mongoose.connection.readyState,
      status: states[mongoose.connection.readyState] || 'unknown',
      host: mongoose.connection.host,
      port: mongoose.connection.port,
      name: mongoose.connection.name
    };
  }

  /**
   * 获取数据库统计信息
   */
  async getStats() {
    try {
      if (!this.isHealthy()) {
        throw new Error('数据库未连接');
      }
      
      const admin = mongoose.connection.db.admin();
      const stats = await mongoose.connection.db.stats();
      
      return {
        database: mongoose.connection.name,
        collections: stats.collections,
        dataSize: stats.dataSize,
        storageSize: stats.storageSize,
        indexSize: stats.indexSize,
        objects: stats.objects
      };
    } catch (error) {
      console.error(' [x-express] 获取数据库统计信息失败:', error);
      throw error;
    }
  }
}

// 创建数据库管理器实例
const dbManager = new DatabaseManager();

// 导出数据库管理器
module.exports = {
  dbManager,
  // 数据库连接的便捷方法
  connect: (success, error) => {
    dbManager.connect()
      .then(() => {
        if (success) success();
      })
      .catch((err) => {
        if (error) error(err);
        else throw err;
      });
  }
};