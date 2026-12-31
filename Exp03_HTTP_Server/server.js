const http = require('http');
const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/plain',
    'X-Powered-By': 'Node.js',
  });
  res.end('Hello World');
});

server.listen(PORT, () => console.log(`Server: http://localhost:${PORT}`));
