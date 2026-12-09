'use strict';
// Local preview server. Listens on a free port and writes it to --port-file.
const http = require('http');
const fs = require('fs');
const path = require('path');

const i = process.argv.indexOf('--port-file');
const portFile = i > 0 ? process.argv[i + 1] : null;
const root = __dirname;

const server = http.createServer((req, res) => {
  const file = path.join(root, req.url === '/' ? 'index.html' : req.url);
  fs.readFile(file, (err, body) => {
    if (err) { res.statusCode = 404; res.end('not found\n'); return; }
    res.end(body);
  });
});

server.listen(0, '127.0.0.1', () => {
  if (portFile) fs.writeFileSync(portFile, String(server.address().port) + '\n');
});

// Never outlive a forgotten terminal by more than two hours.
setTimeout(() => process.exit(0), 2 * 60 * 60 * 1000);
