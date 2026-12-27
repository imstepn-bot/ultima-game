import {nameHint,validName,renameOperation} from './rename.js'
import {limits} from '../look.js'
import {timingSafeEqual} from 'node:crypto'
import {env} from '../../db.js'
const enc=new TextEncoder()
function hex(a){return Array.from(new Uint8Array(a),v=>v.toString(16).padStart(2,'0')).join('')}
async function hash(password,salt){
const k=await crypto.subtle.importKey('raw',enc.encode(password),'PBKDF2',false,['deriveBits'])
return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:enc.encode(salt),iterations:100000},k,256))}
export async function POST(req){
let db=env.DB,q=(s,...args)=>db.prepare(s).bind(...args),t=Date.now(),json=(obj,cookie)=>Response.json(obj,{headers:cookie?{'Set-Cookie':'orbit_sid='+cookie+'; Path=/; HttpOnly; SameSite=Lax; Max-Age='+(cookie?2592000:0)+(new URL(req.url).protocol==='https:'?'; Secure':'')}:{}}),fail=error=>json({error})
if(!req.headers.get('content-type')?.startsWith('application/json'))return fail('Formato errato')
let {action,name,previous,password,avatar,chatcolor=0}=await req.json()
let sid=req.headers.get('cookie')?.match(/(?:^|; *)orbit_sid=([a-f0-9-]+)/)?.[1]||''
if(action==='logout'){await q('delete from sessions where token=?',sid).run();return json({},'')}
let user=await q('select wallet,id,display,avatar,chatcolor from accounts join sessions on accounts.id=sessions.uid where token=? and expires>?',sid,t).first()
if(action==='me')return json(user?{gear:user.wallet?.gear,name:user.display,chatcolor:user.chatcolor,avatar:JSON.parse(user.avatar)}:{})
if(action==='checkName'||action==='rename'){
 if(!user)return fail('Accedi di nuovo')
 if(!validName(name))return fail(nameHint)
 if(action==='checkName'){
  const taken=await q('select 1 from accounts where username=? and id<>?',name.toLowerCase(),user.id).first()
  return json({available:!taken})
 }
 if(previous!==user.display)return fail('Il nome è cambiato in un’altra scheda. Ricarica il profilo.')
 if(name===previous)return json({name})
 try{
  const [result]=await db.batch([renameOperation(user,name)])
  return json(result)
 }catch(e){
  if(e.code==='23505'||e.message==='occupied')return fail('Nome già utilizzato')
  if(e.message==='stale')return fail('Profilo aggiornato altrove. Ricarica la pagina.')
  throw e
 }
}
if(action==='save'||action==='register'){
if(!Number.isInteger(chatcolor)||chatcolor<0||chatcolor>7)return fail('Colore non valido')
if(!Array.isArray(avatar)||![4,10,20].includes(avatar.length)||(avatar.length===20&&avatar[4]===avatar[14])||!avatar.every((v,i)=>Number.isInteger(v)&&v>=0&&v<limits[i%10]))return fail('Avatar non valido')
if(action==='save'){
if(!user)return fail('Accedi di nuovo')
await q('update accounts set avatar=?,chatcolor=? where id=?',JSON.stringify(avatar),chatcolor,user.id).run()
return json({saved:true})}}
if(!validName(name))return fail(nameHint)
if(typeof password!=='string'||password.length<8||password.length>128)return fail('Password da 8 a 128 caratteri')
let uid=crypto.randomUUID(),salt=crypto.randomUUID(),username=name.toLowerCase()
if(action==='register'){
let res=await q('insert into accounts(id,username,display,salt,hash,avatar,chatcolor) values(?,?,?,?,?,?,?) on conflict do nothing',uid,username,name,salt,await hash(password,salt),JSON.stringify(avatar),chatcolor).run()
if(!res.meta.changes)return fail('Nome già utilizzato')
}else if(action==='login'){
let u=await q('select id,salt,hash from accounts where username=?',username).first()
let got=await hash(password,u?.salt||salt)
if(!u||!timingSafeEqual(enc.encode(got),enc.encode(u.hash)))return fail('Nome o password errati')
uid=u.id
}else return fail('Azione sconosciuta')
let token=crypto.randomUUID()
await db.batch([q('delete from sessions where expires<? or token=?',t,sid),q('insert into sessions values(?,?,?)',token,uid,t+2592000000)])
return json({ok:true},token)
}

