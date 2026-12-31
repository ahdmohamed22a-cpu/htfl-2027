import http from 'node:http';
import { readFile } from 'node:fs/promises';
const port = process.env.PORT || 3000;
const html = await readFile(new URL('./public/index.html', import.meta.url));
http.createServer((req,res)=>{
  if(req.url==='/'||req.url==='/index.html'){
    res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-cache'});
    res.end(req.method==='HEAD'?undefined:html);
  } else { res.writeHead(404); res.end('Not found'); }
}).listen(port);
