// MongoDB初始化脚本
// 创建x-express数据库和用户

// 切换到admin数据库
db = db.getSiblingDB('admin');

// 创建x-express数据库用户
db.createUser({
  user: 'x-express-user',
  pwd: 'x-express-password',
  roles: [
    {
      role: 'readWrite',
      db: 'x-express'
    }
  ]
});

// 切换到x-express数据库
db = db.getSiblingDB('x-express');

// 创建初始集合（可选）
db.createCollection('tests');

// 插入一条测试数据
db.tests.insertOne({
  name: 'Docker初始化测试',
  message: 'MongoDB在Docker环境中成功初始化',
  createdAt: new Date()
});

print('MongoDB初始化完成！');
print('数据库: x-express');
print('用户: x-express-user');
print('已创建测试集合和数据');