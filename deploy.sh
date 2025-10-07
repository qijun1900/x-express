#!/bin/bash

# x-express 部署脚本
# 用于简化Docker环境的部署和管理

set -e

# 颜色输出
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# 日志函数
log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

log_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# 检查Docker是否安装
check_docker() {
    if ! command -v docker &> /dev/null; then
        log_error "Docker 未安装或不在PATH中"
        exit 1
    fi
    
    if ! command -v docker-compose &> /dev/null; then
        log_error "Docker Compose 未安装或不在PATH中"
        exit 1
    fi
    
    log_success "Docker 环境检查通过"
}

# 开发环境部署
deploy_dev() {
    log_info "开始部署开发环境..."
    
    # 检查环境文件
    if [[ ! -f .env ]]; then
        log_warning ".env 文件不存在，从模板复制..."
        cp .env.example .env
    fi
    
    # 构建并启动服务
    docker-compose down
    docker-compose up --build -d
    
    # 等待服务启动
    log_info "等待服务启动..."
    sleep 10
    
    # 检查服务状态
    if docker-compose ps | grep -q "Up"; then
        log_success "开发环境部署成功！"
        log_info "应用地址: http://localhost:3000"
        log_info "健康检查: http://localhost:3000/health"
    else
        log_error "服务启动失败，请检查日志"
        docker-compose logs
        exit 1
    fi
}

# 生产环境部署
deploy_prod() {
    log_info "开始部署生产环境..."
    
    # 检查生产环境配置
    if [[ ! -f .env.production ]]; then
        log_error ".env.production 文件不存在"
        log_info "请复制 .env.production.example 为 .env.production 并配置生产环境变量"
        exit 1
    fi
    
    # 加载生产环境变量
    export $(cat .env.production | xargs)
    
    # 创建数据目录
    sudo mkdir -p /opt/x-express/data/mongodb
    sudo chown -R 999:999 /opt/x-express/data/mongodb
    
    # 构建并启动生产服务
    docker-compose -f docker-compose.prod.yml down
    docker-compose -f docker-compose.prod.yml up --build -d
    
    # 等待服务启动
    log_info "等待服务启动..."
    sleep 20
    
    # 检查服务状态
    if docker-compose -f docker-compose.prod.yml ps | grep -q "Up"; then
        log_success "生产环境部署成功！"
        log_info "应用地址: http://localhost"
        log_info "健康检查: http://localhost/health"
    else
        log_error "服务启动失败，请检查日志"
        docker-compose -f docker-compose.prod.yml logs
        exit 1
    fi
}

# 停止服务
stop_services() {
    log_info "停止所有服务..."
    docker-compose down
    docker-compose -f docker-compose.prod.yml down
    log_success "服务已停止"
}

# 查看日志
show_logs() {
    local service=${1:-""}
    if [[ -n "$service" ]]; then
        docker-compose logs -f "$service"
    else
        docker-compose logs -f
    fi
}

# 重启服务
restart_services() {
    local env=${1:-"dev"}
    log_info "重启 $env 环境服务..."
    
    if [[ "$env" == "prod" ]]; then
        docker-compose -f docker-compose.prod.yml restart
    else
        docker-compose restart
    fi
    
    log_success "服务重启完成"
}

# 备份数据
backup_data() {
    local backup_dir="backup/$(date +%Y%m%d_%H%M%S)"
    mkdir -p "$backup_dir"
    
    log_info "开始备份数据到 $backup_dir..."
    
    # 备份MongoDB数据
    docker-compose exec mongodb mongodump --out /data/backup
    docker cp x-express-mongodb:/data/backup "$backup_dir/mongodb"
    
    log_success "数据备份完成: $backup_dir"
}

# 清理资源
cleanup() {
    log_warning "这将删除所有容器、镜像和数据卷"
    read -p "确认继续？(y/N): " confirm
    
    if [[ "$confirm" == "y" || "$confirm" == "Y" ]]; then
        docker-compose down -v --rmi all
        docker-compose -f docker-compose.prod.yml down -v --rmi all
        log_success "清理完成"
    else
        log_info "清理操作已取消"
    fi
}

# 显示帮助信息
show_help() {
    cat << EOF
x-express 部署脚本

用法: $0 [选项]

选项:
  dev           部署开发环境
  prod          部署生产环境
  stop          停止所有服务
  restart       重启服务 [dev|prod]
  logs          查看日志 [service_name]
  backup        备份数据
  cleanup       清理所有Docker资源
  status        查看服务状态
  health        检查应用健康状态
  help          显示此帮助信息

示例:
  $0 dev              # 部署开发环境
  $0 prod             # 部署生产环境
  $0 logs app         # 查看应用服务日志
  $0 restart prod     # 重启生产环境
EOF
}

# 查看服务状态
show_status() {
    log_info "开发环境服务状态:"
    docker-compose ps
    
    echo
    log_info "生产环境服务状态:"
    docker-compose -f docker-compose.prod.yml ps
}

# 健康检查
health_check() {
    log_info "执行健康检查..."
    
    # 检查开发环境
    if curl -s http://localhost:3000/health > /dev/null 2>&1; then
        log_success "开发环境健康检查通过"
    else
        log_warning "开发环境不可访问"
    fi
    
    # 检查生产环境
    if curl -s http://localhost/health > /dev/null 2>&1; then
        log_success "生产环境健康检查通过"
    else
        log_warning "生产环境不可访问"
    fi
}

# 主函数
main() {
    # 检查Docker环境
    check_docker
    
    case "${1:-help}" in
        "dev")
            deploy_dev
            ;;
        "prod")
            deploy_prod
            ;;
        "stop")
            stop_services
            ;;
        "restart")
            restart_services "$2"
            ;;
        "logs")
            show_logs "$2"
            ;;
        "backup")
            backup_data
            ;;
        "cleanup")
            cleanup
            ;;
        "status")
            show_status
            ;;
        "health")
            health_check
            ;;
        "help"|*)
            show_help
            ;;
    esac
}

# 执行主函数
main "$@"