# x-express

基础Express架构项目，连接到MongoDB数据库 `x-express`。

## 项目特性

- ? Express.js 框架
- ? MongoDB 数据库集成 (数据库名: x-express)
- ? Mongoose ODM
- ? 多环境配置支持 (本地/云)
- ? JWT 身份认证支持
- ? CORS 跨域支持
- ? 错误处理中间件
- ? 健康检查端点
- ? 优雅关闭处理
- ? 用户和产品模型示例
- ? Docker 容器化支持
- ? Docker Compose 一键部署
- ? 生产环境配置
- ? 自动化部署脚本

## 项目结构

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
├── public/                # 静态文件目录
├── app.js                 # Express应用主文件
├── package.json           # 项目依赖配置
├── .env                   # 环境变量配置
├── .env.example           # 环境变量示例
├── .env.production.example # 生产环境变量示例
├── Dockerfile             # Docker镜像构建文件
├── .dockerignore          # Docker忽略文件
├── docker-compose.yml     # 开发环境Docker编排
├── docker-compose.prod.yml # 生产环境Docker编排
├── init-mongo.js          # MongoDB初始化脚本
├── mongod.conf            # MongoDB生产配置
├── deploy.sh              # Linux/macOS部署脚本
├── deploy.bat             # Windows部署脚本
└── DEPLOY.md              # 详细部署文档
```

## 快速开始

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
- 应用地址: http://localhost:3000
- 健康检查: http://localhost:3000/health
- API接口: http://localhost:3000/api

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
cp .env.example .env
```

### 3. 启动MongoDB
确保MongoDB服务正在运行：
```bash
# Windows
net start MongoDB

# macOS/Linux
sudo systemctl start mongod
```

### 4. 运行应用
```bash
# 开发环境
npm run dev

# 生产环境
npm run prod

# 普通启动
npm start
```

## Docker 部署详解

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

## 部署脚本使用

项目提供了自动化部署脚本，支持Linux/macOS和Windows：

### Linux/macOS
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

### Windows
```batch
# 部署开发环境
deploy.bat dev

# 部署生产环境
deploy.bat prod

# 查看服务状态
deploy.bat status

# 其他命令与Linux版本相同
```

## API端点

### 基础端点
- `GET /` - 欢迎页面
- `GET /health` - 健康检查
- `GET /info` - 应用信息
- `GET /test` - 测试路由

### API端点
- `GET /api` - API信息
- `GET /api/status` - API状态
- `GET /api/test` - API测试接口
- `POST /api/test` - API POST测试

## 部署脚本使用

项目提供了自动化部署脚本，支持Linux/macOS和Windows：

### Linux/macOS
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

### Windows
```batch
# 部署开发环境
deploy.bat dev

# 部署生产环境
deploy.bat prod

# 查看服务状态
deploy.bat status

# 其他命令与Linux版本相同
```

## 数据库配置

项目支持多种环境的数据库配置：

### 本地环境 (默认)
- 数据库名称: `x-express`
- 主机: `127.0.0.1`
- 端口: `27017`

### 云环境
通过环境变量配置云数据库连接信息。

## 环境变量说明

### 基础配置
| 变量名 | 说明 | 默认值 |
|--------|------|--------|
| NODE_ENV | 运行环境 | development |
| PORT | 服务端口 | 3000 |
| HOST | 绑定地址 | 0.0.0.0 |

### 数据库配置
| 变量名 | 说明 | 默认值 |
|--------|------|--------|
| MONGO_PROVIDER | 数据库提供商 | local |
| MONGO_LOCAL_HOST | 本地数据库主机 | 127.0.0.1 |
| MONGO_LOCAL_PORT | 本地数据库端口 | 27017 |
| MONGO_LOCAL_DATABASE | 数据库名称 | x-express |

### 安全配置
| 变量名 | 说明 | 默认值 |
|--------|------|--------|
| JWT_SECRET | JWT密钥 | x-express-secret-key |
| JWT_EXPIRES_IN | JWT过期时间 | 7d |

### Docker配置
| 变量名 | 说明 | 默认值 |
|--------|------|--------|
| MONGO_ROOT_USERNAME | MongoDB管理员用户 | admin |
| MONGO_ROOT_PASSWORD | MongoDB管理员密码 | 需要设置 |

## 数据模型

### Test 测试模型
- 名称和描述字段
- 创建时间和更新时间
- 状态字段 (active/inactive)
- 基础CRUD操作示例

## 开发说明

- 使用 `node-dev` 进行热重载开发
- 密码自动加密存储
- 支持MongoDB Mongoose 8.x版本
- 包含完整的错误处理
- 优雅关闭和重启机制
- Docker容器化支持
- 多环境配置管理
- 自动化部署脚本
- 健康检查和监控

## 生产环境最佳实践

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

## 故障排除

详细的故障排除指南请参考 [`DEPLOY.md`](./DEPLOY.md) 文档。

常见问题：
- Docker服务启动失败 → 检查端口占用和日志
- 数据库连接失败 → 验证MongoDB容器状态
- 环境变量配置错误 → 检查.env文件格式

## 许可证

MIT License