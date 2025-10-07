// x-express项目数据库配置文件
module.exports = {
    DBHOST: '127.0.0.1',
    DBPORT: '27017',
    DBNAME: 'x-express', // 数据库名称设置为x-express
    secret: 'x-express-secret-key',
    
    // 数据库连接选项
    options: {
        serverSelectionTimeoutMS: 30000, // 30秒
        socketTimeoutMS: 45000, // 45秒
        maxPoolSize: 10, // 连接池大小
        minPoolSize: 1,
        maxIdleTimeMS: 30000,
        bufferCommands: false
    }
};