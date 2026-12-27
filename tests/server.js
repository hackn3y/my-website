const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const types = new Map(Object.entries({
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg',
  '.png': 'image/png', '.webp': 'image/webp', '.ico': 'image/x-icon',
}));

http.createServer((req, res) => {
  const file = req.url.split('?')[0].slice(1) || 'index.html';
  const type = types.get(path.extname(file));
  if (!type || !/^(?:(?:js|partials|images)\/)?[\w.-]+$/.test(file)) {
    return res.writeHead(404).end();
  }
  fs.readFile(path.join(root, file), (error, data) => {
    if (error) return res.writeHead(404).end();
    res.writeHead(200, { 'Content-Type': type }).end(data);
  });
}).listen(4182, '127.0.0.1');
