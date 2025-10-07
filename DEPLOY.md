# x-express 部署说明

## 快速开始

### 方式一：Docker 部署（推荐）

#### 环境要求
- Docker 20.10+
- Docker Compose 2.0+

#### 使用 Docker Compose 一键部署
```bash
# 1. 克隆项目
git clone <repository-url>
cd x-express

# 2. 使用Docker Compose启动
docker-compose up -d

# 3. 查看服务状态
docker-compose ps

# 4. 查看应用日志
docker-compose logs -f app
```

#### 仅使用 Docker 部署
```bash
# 1. 构建镜像
docker build -t x-express:latest .

# 2. 运行MongoDB
docker run -d --name x-express-mongodb \
  -p 27017:27017 \
  -e MONGO_INITDB_ROOT_USERNAME=admin \
  -e MONGO_INITDB_ROOT_PASSWORD=password123 \
  mongo:6.0

# 3. 运行应用
docker run -d --name x-express-app \
  -p 3000:3000 \
  --link x-express-mongodb:mongodb \
  -e NODE_ENV=production \
  -e MONGO_PROVIDER=local \
  -e MONGO_LOCAL_HOST=mongodb \
  x-express:latest
```

### 方式二：传统部署

#### 1. 环境要求
- Node.js 16+ 
- MongoDB 5.0+
- npm 8+

#### 2. 安装和启动
```bash
# 1. 进入项目目录
cd x-express

# 2. 安装依赖
npm install

# 3. 配置环境变量
cp .env.example .env
# 编辑 .env 文件，设置您的配置

# 4. 启动MongoDB服务
# Windows: net start MongoDB
# Linux/macOS: sudo systemctl start mongod

# 5. 启动应用
npm start
```

### 3. 验证部署
访问以下端点验证应用是否正常运行：
- http://localhost:3000/health - 健康检查
- http://localhost:3000/api - API信息
- http://localhost:3000/ - 主页

## 数据库配置

### 本地数据库
默认配置连接到本地MongoDB，数据库名称为 `x-express`

### 云数据库
设置环境变量 `MONGO_PROVIDER=cloud` 并配置云数据库连接信息

## 部署选项

### Docker 环境管理

#### 启动所有服务
```bash
docker-compose up -d
```

#### 停止所有服务
```bash
docker-compose down
```

#### 重启应用服务
```bash
docker-compose restart app
```

#### 查看服务日志
```bash
# 查看所有服务日志
docker-compose logs -f

# 查看应用日志
docker-compose logs -f app

# 查看数据库日志
docker-compose logs -f mongodb
```

#### 进入容器调试
```bash
# 进入应用容器
docker-compose exec app sh

# 进入MongoDB容器
docker-compose exec mongodb mongosh
```

### 传统环境

#### 开发环境
```bash
npm run dev
```

#### 生产环境
```bash
npm run prod
```

## 故障排除

### Docker 环境故障排除

1. **容器启动失败**
   ```bash
   # 查看容器状态
   docker-compose ps
   
   # 查看详细日志
   docker-compose logs app
   ```

2. **数据库连接失败**
   ```bash
   # 检查MongoDB容器状态
   docker-compose exec mongodb mongosh --eval "db.adminCommand('ping')"
   
   # 重启MongoDB服务
   docker-compose restart mongodb
   ```

3. **端口被占用**
   ```bash
   # 修改docker-compose.yml中的端口映射
   # 例如："3001:3000" 将外部端口改为3001
   ```

4. **清理和重建**
   ```bash
   # 停止并删除所有容器
   docker-compose down
   
   # 删除镜像和数据卷（谨慎使用）
   docker-compose down -v --rmi all
   
   # 重新构建和启动
   docker-compose up --build -d
   ```

### 传统环境故障排除

1. **数据库连接失败**
   - 确保MongoDB服务正在运行
   - 检查数据库配置是否正确

2. **端口被占用**
   - 修改 `.env` 文件中的 `PORT` 值

3. **依赖安装失败**
   - 清除缓存：`npm cache clean --force`
   - 重新安装：`rm -rf node_modules && npm install`

## 生产环境最佳实践

### Docker 生产部署

1. **环境变量管理**
   - 创建 `.env.production` 文件
   - 使用 Docker secrets 管理敏感信息
   - 设置强密码和JWT密钥

2. **数据持久化**
   - 确保MongoDB数据卷正确配置
   - 定期备份数据库
   - 考虑使用外部托管的MongoDB服务

3. **监控和日志**
   - 使用 Docker 健康检查
   - 配置日志轮转
   - 监控容器资源使用情况

4. **安全配置**
   - 使用非root用户运行容器
   - 配置防火墙规则
   - 定期更新基础镜像

### 性能优化

1. **资源限制**
   ```yaml
   # 在docker-compose.yml中添加资源限制
   deploy:
     resources:
       limits:
         cpus: '1'
         memory: 1G
       reservations:
         cpus: '0.5'
         memory: 512M
   ```

2. **网络优化**
   - 使用内部网络通信
   - 配置适当的健康检查间隔
   - 启用HTTP缓存头

## 验证部署

### 服务健康检查
访问以下端点验证应用是否正常运行：
- http://localhost:3000/health - 健康检查
- http://localhost:3000/info - 应用信息
- http://localhost:3000/api - API接口

### Docker 环境验证
```bash
# 检查所有服务状态
docker-compose ps

# 测试应用健康状态
curl http://localhost:3000/health

# 测试数据库连接
docker-compose exec mongodb mongosh x-express --eval "db.tests.find()"
```