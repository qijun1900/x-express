/**
 * x-express 主路由文件
 * 处理根路径的请求
 */

const express = require('express');
const router = express.Router();

// 根路径 - 欢迎页面
router.get('/', function(req, res, next) {
  res.json({
    success: true,
    message: '欢迎使用 x-express API',
    data: {
      name: process.env.APP_NAME || 'x-express',
      author: process.env.APP_AUTHOR || 'qijun1900',
      version: process.env.APP_VERSION || '1.0.0',
      description: process.env.APP_DESCRIPTION || '基础Express架构项目',
      environment: process.env.NODE_ENV || 'development',
      timestamp: new Date().toISOString(),
      endpoints: {
        health: '/health',
        info: '/info',
        api: '/api'
      }
    }
  });
});

// 测试路由
router.get('/test', function(req, res, next) {
  res.json({
    success: true,
    message: '测试路由响应正常',
    timestamp: new Date().toISOString()
  });
});

module.exports = router;