// 云数据库配置文件
module.exports = {
    username: process.env.MONGO_CLOUD_USERNAME || 'your-username',
    password: process.env.MONGO_CLOUD_PASSWORD || 'your-password',
    host: process.env.MONGO_CLOUD_HOST || 'your-cloud-host',
    port: process.env.MONGO_CLOUD_PORT || '27017',
    databasename: process.env.MONGO_CLOUD_DATABASE || 'x-express',
    authSource: process.env.MONGO_CLOUD_AUTH_SOURCE || 'admin'
};