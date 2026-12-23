const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const shared = require('./shared-service');

const port = Number(process.env.PORT || 8080);
const host = process.env.HOST || '0.0.0.0';

const files = new Map([
  ['/', 'index.html'],
  ['/index.html', 'index.html'],
  ['/styles.css', 'styles.css'],
  ['/core.js', 'core.js'],
  ['/qr.js', 'qr.js'],
  ['/expense-export.js', 'expense-export.js'],
  ['/auth.js', 'auth.js'],
  ['/app.js', 'app.js'],
  ['/opening.js', 'opening.js'],
  ['/shared-groups.js', 'shared-groups.js']
]);

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8'
};

http.createServer(async (req, res) => {
  try {
    if (await shared.handle(req, res)) return;

    const file = files.get(new URL(req.url, 'http://localhost').pathname);

    if (!file || !['GET', 'HEAD'].includes(req.method)) {
      res.writeHead(404);
      res.end();
      return;
    }

    const data = await fs.promises.readFile(path.join(__dirname, file));

    res.writeHead(200, {
      'Content-Type': types[path.extname(file)],
      'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff'
    });

    res.end(req.method === 'HEAD' ? undefined : data);
  } catch (error) {
    console.error(error);
    if (!res.headersSent) res.writeHead(500);
    res.end();
  }
}).listen(port, host, () => {
  console.log('Setaakkam server listening on ' + host + ':' + port);
});
