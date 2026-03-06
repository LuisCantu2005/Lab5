const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const publicDir = path.join(__dirname);

const server = http.createServer((req, res) => {
  // Si es raíz, servir index.html
  if (req.url === '/') {
    req.url = '/index.html';
  }

  const filePath = path.join(publicDir, req.url);
  
  // Evitar access traversal
  if (!filePath.startsWith(publicDir)) {
    res.statusCode = 403;
    res.end('Forbidden');
    return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.statusCode = 404;
      res.end('Not found');
      return;
    }

    // Detectar tipo MIME
    let contentType = 'text/plain';
    if (filePath.endsWith('.html')) contentType = 'text/html';
    if (filePath.endsWith('.js')) contentType = 'text/javascript; charset=UTF-8';
    if (filePath.endsWith('.css')) contentType = 'text/css';
    if (filePath.endsWith('.json')) contentType = 'application/json';

    res.setHeader('Content-Type', contentType);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.statusCode = 200;
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`Frontend corriendo en http://localhost:${PORT}`);
});
