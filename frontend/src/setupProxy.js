// CRA's package-level proxy fails on hosts with no LAN address. Limit the
// local development proxy to the API, leaving static files with webpack.
const http = require('node:http');
module.exports = function setupProxy(app) {
  app.use('/api', (req, res) => {
    const upstream = http.request(
      {
        hostname: '127.0.0.1',
        port: 5000,
        path: req.originalUrl,
        method: req.method,
        headers: { ...req.headers, host: '127.0.0.1:5000' },
      },
      (response) => {
        res.writeHead(response.statusCode, response.headers);
        response.pipe(res);
      },
    );
    upstream.on('error', () => {
      if (!res.headersSent) res.status(502).json({ success: false });
    });
    req.pipe(upstream);
  });
};
