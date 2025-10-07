/**
 * x-express API路由文件
 * 处理 /api 路径下的所有API请求
 */

const express = require('express');
const router = express.Router();

// API根路径
router.get('/', function(req, res, next) {
  res.json({
    success: true,
    message: 'x-express API 接口',
    data: {
      version: 'v1',
      timestamp: new Date().toISOString(),
      availableEndpoints: [
        'GET /api - API信息',
        'GET /api/status - API状态',
        'GET /api/test - 测试接口'
      ]
    }
  });
});

// API状态检查
router.get('/status', function(req, res, next) {
  const { dbManager } = require('../db/database');
  
  res.json({
    success: true,
    data: {
      api: 'running',
      database: dbManager.isHealthy() ? 'connected' : 'disconnected',
      timestamp: new Date().toISOString(),
      uptime: process.uptime()
    }
  });
});

// 测试接口
router.get('/test', function(req, res, next) {
  res.json({
    success: true,
    message: 'API测试接口响应正常',
    data: {
      method: req.method,
      path: req.path,
      timestamp: new Date().toISOString(),
      requestId: Math.random().toString(36).substr(2, 9)
    }
  });
});

// POST测试接口
router.post('/test', function(req, res, next) {
  res.json({
    success: true,
    message: 'POST请求测试成功',
    data: {
      receivedData: req.body,
      timestamp: new Date().toISOString(),
      requestId: Math.random().toString(36).substr(2, 9)
    }
  });
});

module.exports = router;