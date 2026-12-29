const http = require("http");

const PORT = process.env.PORT || 3000;

function send(res, status, type, body, extraHeaders = {}) {
  res.writeHead(status, {
    "Content-Type": `${type}; charset=utf-8`,
    "Content-Length": Buffer.byteLength(body),
    "Cache-Control": "no-store",
    ...extraHeaders,
  });
  res.end(body);
}

const aboutPage = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><title>About</title></head>
<body>
  <h1>About this server</h1>
  <p>Built with the Node.js http module. It serves text, HTML and JSON.</p>
</body>
</html>`;

const server = http.createServer((req, res) => {
  const path = req.url.split("?")[0]; // ignore the query string
  res.setHeader("X-Powered-By", "Node.js");

  if (req.method === "GET" && path === "/") {
    send(res, 200, "text/plain", "Hello! Welcome to the Node.js server.");
  } else if (req.method === "GET" && path === "/about") {
    send(res, 200, "text/html", aboutPage, {
      "Cache-Control": "public, max-age=3600",
      "X-Custom-Header": "Assignment-3",
    });
  } else if (req.method === "GET" && path === "/info") {
    const info = {
      server: {
        nodeVersion: process.version,
        platform: process.platform,
        uptimeSeconds: Math.round(process.uptime()),
        port: Number(PORT),
      },
      request: {
        method: req.method,
        url: req.url,
        httpVersion: req.httpVersion,
        userAgent: req.headers["user-agent"] || "unknown",
        time: new Date().toISOString(),
      },
    };
    send(res, 200, "application/json", JSON.stringify(info, null, 2));
  } else {
    const error = { status: 404, error: "Not Found", message: `No route for ${req.method} ${path}` };
    send(res, 404, "application/json", JSON.stringify(error));
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});