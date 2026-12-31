const http = require('http');

let items = [{ id: 1, name: 'Pen' }];
let nextId = 2;

function send(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        const data = JSON.parse(body || '{}');
        if (!data.name) throw new Error();
        resolve(data);
      } catch {
        reject(new Error('Send JSON like {"name":"Book"}'));
      }
    });
  });
}

http.createServer(async (req, res) => {
  const [, resource, id] = req.url.split('/');
  if (resource !== 'items') return send(res, 404, { error: 'Not found' });
  const item = items.find((i) => i.id === Number(id));

  try {
    if (req.method === 'GET' && !id) return send(res, 200, items);
    if (req.method === 'POST' && !id) {
      const { name } = await readBody(req);
      const created = { id: nextId++, name };
      items.push(created);
      return send(res, 201, created);
    }
    if (!item) return send(res, 404, { error: 'Item not found' });
    if (req.method === 'GET') return send(res, 200, item);
    if (req.method === 'PUT') {
      item.name = (await readBody(req)).name;
      return send(res, 200, item);
    }
    if (req.method === 'DELETE') {
      items = items.filter((i) => i !== item);
      return send(res, 200, { message: 'Deleted' });
    }
    send(res, 405, { error: 'Method not allowed' });
  } catch (err) {
    send(res, 400, { error: err.message });
  }
}).listen(3000, () => console.log('http://localhost:3000/items'));
