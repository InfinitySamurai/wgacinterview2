const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

function isValidCode(code, codesFile) {
  if (codesFile === undefined) {
    codesFile = path.join(__dirname, 'promo-codes.txt');
  }
  try {
    const content = fs.readFileSync(codesFile, 'utf8');
    const codes = content.split('\n').map(function(c) {
      return c.trim().toUpperCase();
    }).filter(Boolean);
    return codes.includes(code.trim().toUpperCase());
  } catch (e) {
    return false;
  }
}

const server = http.createServer(function(req, res) {
  if (req.method === 'GET' && req.url === '/') {
    fs.readFile(path.join(__dirname, 'index.html'), function(err, data) {
      if (err) {
        res.writeHead(500);
        res.end('Internal Server Error');
        return;
      }
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(data);
    });
    return;
  }

  if (req.method === 'POST' && req.url === '/validate-promo') {
    let body = '';
    req.on('data', function(chunk) { body += chunk; });
    req.on('end', function() {
      const valid = isValidCode(body.trim());
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ valid: valid }));
    });
    return;
  }

  res.writeHead(404);
  res.end('Not Found');
});

if (require.main === module) {
  server.listen(PORT, function() {
    console.log('Server running at http://localhost:' + PORT);
  });
}

module.exports = { isValidCode };
