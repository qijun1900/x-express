@echo off
setlocal enabledelayedexpansion

rem x-express Windows 部署脚本
rem 用于简化Docker环境的部署和管理

set "script_name=%~nx0"

rem 检查Docker是否安装
:check_docker
where docker >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Docker 未安装或不在PATH中
    exit /b 1
)

where docker-compose >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Docker Compose 未安装或不在PATH中
    exit /b 1
)

echo [SUCCESS] Docker 环境检查通过

rem 开发环境部署
:deploy_dev
echo [INFO] 开始部署开发环境...

rem 检查环境文件
if not exist .env (
    echo [WARNING] .env 文件不存在，从模板复制...
    copy .env.example .env
)

rem 构建并启动服务
docker-compose down
docker-compose up --build -d

rem 等待服务启动
echo [INFO] 等待服务启动...
timeout /t 10 /nobreak >nul

rem 检查服务状态
docker-compose ps | findstr "Up" >nul
if %errorlevel% equ 0 (
    echo [SUCCESS] 开发环境部署成功！
    echo [INFO] 应用地址: http://localhost:3000
    echo [INFO] 健康检查: http://localhost:3000/health
) else (
    echo [ERROR] 服务启动失败，请检查日志
    docker-compose logs
    exit /b 1
)
goto :eof

rem 生产环境部署
:deploy_prod
echo [INFO] 开始部署生产环境...

rem 检查生产环境配置
if not exist .env.production (
    echo [ERROR] .env.production 文件不存在
    echo [INFO] 请复制 .env.production.example 为 .env.production 并配置生产环境变量
    exit /b 1
)

rem 构建并启动生产服务
docker-compose -f docker-compose.prod.yml down
docker-compose -f docker-compose.prod.yml up --build -d

rem 等待服务启动
echo [INFO] 等待服务启动...
timeout /t 20 /nobreak >nul

rem 检查服务状态
docker-compose -f docker-compose.prod.yml ps | findstr "Up" >nul
if %errorlevel% equ 0 (
    echo [SUCCESS] 生产环境部署成功！
    echo [INFO] 应用地址: http://localhost
    echo [INFO] 健康检查: http://localhost/health
) else (
    echo [ERROR] 服务启动失败，请检查日志
    docker-compose -f docker-compose.prod.yml logs
    exit /b 1
)
goto :eof

rem 停止服务
:stop_services
echo [INFO] 停止所有服务...
docker-compose down
docker-compose -f docker-compose.prod.yml down
echo [SUCCESS] 服务已停止
goto :eof

rem 查看日志
:show_logs
if "%2"=="" (
    docker-compose logs -f
) else (
    docker-compose logs -f %2
)
goto :eof

rem 重启服务
:restart_services
set "env=%2"
if "%env%"=="" set "env=dev"
echo [INFO] 重启 %env% 环境服务...

if "%env%"=="prod" (
    docker-compose -f docker-compose.prod.yml restart
) else (
    docker-compose restart
)

echo [SUCCESS] 服务重启完成
goto :eof

rem 查看服务状态
:show_status
echo [INFO] 开发环境服务状态:
docker-compose ps
echo.
echo [INFO] 生产环境服务状态:
docker-compose -f docker-compose.prod.yml ps
goto :eof

rem 健康检查
:health_check
echo [INFO] 执行健康检查...

rem 检查开发环境
curl -s http://localhost:3000/health >nul 2>&1
if %errorlevel% equ 0 (
    echo [SUCCESS] 开发环境健康检查通过
) else (
    echo [WARNING] 开发环境不可访问
)

rem 检查生产环境
curl -s http://localhost/health >nul 2>&1
if %errorlevel% equ 0 (
    echo [SUCCESS] 生产环境健康检查通过
) else (
    echo [WARNING] 生产环境不可访问
)
goto :eof

rem 清理资源
:cleanup
echo [WARNING] 这将删除所有容器、镜像和数据卷
set /p confirm="确认继续？(y/N): "

if /i "%confirm%"=="y" (
    docker-compose down -v --rmi all
    docker-compose -f docker-compose.prod.yml down -v --rmi all
    echo [SUCCESS] 清理完成
) else (
    echo [INFO] 清理操作已取消
)
goto :eof

rem 显示帮助信息
:show_help
echo x-express Windows 部署脚本
echo.
echo 用法: %script_name% [选项]
echo.
echo 选项:
echo   dev           部署开发环境
echo   prod          部署生产环境
echo   stop          停止所有服务
echo   restart       重启服务 [dev^|prod]
echo   logs          查看日志 [service_name]
echo   cleanup       清理所有Docker资源
echo   status        查看服务状态
echo   health        检查应用健康状态
echo   help          显示此帮助信息
echo.
echo 示例:
echo   %script_name% dev              # 部署开发环境
echo   %script_name% prod             # 部署生产环境
echo   %script_name% logs app         # 查看应用服务日志
echo   %script_name% restart prod     # 重启生产环境
goto :eof

rem 主函数
:main
call :check_docker

set "action=%1"
if "%action%"=="" set "action=help"

if "%action%"=="dev" (
    call :deploy_dev
) else if "%action%"=="prod" (
    call :deploy_prod
) else if "%action%"=="stop" (
    call :stop_services
) else if "%action%"=="restart" (
    call :restart_services %*
) else if "%action%"=="logs" (
    call :show_logs %*
) else if "%action%"=="cleanup" (
    call :cleanup
) else if "%action%"=="status" (
    call :show_status
) else if "%action%"=="health" (
    call :health_check
) else (
    call :show_help
)

goto :eof

rem 执行主函数
call :main %*