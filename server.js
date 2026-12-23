const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const port = Number(process.env.PORT || 8080);
const files = new Map([
  ['/', ['index.html','text/html; charset=utf-8']],
  ['/index.html',['index.html','text/html; charset=utf-8']],
  ['/styles.css',['styles.css','text/css; charset=utf-8']],
  ['/core.js',['core.js','text/javascript; charset=utf-8']],
  ['/auth.js',['auth.js','text/javascript; charset=utf-8']],
  ['/opening.js',['opening.js','text/javascript; charset=utf-8']],
  ['/opening.mp4',['opening.mp4','video/mp4']],
  ['/app.js',['app.js','text/javascript; charset=utf-8']]
]);
http.createServer((req,res) => {
  const entry = files.get(new URL(req.url,'http://localhost').pathname);
  if (!entry || !['GET','HEAD'].includes(req.method)) { res.writeHead(404); res.end(); return; }
  fs.readFile(path.join(__dirname,entry[0]),(err,data) => {
    if(err) { res.writeHead(500); res.end('Unable to read file'); return; }
    res.writeHead(200,{'Content-Type':entry[1],'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'});
    res.end(req.method==='HEAD'?undefined:data);
  });
}).listen(port,'127.0.0.1',() => console.log('Set Akam is running at http://127.0.0.1:'+port));
