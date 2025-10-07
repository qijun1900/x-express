#!/usr/bin/env node

/**
 * x-express 数据库初始化脚本
 * 用于初始化项目数据库，创建必要的集合和初始数据
 */

const { dbManager } = require('../db/database');
const { Test } = require('../models');

class DatabaseInitializer {
  constructor() {
    this.collections = [];
    this.initialData = [];
  }

  /**
   * 初始化数据库
   */
  async initialize() {
    console.log(' [x-express] 开始初始化数据库...');
    
    try {
      // 1. 连接数据库
      await this.connectDatabase();
      
      // 2. 检查并创建集合
      await this.createCollections();
      
      // 3. 插入初始数据
      await this.insertInitialData();
      
      // 4. 验证数据库状态
      await this.verifyDatabase();
      
      console.log(' [x-express] 数据库初始化完成！');
      
    } catch (error) {
      console.error(' [x-express] 数据库初始化失败:', error.message);
      throw error;
    }
  }

  /**
   * 连接数据库
   */
  async connectDatabase() {
    console.log(' [x-express] 正在连接数据库...');
    
    try {
      await dbManager.connect();
      console.log(' [x-express] 数据库连接成功');
      
      // 获取并显示数据库信息
      const status = dbManager.getStatus();
      console.log(` [x-express] 数据库信息:`);
      console.log(`   - 名称: ${status.name}`);
      console.log(`   - 主机: ${status.host}:${status.port}`);
      console.log(`   - 状态: ${status.status}`);
      
    } catch (error) {
      console.error(' [x-express] 数据库连接失败:', error.message);
      console.log('\n [x-express] 请确保MongoDB已安装并正在运行:');
      console.log('   - Windows: 启动MongoDB服务');
      console.log('   - Docker: docker run -d -p 27017:27017 mongo');
      console.log('   - 本地安装: mongod --dbpath /path/to/data');
      throw error;
    }
  }

  /**
   * 创建集合
   */
  async createCollections() {
    console.log(' [x-express] 正在检查和创建集合...');
    
    try {
      const mongoose = require('mongoose');
      const db = mongoose.connection.db;
      
      // 获取现有集合
      const existingCollections = await db.listCollections().toArray();
      const existingNames = existingCollections.map(col => col.name);
      
      console.log(` [x-express] 现有集合: ${existingNames.length > 0 ? existingNames.join(', ') : '无'}`);
      
      // 确保Test模型集合存在（通过访问模型自动创建）
      const testCount = await Test.countDocuments();
      console.log(` [x-express] tests 集合已准备就绪 (当前文档数: ${testCount})`);
      
      this.collections = ['tests'];
      
    } catch (error) {
      console.error(' [x-express] 创建集合失败:', error.message);
      throw error;
    }
  }

  /**
   * 插入初始数据
   */
  async insertInitialData() {
    console.log(' [x-express] 正在插入初始数据...');
    
    try {
      // 检查是否已有测试数据
      const existingTests = await Test.countDocuments();
      
      if (existingTests > 0) {
        console.log(`  [x-express] 已存在 ${existingTests} 条测试数据，跳过初始数据插入`);
        return;
      }
      
      // 创建初始测试数据
      const initialTests = [
        {
          name: '数据库连接测试',
          description: '验证数据库连接和基本操作功能',
          status: 'active'
        },
        {
          name: 'API接口测试',
          description: '测试基础API接口响应',
          status: 'active'
        },
        {
          name: '模型验证测试',
          description: '验证数据模型的字段验证功能',
          status: 'active'
        }
      ];
      
      // 批量插入数据
      const insertedTests = await Test.insertMany(initialTests);
      console.log(` [x-express] 成功插入 ${insertedTests.length} 条初始测试数据`);
      
      this.initialData = insertedTests;
      
    } catch (error) {
      console.error(' [x-express] 插入初始数据失败:', error.message);
      throw error;
    }
  }

  /**
   * 验证数据库状态
   */
  async verifyDatabase() {
    console.log(' [x-express] 正在验证数据库状态...');
    
    try {
      // 检查数据库健康状态
      const isHealthy = dbManager.isHealthy();
      console.log(` [x-express] 数据库健康状态: ${isHealthy ? '健康' : '异常'}`);
      
      if (!isHealthy) {
        throw new Error('数据库健康检查失败');
      }
      
      // 获取数据库统计信息
      const stats = await dbManager.getStats();
      console.log(` [x-express] 数据库统计:`);
      console.log(`   - 集合数量: ${stats.collections}`);
      console.log(`   - 文档数量: ${stats.objects}`);
      console.log(`   - 数据大小: ${(stats.dataSize / 1024).toFixed(2)} KB`);
      
      // 验证测试数据
      const testCount = await Test.countDocuments();
      const activeTests = await Test.findActive();
      
      console.log(` [x-express] 数据验证:`);
      console.log(`   - 总测试数据: ${testCount} 条`);
      console.log(`   - 活跃测试数据: ${activeTests.length} 条`);
      
      console.log(' [x-express] 数据库验证通过');
      
    } catch (error) {
      console.error(' [x-express] 数据库验证失败:', error.message);
      throw error;
    }
  }

  /**
   * 清理资源
   */
  async cleanup() {
    try {
      await dbManager.disconnect();
      console.log(' [x-express] 数据库连接已清理');
    } catch (error) {
      console.error(' [x-express] 清理资源失败:', error.message);
    }
  }
}

// 主执行函数
async function main() {
  const initializer = new DatabaseInitializer();
  
  try {
    await initializer.initialize();
    console.log('\n [x-express] 数据库初始化成功完成！');
    console.log('现在您可以启动应用程序: npm start');
    
  } catch (error) {
    console.error('\n [x-express] 数据库初始化失败:', error.message);
    process.exit(1);
    
  } finally {
    await initializer.cleanup();
    process.exit(0);
  }
}

// 如果直接运行此脚本，则执行初始化
if (require.main === module) {
  main();
}

module.exports = DatabaseInitializer;