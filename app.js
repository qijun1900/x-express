/**
 * x-express 主应用文件
 * Express应用的核心配置和中间件设置
 */

const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const cors = require('cors');
const createError = require('http-errors');
require('dotenv').config();

// 导入数据库连接
const { dbManager } = require('./db/database');

// 导入路由模块
const indexRouter = require('./routes/index');
const apiRouter = require('./routes/api');

const app = express();

// 基础中间件配置
app.use(logger(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: false, limit: '10mb' }));
app.use(cookieParser());

// 静态文件服务
app.use(express.static(path.join(__dirname, 'public')));

// CORS跨域配置
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? ['http://localhost:8080', 'http://127.0.0.1:8080'] // 生产环境指定允许的域名
    : '*', // 开发环境允许所有域名
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Origin', 'X-Requested-With', 'Content-Type', 'Accept', 'Authorization', 'Cache-Control']
}));

// 健康检查路由
app.get('/health', async (req, res) => {
  try {
    const dbStatus = dbManager.getStatus();
    const dbStats = dbManager.isHealthy() ? await dbManager.getStats() : null;
    
    res.json({
      status: 'ok',
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV || 'development',
      version: process.env.APP_VERSION || '1.0.0',
      database: {
        ...dbStatus,
        stats: dbStats
      },
      uptime: process.uptime()
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      timestamp: new Date().toISOString(),
      error: error.message,
      database: dbManager.getStatus()
    });
  }
});

// API信息路由
app.get('/info', (req, res) => {
  res.json({
    name: process.env.APP_NAME || 'x-express',
    version: process.env.APP_VERSION || '1.0.0',
    description: process.env.APP_DESCRIPTION || '基础Express架构项目',
    environment: process.env.NODE_ENV || 'development',
    timestamp: new Date().toISOString()
  });
});

// 注册路由
app.use('/', indexRouter);
app.use('/api', apiRouter);

// 404错误处理
app.use(function(req, res, next) {
  next(createError(404, `路由 ${req.originalUrl} 未找到`));
});

// 全局错误处理器
app.use(function(err, req, res, next) {
  // 设置错误信息
  res.locals.message = err.message;
  res.locals.error = process.env.NODE_ENV === 'development' ? err : {};

  // 记录错误日志
  console.error(`❌ [x-express] 错误: ${err.message}`);
  if (process.env.NODE_ENV === 'development') {
    console.error(err.stack);
  }

  // 返回JSON错误响应
  res.status(err.status || 500).json({
    success: false,
    error: {
      message: err.message,
      status: err.status || 500,
      timestamp: new Date().toISOString()
    },
    ...(process.env.NODE_ENV === 'development' && { 
      stack: err.stack,
      details: err 
    })
  });
});

module.exports = app;