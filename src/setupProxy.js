const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function (app) {
    app.use('/api', createProxyMiddleware({
        target: 'https://139.196.243.75:18445/api',
        changeOrigin: true,
        secure: false
    }));
};
