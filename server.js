import {createServer} from 'node:http'
import {readdirSync,readFileSync} from 'node:fs'
import {init} from './db.js'
import {POST as game} from './app/game/route.js'
import {POST as account} from './app/account/route.js'
const staticFiles=new Map(readdirSync('dist').map(f=>['/'+f,readFileSync('dist/'+f)]))
await init()
const attempts=new Map()
setInterval(()=>attempts.clear(),60000).unref()
createServer(async(req,res)=>{
try{
let url=new URL(req.url,'http://localhost'),path=url.pathname
res.setHeader('X-Content-Type-Options','nosniff')
res.setHeader('Cache-Control','no-store')
if(req.method==='GET'||req.method==='HEAD'){
if(path==='/health')return res.end('ok')
if(['/','/profilo','/profilo/'].includes(path))path='/index.html'
if(!staticFiles.has(path)){res.writeHead(404);return res.end()}
res.setHeader('Content-Type',({'js':'text/javascript','css':'text/css','woff2':'font/woff2','html':'text/html; charset=utf-8'})[path.split('.').pop()]||'application/octet-stream')
return res.end(staticFiles.get(path))}
if(req.method!=='POST'||!['/game','/account'].includes(path)){res.writeHead(404);return res.end()}
let body=''
req.setEncoding('utf8')
for await (const chunk of req){body+=chunk;if(body.length>10000){res.writeHead(413);return res.end()}}
if(path==='/account'&&['login','register'].includes(JSON.parse(body).action)){
let ip=req.headers['x-forwarded-for']?.split(',').at(-1)||req.socket.remoteAddress
attempts.set(ip,1+(attempts.get(ip)||0))
if(attempts.get(ip)>20){res.writeHead(429,{'content-type':'application/json'});return res.end(JSON.stringify({error:'Troppi tentativi. Attendi un minuto.'}))}}
const reply=await (path==='/game'?game:account)(new Request('https://localhost'+path,{method:'POST',headers:{cookie:req.headers.cookie||'','content-type':req.headers['content-type']||''},body}))
res.writeHead(reply.status,Object.fromEntries(reply.headers));res.end(await reply.text())
}catch(e){console.error(e.code||e.name);res.writeHead(500,{'content-type':'application/json'});res.end('{"error":"Errore temporaneo, riprova"}')}
}).listen(Number(process.env.PORT)||3000,'0.0.0.0')
