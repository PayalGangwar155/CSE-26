const http = require('http');
const PORT = process.env.PORT || 3000;

function send(res, status, type, body, extra = {}) {
  res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-cache', ...extra });
  res.end(body);
}

const server = http.createServer((req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');

  if (req.method === 'GET' && pathname === '/') {
    return send(res, 200, 'text/plain; charset=utf-8', 'Hello! Welcome to the Node.js HTTP server.');
  }
  if (req.method === 'GET' && pathname === '/about') {
    res.setHeader('X-Powered-By', 'Node.js');
    return send(res, 200, 'text/html; charset=utf-8',
      '<!DOCTYPE html><html><head><title>About</title></head><body><h1>About</h1><p>A server built with the built-in http module.</p></body></html>',
      { 'Cache-Control': 'public, max-age=3600', 'X-Custom-Header': 'Assignment-3' });
  }
  if (req.method === 'GET' && pathname === '/info') {
    const info = {
      server: { nodeVersion: process.version, platform: process.platform, port: Number(PORT), uptimeSeconds: Math.round(process.uptime()) },
      request: { method: req.method, url: req.url, headers: req.headers, time: new Date().toISOString() }
    };
    return send(res, 200, 'application/json', JSON.stringify(info, null, 2));
  }
  send(res, 404, 'application/json', JSON.stringify({ error: '404 Not Found', path: pathname }));
});

server.listen(PORT, () => console.log(`Server running at http://localhost:${PORT} (port ${PORT})`));
