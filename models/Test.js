/**
 * x-express 测试模型
 * 最简单的数据模型示例
 */

const mongoose = require('mongoose');

// 测试模型Schema定义
const testSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, '名称不能为空'],
    trim: true,
    maxlength: [100, '名称不能超过100个字符']
  },
  description: {
    type: String,
    trim: true,
    maxlength: [500, '描述不能超过500个字符'],
    default: ''
  },
  status: {
    type: String,
    enum: ['active', 'inactive'],
    default: 'active'
  }
}, {
  timestamps: true // 自动添加createdAt和updatedAt字段
});

// 静态方法：获取所有活跃的测试数据
testSchema.statics.findActive = function() {
  return this.find({ status: 'active' });
};

// 静态方法：根据名称搜索
testSchema.statics.findByName = function(name) {
  return this.find({ 
    name: new RegExp(name, 'i'),
    status: 'active'
  });
};

// 实例方法：切换状态
testSchema.methods.toggleStatus = function() {
  this.status = this.status === 'active' ? 'inactive' : 'active';
  return this.save();
};

// 索引优化
testSchema.index({ name: 1 });
testSchema.index({ status: 1 });
testSchema.index({ createdAt: -1 });

// 创建并导出模型
const Test = mongoose.model('Test', testSchema);

module.exports = Test;