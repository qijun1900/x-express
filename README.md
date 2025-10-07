# x-express

[![Node.js Version](https://img.shields.io/badge/node-%3E%3D16.0.0-brightgreen.svg)](https://nodejs.org/)
[![Express Version](https://img.shields.io/badge/express-4.21%2B-blue.svg)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/mongodb-5.0%2B-green.svg)](https://www.mongodb.com/)
[![Docker](https://img.shields.io/badge/docker-20.10%2B-blue.svg)](https://www.docker.com/)
[![License](https://img.shields.io/badge/license-MIT-yellow.svg)](./LICENSE)

基础Express架构项目，连接到MongoDB数据库 `x-express`。

🚀 **开箱即用的Express + MongoDB全栈应用模板**

- ✅ **一键部署**: Docker Compose一键启动
- ✅ **生产就绪**: 完整的生产环境配置
- ✅ **开发友好**: 热重载 + 详细文档
- ✅ **安全可靠**: JWT认证 + 加密存储

## 📚 目录

- [🚀 项目特性](#-项目特性)
- [📁 项目结构](#-项目结构)
- [⚡ 快速开始](#-快速开始)
  - [Docker 部署（推荐）](#docker-部署推荐)
  - [传统部署](#传统部署)
- [🚀 快速开始指南](#-快速开始指南)
- [🐳 Docker 部署详解](#-docker-部署详解)
- [💻 部署脚本使用](#-部署脚本使用)
- [🔌 API端点](#-api端点)
- [📋 数据模型](#-数据模型)
- [🏗️ 数据库配置](#️-数据库配置)
- [📋 环境变量配置](#-环境变量配置)
- [💻 开发说明](#-开发说明)
- [🏢 生产环境最佳实践](#-生产环境最佳实践)
- [🔧 故障排除](#-故障排除)
- [📜 许可证](#-许可证)

---

## 🚀 项目特性
- **Express.js 4.21+** - 现代化的Node.js Web框架
- **MongoDB 8.x** - 高性能NoSQL数据库
- **Mongoose 8.x** - 优雅的MongoDB对象建模

### 🔧 开发体验
- **热重载开发** - 使用node-dev实现代码变更自动重启
- **多环境配置** - 支持开发、测试、生产环境
- **环境变量管理** - 完整的.env配置示例
- **错误处理** - 全局错误处理中间件

### 🛡️ 安全特性
- **JWT身份认证** - JSON Web Token支持
- **密码加密** - BCrypt密码哈希
- **CORS跨域** - 可配置的跨域资源共享
- **安全头部** - 生产环境安全配置

### 📊 监控运维
- **健康检查** - `/health` 端点监控应用状态
- **应用信息** - `/info` 端点显示版本信息
- **数据库状态** - 实时数据库连接状态监控
- **优雅关闭** - 信号处理和资源清理

### 🐳 容器化部署
- **Docker支持** - 完整的容器化配置
- **Docker Compose** - 一键启动整套服务
- **多环境镜像** - 开发和生产环境配置
- **自动化脚本** - Linux/macOS和Windows部署脚本

### 🔄 数据库管理
- **连接池管理** - 自动连接重试和健康检查
- **多数据源** - 支持本地和云数据库配置
- **数据初始化** - 自动化数据库初始化脚本
- **模型示例** - 完整的Mongoose模型示例

## 📁 项目结构

```
x-express/
├── bin/
│   └── www                 # 应用启动文件
├── config/
│   ├── db.config.js        # 本地数据库配置
│   └── cloud.mongo.config.js # 云数据库配置
├── db/
│   └── database.js         # 数据库连接管理器
├── models/           
│   ├── Test.js             # 测试模型
│   └── index.js           # 模型导出文件
├── routes/
│   ├── index.js           # 主路由
│   └── api.js             # API路由
├── scripts/
│   └── init-database.js   # 数据库初始化脚本
├── app.js                 # Express应用主文件
├── package.json           # 项目依赖配置
├── .env.example           # 环境变量示例
├── .env.production.example # 生产环境变量示例
├── .gitignore             # Git忽略文件
├── .dockerignore          # Docker忽略文件
├── Dockerfile             # Docker镜像构建文件
├── docker-compose.yml     # 开发环境Docker编排
├── docker-compose.prod.yml # 生产环境Docker编排
├── mongod.conf            # MongoDB生产配置
├── deploy.sh              # Linux/macOS部署脚本
├── deploy.bat             # Windows部署脚本
├── DEPLOY.md              # 详细部署文档
└── README.md              # 项目说明文档
```

## ⚡ 快速开始

### Docker 部署（推荐）

**前提条件:**
- Docker 20.10+
- Docker Compose 2.0+

**一键启动:**
```bash
# 克隆项目
git clone <repository-url>
cd x-express

# 启动开发环境
docker-compose up -d

# 或使用部署脚本
# Linux/macOS
./deploy.sh dev

# Windows
deploy.bat dev
```

**验证部署:**
- 🏠 应用地址: http://localhost:3000
- ❤️ 健康检查: http://localhost:3000/health
- 🔌 API接口: http://localhost:3000/api
- 📋 应用信息: http://localhost:3000/info

### 传统部署

**前提条件:**
- Node.js 16+
- MongoDB 5.0+
- npm 8+

## 安装和运行

### 1. 安装依赖
```bash
cd x-express
npm install
```

### 2. 配置环境变量
复制 `.env.example` 为 `.env` 并根据您的环境修改配置：
```bash
# Windows
copy .env.example .env

# Linux/macOS
cp .env.example .env
```

### 3. 启动MongoDB
确保MongoDB服务正在运行：
```bash
# Windows
net start MongoDB

# macOS/Linux
sudo systemctl start mongod

# 或使用MongoDB Community Edition
mongod --config /usr/local/etc/mongod.conf
```

### 4. 初始化数据库（可选）
```bash
npm run db:init
```

### 5. 运行应用
```bash
# 开发环境 (热重载)
npm run dev

# 生产环境
npm run prod

# 普通启动
npm start

# 测试环境
npm run test
```

## 🐳 Docker 部署详解

### 开发环境
```bash
# 使用Docker Compose
docker-compose up -d

# 查看服务状态
docker-compose ps

# 查看应用日志
docker-compose logs -f app

# 停止服务
docker-compose down
```

### 生产环境
```bash
# 复制生产环境配置
cp .env.production.example .env.production
# 编辑 .env.production，设置安全的密码和密钥

# 启动生产环境
docker-compose -f docker-compose.prod.yml up -d

# 使用部署脚本
./deploy.sh prod  # Linux/macOS
deploy.bat prod   # Windows
```

### 常用Docker命令
```bash
# 重新构建镜像
docker-compose up --build -d

# 进入应用容器
docker-compose exec app sh

# 进入MongoDB容器
docker-compose exec mongodb mongosh

# 备份数据
docker-compose exec mongodb mongodump --out /data/backup

# 清理所有资源
docker-compose down -v --rmi all
```

## 💻 部署脚本使用

项目提供了自动化部署脚本，支持Linux/macOS和Windows：

### Linux/macOS部署脚本
```bash
# 使脚本可执行
chmod +x deploy.sh

# 部署开发环境
./deploy.sh dev

# 部署生产环境
./deploy.sh prod

# 查看服务状态
./deploy.sh status

# 查看应用日志
./deploy.sh logs app

# 健康检查
./deploy.sh health

# 停止所有服务
./deploy.sh stop

# 清理资源
./deploy.sh cleanup
```

### Windows部署脚本
# 部署开发环境
deploy.bat dev

# 部署生产环境
deploy.bat prod

# 查看服务状态
deploy.bat status

# 其他命令与Linux版本相同
```

## 🔌 API端点

### 🏠 基础端点
| 方法 | 路径 | 描述 | 返回格式 |
|------|------|------|----------|
| GET | `/` | 应用主页 | HTML/JSON |
| GET | `/health` | 健康检查 | JSON |
| GET | `/info` | 应用版本信息 | JSON |

### 🔌 API端点
| 方法 | 路径 | 描述 | 返回格式 |
|------|------|------|----------|
| GET | `/api` | API基础信息 | JSON |
| GET | `/api/test` | API测试接口 | JSON |
| POST | `/api/test` | API POST测试 | JSON |

### 📊 监控端点详情

#### 健康检查 `GET /health`
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "environment": "development",
  "version": "1.0.0",
  "database": {
    "connected": true,
    "stats": { ... }
  },
  "uptime": 123.456
}
```

#### 应用信息 `GET /info`
```json
{
  "name": "x-express",
  "version": "1.0.0",
  "description": "基础Express架构项目",
  "environment": "development",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## 🏗️ 数据库配置

项目支持多种环境的数据库配置：

### 💻 本地环境 (默认)
- **数据库名称**: `x-express`
- **主机**: `127.0.0.1`
- **端口**: `27017`
- **无认证**: 默认本地开发环境

### ☁️ 云环境配置
通过环境变量配置云数据库连接信息：

```bash
# 设置为云数据库模式
MONGO_PROVIDER=cloud

# 配置云数据库连接
MONGO_CLOUD_HOST=cluster0.xxxxx.mongodb.net
MONGO_CLOUD_USERNAME=your-username
MONGO_CLOUD_PASSWORD=your-password
MONGO_CLOUD_DATABASE=x-express
```

### 🐳 Docker环境数据库
在Docker环境中，数据库由docker-compose自动管理：

```yaml
# docker-compose.yml
services:
  mongodb:
    image: mongo:6.0
    environment:
      MONGO_INITDB_ROOT_USERNAME: admin
      MONGO_INITDB_ROOT_PASSWORD: 您的密码
    volumes:
      - mongodb_data:/data/db
```

### 🔍 数据库状态检查

```bash
# 检查数据库连接状态
curl http://localhost:3000/health | jq '.database'

# 直接连接MongoDB
# 本地环境
mongosh x-express

# Docker环境
docker-compose exec mongodb mongosh x-express
```

## 📋 环境变量配置

项目使用 `.env` 文件管理环境变量。请根据部署环境选择合适的配置模板：

### 配置文件说明
- `.env.example` - 开发环境配置模板
- `.env.production.example` - 生产环境配置模板
- `.env` - 实际配置文件（需要手动创建）

### 🔧 基础配置
| 变量名 | 说明 | 默认值 | 示例值 |
|--------|------|--------|--------|
| `NODE_ENV` | 运行环境 | development | development/production/test |
| `PORT` | 服务端口 | 3000 | 3000 |
| `HOST` | 绑定地址 | 0.0.0.0 | 0.0.0.0/localhost |

### 🗄️ 数据库配置
| 变量名 | 说明 | 默认值 | 示例值 |
|--------|------|--------|--------|
| `MONGO_PROVIDER` | 数据库提供商 | local | local/cloud |
| `MONGO_LOCAL_HOST` | 本地数据库主机 | 127.0.0.1 | 127.0.0.1 |
| `MONGO_LOCAL_PORT` | 本地数据库端口 | 27017 | 27017 |
| `MONGO_LOCAL_DATABASE` | 数据库名称 | x-express | x-express |
| `MONGO_CLOUD_HOST` | 云数据库主机 | - | cluster0.xxxxx.mongodb.net |
| `MONGO_CLOUD_USERNAME` | 云数据库用户名 | - | username |
| `MONGO_CLOUD_PASSWORD` | 云数据库密码 | - | password |
| `MONGO_CLOUD_DATABASE` | 云数据库名称 | x-express | x-express |
| `MONGO_CLOUD_AUTH_SOURCE` | 认证数据库 | admin | admin |

### 🔐 安全配置
| 变量名 | 说明 | 默认值 | 安全建议 |
|--------|------|--------|-----------|
| `JWT_SECRET` | JWT签名密钥 | x-express-secret-key | 使用复杂随机字符串 |
| `JWT_EXPIRES_IN` | JWT过期时间 | 7d | 7d/24h/30m |

### 📱 应用信息
| 变量名 | 说明 | 默认值 | 示例值 |
|--------|------|--------|--------|
| `APP_NAME` | 应用名称 | x-express | x-express |
| `APP_VERSION` | 应用版本 | 1.0.0 | 1.0.0 |
| `APP_DESCRIPTION` | 应用描述 | 基础Express架构项目 | 项目描述 |

### 📊 日志配置
| 变量名 | 说明 | 默认值 | 可选值 |
|--------|------|--------|--------|
| `LOG_LEVEL` | 日志级别 | info | error/warn/info/debug |

### 🐳 Docker配置（仅Docker环境）
| 变量名 | 说明 | 默认值 | 安全建议 |
|--------|------|--------|-----------|
| `MONGO_ROOT_USERNAME` | MongoDB管理员用户 | admin | 修改默认用户名 |
| `MONGO_ROOT_PASSWORD` | MongoDB管理员密码 | - | **必须设置强密码** |

### ⚠️ 安全提醒
1. **生产环境必须**：
   - 修改 `JWT_SECRET` 为复杂随机字符串
   - 设置强密码用于 `MONGO_ROOT_PASSWORD`
   - 不要在代码中硬编码密码

2. **配置文件安全**：
   - `.env` 文件已添加到 `.gitignore`
   - 不要将生产环境配置提交到代码仓库
   - 使用环境变量或密钥管理服务存储敏感信息

## 📋 数据模型

### Test 测试模型
位置：`models/Test.js`

**字段结构：**
- `name` (String, 必填) - 测试名称
- `description` (String) - 测试描述
- `status` (String, 枚举) - 状态：active/inactive
- `createdAt` (Date) - 创建时间
- `updatedAt` (Date) - 更新时间

**功能特性：**
- 自动时间戳管理
- 数据验证和约束
- 索引优化
- 静态方法和实例方法示例
- 完整的CRUD操作封装

**使用示例：**
```javascript
const Test = require('./models/Test');

// 创建测试数据
const test = new Test({
  name: '测试项目',
  description: '这是一个测试描述',
  status: 'active'
});

const result = await test.save();
```

## 🚀 快速开始指南

### 🎯 5分钟快速体验

```bash
# 1. 克隆项目
git clone <repository-url>
cd x-express

# 2. 一键启动（需要Docker）
docker-compose up -d

# 3. 验证部署
curl http://localhost:3000/health

# 4. 查看日志
docker-compose logs -f app

# 5. 停止服务
docker-compose down
```

### 📋 开发环境设置清单

- [ ] ✅ 安装Node.js 16+
- [ ] ✅ 安装MongoDB 5.0+
- [ ] ✅ 安装Docker 20.10+ (可选)
- [ ] ✅ 克隆项目代码
- [ ] ✅ 复制并配置`.env`文件
- [ ] ✅ 安装依赖：`npm install`
- [ ] ✅ 启动MongoDB服务
- [ ] ✅ 运行应用：`npm run dev`
- [ ] ✅ 验证：访问 http://localhost:3000/health

## 💻 开发说明

### 开发工具链
- **热重载开发**: 使用 `node-dev` 实现代码变更自动重启
- **跨平台支持**: 使用 `cross-env` 确保环境变量跨平台兼容
- **密码安全**: BCrypt自动密码哈希和盐值处理
- **时间处理**: Moment.js提供强大的时间操作功能

### 技术栈版本
- **Node.js**: 16.x+
- **Express**: 4.21.x
- **MongoDB**: 5.0+
- **Mongoose**: 8.10.x
- **Docker**: 20.10+

### 开发特性
- **完整错误处理**: 全局错误中间件和自定义错误类型
- **优雅关闭**: 信号处理确保应用正确关闭和资源清理
- **健康监控**: 实时应用和数据库状态监控
- **日志管理**: Morgan HTTP请求日志记录
- **安全配置**: 生产环境安全头部和CORS配置

### 开发最佳实践
1. **环境隔离**: 开发、测试、生产环境完全分离
2. **配置管理**: 敏感信息通过环境变量管理
3. **错误处理**: 统一的错误响应格式
4. **代码组织**: 清晰的MVC架构分层
5. **数据库设计**: Mongoose模式和验证

### NPM脚本说明
```bash
npm start      # 标准启动（node-dev）
npm run dev    # 开发环境启动
npm run prod   # 生产环境启动  
npm run test   # 测试环境启动
npm run db:init # 数据库初始化
```

## 🏢 生产环境最佳实践

1. **安全配置**
   - 修改默认密码和JWT密钥
   - 使用强随机密码
   - 配置防火墙规则
   - 启用HTTPS

2. **性能优化**
   - 设置适当的资源限制
   - 配置日志轮转
   - 监控容器资源使用
   - 使用反向代理

3. **数据安全**
   - 定期备份数据库
   - 配置数据卷持久化
   - 监控数据库性能
   - 设置访问控制

## 🔧 故障排除

详细的故障排除指南请参考 [`DEPLOY.md`](./DEPLOY.md) 文档。

### 🐳 Docker 环境常见问题

#### 1. 端口被占用
```bash
# 查看端口占用
# Windows
netstat -ano | findstr :3000
netstat -ano | findstr :27017

# Linux/macOS
lsof -i :3000
lsof -i :27017

# 解决方案：修改docker-compose.yml中的端口映射
# 例如："3001:3000" 将外部端口改为3001
```

#### 2. 容器启动失败
```bash
# 查看容器状态
docker-compose ps

# 查看详细日志
docker-compose logs app
docker-compose logs mongodb

# 重新构建和启动
docker-compose down
docker-compose up --build -d
```

#### 3. 数据库连接失败
```bash
# 检查MongoDB容器状态
docker-compose exec mongodb mongosh --eval "db.adminCommand('ping')"

# 重启MongoDB服务
docker-compose restart mongodb

# 检查网络连接
docker network ls
docker-compose exec app ping mongodb
```

#### 4. 数据持久化问题
```bash
# 查看数据卷
docker volume ls

# 清理数据卷（谨慎使用）
docker-compose down -v

# 备份MongoDB数据
docker-compose exec mongodb mongodump --out /data/backup
```

### 💻 传统环境常见问题

#### 1. Node.js 版本问题
```bash
# 检查Node.js版本
node --version
# 应该是 16.x 或更高版本

# 检查npm版本
npm --version
```

#### 2. 依赖安装失败
```bash
# 清除缓存并重新安装
npm cache clean --force
rm -rf node_modules package-lock.json
npm install

# 或者使用yarn
yarn install
```

#### 3. MongoDB连接失败
```bash
# 检查MongoDB服务状态
# Windows
net start MongoDB
sc query MongoDB

# Linux/macOS
sudo systemctl status mongod
sudo systemctl start mongod

# 检查MongoDB连接
mongosh --eval "db.adminCommand('ping')"
```

#### 4. 环境变量配置错误
```bash
# 检查.env文件是否存在
ls -la .env

# 检查环境变量格式
# 确保没有空格，使用等号分隔
# 错误：NODE_ENV = development
# 正确：NODE_ENV=development
```

### 🔍 调试技巧

#### 1. 应用日志监控
```bash
# Docker环境实时日志
docker-compose logs -f app

# 传统环境启动时查看输出
npm run dev
```

#### 2. 健康检查接口
```bash
# 查看应用状态
curl http://localhost:3000/health

# 查看应用信息
curl http://localhost:3000/info

# 测试API端点
curl http://localhost:3000/api
```

#### 3. 数据库调试
```bash
# 进入MongoDB容器
docker-compose exec mongodb mongosh

# 或本地MongoDB
mongosh x-express

# 检查数据库状态
db.adminCommand('ping')
show dbs
use x-express
show collections
```

### 🛠️ 常用命令集合

#### Docker 环境管理
```bash
# 启动所有服务
docker-compose up -d

# 停止所有服务
docker-compose down

# 重启特定服务
docker-compose restart app

# 查看资源使用
docker stats

# 清理所有资源（谨慎使用）
docker-compose down -v --rmi all
docker system prune -a
```

#### 传统环境管理
```bash
# 查看进程ID
# Windows
tasklist | findstr node

# Linux/macOS
ps aux | grep node

# 杀死进程（如果需要）
# Windows
taskkill /PID <PID> /F

# Linux/macOS
kill -9 <PID>
```

### 🎯 性能问题排查

1. **内存泄漏**：使用 `node --inspect` 启动应用，用Chrome DevTools监控
2. **CPU占用高**：检查数据库查询和无限循环
3. **请求响应慢**：启用HTTP请求日志，分析炓颈接口

### 📞 获取帮助

如果遇到无法解决的问题：
1. 检查 [DEPLOY.md](./DEPLOY.md) 中的详细部署指南
2. 查看应用日志和错误信息
3. 确保所有配置正确且符合环境要求
4. 参考官方文档：Express.js、MongoDB、Docker

## 📜 许可证

本项目采用 [MIT 许可证](./LICENSE)。

```text
MIT License

Copyright (c) 2024 qijun1900

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

<div align="center">

**⭐ 如果这个项目对您有帮助，请给一个Star支持！⭐**

由 [qijun1900](https://github.com/qijun1900) 使用 ❤️ 制作

</div>