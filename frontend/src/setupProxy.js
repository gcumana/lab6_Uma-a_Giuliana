const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  app.use(
    '/api',
    createProxyMiddleware({
      target: 'http://localhost:4000',
      changeOrigin: true,
    })
  );
  app.use(
    '/products',
    createProxyMiddleware({
      target: 'http://localhost:4001',
      changeOrigin: true,
    })
  );
  app.use(
    '/orders',
    createProxyMiddleware({
      target: 'http://localhost:4002',
      changeOrigin: true,
    })
  );
  app.use(
    '/notifications',
    createProxyMiddleware({
      target: 'http://localhost:4003',
      changeOrigin: true,
    })
  );
};
