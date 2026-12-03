const http = require('http');
let broken = false;
http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  const t = new Date().toLocaleTimeString();
  if (url === '/app') {
    const code = broken ? 500 : 200;
    console.log(`[${t}] /app -> ${code}`);
    res.writeHead(code); return res.end(broken ? 'Internal Server Error' : 'OK');
  }
  if (url === '/slow') {
    return setTimeout(() => { res.writeHead(200); res.end('OK but slow'); }, 3000);
  }
  if (url === '/break') { broken = true; console.log('*** BROKEN ***'); return res.end('app broken'); }
  if (url === '/fix') { broken = false; console.log('*** FIXED ***'); return res.end('app fixed'); }
  res.writeHead(404); res.end('Try /app /slow /break /fix');
}).listen(4000, '127.0.0.1', () => console.log('Mock server on http://127.0.0.1:4000'));