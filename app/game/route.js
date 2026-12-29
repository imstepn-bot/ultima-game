import {clothColors,teamCapacity,teamGame,formatTitle} from '../hand.js'
import {myClubs,ladder,clubAction} from './clubs.js'
import {periods,needsRefresh} from './rewards.js'
import {felt,bursts} from '../perks.js'
import {pairs,leaderboard} from './pairs.js'
import {limits} from '../look.js'
import {catalog,slots,fits} from '../shop.js'
import {social} from './social.js'
import {wallet,view,updateWallet,gift} from './rewards.js'
import {dress} from '../shop.js'
import {env} from '../../db.js'
import {beginPractice,step,chatFor,globalChat} from './engine.js'
const deadlines=new Map()
function schedule(id,r){
 clearTimeout(deadlines.get(id));deadlines.delete(id)
 if(r.closed||r.phase!=='play')return
 const due=Math.min(...r.p.map(x=>x.due||Infinity))
 if(!Number.isFinite(due))return
 deadlines.set(id,setTimeout(async()=>{
  deadlines.delete(id)
  const q=(sql,...args)=>env.DB.prepare(sql).bind(...args)
  try{
   for(let i=0;i<4;i++){
    const row=await q('select v,data from rooms where id=?',id).first()
    if(!row)return
    const state=JSON.parse(row.data),now=Date.now()
    if(state.closed)return
    if(step(state,{a:'expire'},null,now)){
     const result=await q('update rooms set data=?,ts=?,v=v+1 where id=? and v=?',JSON.stringify(state),now,id,row.v).run()
     if(!result.meta.changes)continue
    }
    schedule(id,state);break
   }
  }catch(e){console.error('Timer ULTIMA',e.message)}
 },Math.max(1,due-Date.now())))
}
export async function POST(req){
const db=env.DB,b=await req.json(),t=Date.now(),q=(s,...a)=>db.prepare(s).bind(...a),json=Response.json.bind(Response)
if(!req.headers.get('content-type')?.startsWith('application/json'))return json({error:'Richiesta non valida'})
let token=req.headers.get('cookie')?.match(/(?:^|; *)orbit_sid=([a-f0-9-]+)/)?.[1]||''
let u=await q('select wallet,id,display,avatar,chatcolor from accounts join sessions on accounts.id=sessions.uid where token=? and expires>?',token,t).first()
if(!u)return json({login:true})
let key=u.id
if(b.a==='gift')return json((await db.batch([gift(key,b.to,b.item)]))[0])
if(b.a==='recipients')return json({recipients:(await q("select a.id,a.display from friendships f join accounts a on a.id=case when f.sender=? then f.recipient else f.sender end where f.accepted and (f.sender=? or f.recipient=?) order by a.display",key,key,key).all()).results})
if(b.a==='club'){
 const error=await clubAction(q,key,b)
 if(error)return json({error})
 return json({clubs:(await q(myClubs,key,key,key,key).all()).results})
}
b.clubs=[];b.extras={...u.wallet.extras,run:u.wallet.records?.run||0}
if(b.extras.fx&&!bursts[b.extras.fx])b.extras={...b.extras,fx:0}
if(b.a==='social')return json(await social(q,key,b))
b.chatcolor=u.chatcolor;b.name=u.display;const avatars=JSON.parse(u.avatar)
b.avatar=dress(avatars,u.wallet.gear)
if(b.a==='career'){
 const month=periods(t)[2],prior=new Date(Date.parse(month+'-01')-86400000).toISOString().slice(0,7)
 const board=async m=>(await q("select id,display as name,(wallet->'months'->?::text->>'wins')::int wins,(wallet->'months'->?::text->>'games')::int games from accounts where wallet->'months'->?::text is not null order by wins desc,games asc,id limit 10",m,m,m).all()).results
 const [current,previous,stats,friends]=await Promise.all([board(month),board(prior),q("select display as name,wallet->'career' as c from accounts where wallet->'career' is not null").all(),q("select a.id,a.display from friendships f join accounts a on a.id=case when f.sender=? then f.recipient else f.sender end where f.accepted and (f.sender=? or f.recipient=?)",key,key,key).all()])
 const shame={}
 for(const k of ['draws','hits','sent','misses','near','slow']){
  const rows=stats.results.map(({name,c})=>({name,value:k==='slow'?Math.round(c.time/Math.max(1,c.turns)/100)/10:c[k]})).filter(x=>x.value>0)
  shame[k]=rows.sort((a,b)=>b.value-a.value).slice(0,5)
 }
 const year=+month.slice(0,4),quarter=Math.floor((+month.slice(5)-1)/3)
 const boundary=i=>new Date(Date.UTC(year,(quarter+i)*3,1)).toISOString().slice(0,7)
 const rank=async i=>(await q("select a.id,a.display as name,sum((m.value->>'wins')::int)::int wins,sum((m.value->>'games')::int)::int games from accounts a cross join lateral jsonb_each(a.wallet->'months') m where m.key>=? and m.key<? group by a.id having sum((m.value->>'wins')::int)>0 order by wins desc,games asc,a.id limit 10",boundary(i),boundary(i+1)).all()).results
 const [leaders,last]=await Promise.all([rank(0),rank(-1)])
 const monthly=previous.slice(0,3).some(x=>x.id===key)&&!u.wallet.flair?.includes(9)
 const season=last.slice(0,3).some(x=>x.id===key)&&!u.wallet.flair?.includes(13)
 const account=monthly||season?(await db.batch([updateWallet(key,{a:'podium',monthly,season})]))[0]:view(wallet(u.wallet))
 return json({account,careerData:{season:year+" · T"+(quarter+1),leaders:leaders.map(({id,...x})=>x),month,current:current.map(({id,...x})=>x),shame,friends:friends.results.map(x=>({name:x.display,...account.duels?.['u'+x.id]}))}})
}
if(b.a==='style'||b.a==='preset'){
 const v=b.look
 if(!Array.isArray(v)||v.length!==20||v[4]===v[14]||!v.every((x,j)=>Number.isInteger(x)&&x>=0&&x<limits[j%10]))return json({error:'Aspetto non valido'})
 const gear={},allowed=wallet(u.wallet).owned
 for(const g of [0,1])for(let i=0;i<slots.length;i++){
  const k=g+'-'+i,id=b.gear?.[k]
  if(!id)continue
  if(!catalog.some(x=>x.id===id&&(x.classic||allowed.includes(id))&&fits(x,g,i)))return json({error:'Articolo da sbloccare'})
  gear[k]=id
 }
 if(b.a==='preset'){
  if(![0,1,2].includes(b.index))return json({error:'Slot non valido'})
  const prefix=v[4]+'-'
  const value={label:String(b.label||'').trim().slice(0,24),look:v.slice(0,10),gear:Object.fromEntries(Object.entries(gear).filter(([k])=>k.startsWith(prefix)))}
  const [account]=await db.batch([updateWallet(key,{a:'preset',slot:prefix+b.index,value})])
  return json({account})
 }
 const row=await q("update accounts set avatar=?,wallet=jsonb_set(wallet,'{gear}',?::jsonb,true) where id=? returning wallet",JSON.stringify(v),JSON.stringify(gear),key).first()
 return json({account:view(wallet(row.wallet)),avatars:v,avatar:dress(v,gear)})
}
b.gender=avatars[4]||0
if(['buy','equip','remove','extra','spin','flair'].includes(b.a)){
 try{const [account]=await db.batch([updateWallet(key,b)])
 return json({account,avatar:dress(avatars,account.gear)})}
 catch(e){return json({error:['Giro già usato','Prezzo cambiato, aggiorna la pagina','Titolo bloccato','Articolo sconosciuto','Monete insufficienti','Articolo da acquistare'].includes(e.message)?e.message:'Acquisto non riuscito'})}
}
if(b.a==='home'){
const account=!needsRefresh(u.wallet,t)?view(wallet(u.wallet,t)):(await db.batch([updateWallet(key,{a:'daily'})]))[0]
const clubs=(await q(myClubs,key,key,key,key).all()).results
const rankedList=(await q(ladder).all()).results
let stats=await q('select coalesce(sum(survival_points),0) points,count(*) games,coalesce(sum(win),0) wins from results where player=?',key).first()
let rank=(await q('select a.display as name,sum(win) wins,count(*) games from results join accounts a on a.id=player group by player,a.display order by wins desc, count(*) asc,a.display limit 10').all()).results
let teams=(await q(leaderboard).all()).results
let survival=(await q('select a.display as name,sum(survival_points) points,count(*) games from results join accounts a on a.id=player where survival_points is not null group by player,a.display order by points desc,count(*) asc,a.display limit 10').all()).results
let rooms=(await q("select id,data from rooms where ts>? and data::jsonb->>'open'='true' order by ts desc limit 40",t-7200000).all()).results.map(({id,data})=>{let r=JSON.parse(data);return {id,ranked:r.ranked,name:r.p[0]?.name,count:r.p.length,max:r.max,mode:formatTitle(r),phase:r.phase,closed:r.closed}}).filter(x=>!x.closed)
return json({account,clubs,rankedList,avatars,stats,rank,teams,survival,rooms,name:u.display,avatar:b.avatar})}
if(b.a==='quick'){
 const room=await q(`select id from rooms where ts>? and data::jsonb @> '{"open":true,"phase":"wait"}'::jsonb
 and not (coalesce((data::jsonb->>'closed')::boolean,false) or coalesce((data::jsonb->>'ranked')::boolean,false) or coalesce((data::jsonb->>'tournament')::boolean,false) or coalesce((data::jsonb->>'practice')::boolean,false)) and jsonb_array_length(data::jsonb->'p')<(data::jsonb->>'max')::int
 and not coalesce((data::jsonb->'removed') @> jsonb_build_array(?::text),false)
 order by jsonb_array_length(data::jsonb->'p') desc,ts desc limit 1`,t-7200000,key).first()
 if(!room)return json({error:'Nessuna stanza libera. Crea una stanza pubblica.'})
 b.a='join';b.id=room.id;b.quick=true
}
let fresh=b.a==='create',id=fresh?crypto.randomUUID().replaceAll('-','').slice(0,8).toUpperCase():b.id
if(typeof id!=='string')return json({error:'Codice mancante'})
for(let attempt=0;attempt<4;attempt++){
let row=fresh?null:await q('select v,data from rooms where id=?',id).first()
if(!fresh&&!row)return json({error:'Stanza inesistente'})
let r=fresh?{cloth:Number.isInteger(b.cloth)&&clothColors[b.cloth]?b.cloth:0,difficulty:['easy','hard'].includes(b.difficulty)?b.difficulty:'normal',seconds:[5,10,15,20,30].includes(b.seconds)?b.seconds:0,initial:[5,7,9,12].includes(b.initial)?b.initial:7,knockout:b.knockout===true,ranked:b.ranked===true,fixed:b.fixed===true,theme:Number.isInteger(b.theme)&&felt[b.theme]?b.theme:0,multi:b.multi!==false,two:b.two!==false,four:b.four!==false,host:key,choice:['Classica','Veloce','Squadre','Sopravvivenza','HARD','HARD a coppie','Vendetta','HARD Extreme','Pandemonio','Random'].includes(b.choice)?b.choice:'Classica',max:[2,3,4,5,6,7,8].includes(b.max)?b.max:4,auto:!!b.auto,tournament:b.knockout===true||!!b.tournament,open:!!b.open,p:[],phase:'wait',chat:[]}:JSON.parse(row.data)
if(fresh&&![ 'Squadre','HARD a coppie'].includes(r.choice)){
 r.format=[2,3].includes(b.format)?b.format:0
 if(r.format&&r.knockout)return json({error:'Eliminazione diretta solo individuale'})
 if(r.format)r.max=teamCapacity(r.format,r.max)
 r.trios=r.format===3;r.manual=!!r.format&&b.manual===true
 if(r.manual||r.format!==2)r.fixed=false
}
if(fresh&&['Squadre','HARD a coppie'].includes(r.choice)){
 r.trios=b.trios===true;r.manual=b.manual===true
 if(r.trios)r.max=6
 if(r.manual||r.trios)r.fixed=false
}
if(r.choice==='Caos')r.choice='Classica'
if(r.mode==='Caos')r.mode='Classica'
if(r.choice==='Survival')r.choice='Sopravvivenza'
if(r.mode==='Survival'){
 r.mode='Sopravvivenza';r.standings=[]
 for(const x of r.p)x.out=false
}
if(r.removed?.includes(key))return json({error:'Stanza · Sei stato espulso dall’host'})
if(r.practice&&key!==r.host)return json({error:'Allenamento privato'})
if(b.quick&&(!r.open||r.ranked||r.tournament||r.phase!=='wait'))return json({error:'Stanza non più disponibile'})
if(b.a==='playerCard'){
 const target=r.p.find(x=>x.name===b.target)
 if(!target||target.bot||r.closed)return json({error:'Giocatore non disponibile'})
 const profile=await q("select count(*) games,coalesce(sum(win),0) wins from results where player=?",target.key).first()
 return json({profile:{...profile,name:target.name,avatar:target.avatar,title:target.extras?.title||0,run:target.extras?.run||0}})
}
if(r.closed)return json({error:'Stanza chiusa'})
let v=row?.v||0,was=r.phase,dirty
let seat=r.p.find(x=>x.key===key),change=seat&&JSON.stringify(seat.avatar)!==JSON.stringify(b.avatar)
if(seat&&JSON.stringify(seat.extras)!==JSON.stringify(b.extras)){seat.extras=b.extras;change=true}
if(change)seat.avatar=b.avatar
if(r.fixed&&b.a==='start'&&r.phase==='wait'&&r.host===key){
 const keys=r.p.map(x=>x.key).filter(Boolean)
 b.clubs=(await q('select owner,partner,label,logo from clubs where accepted and owner=any(?::text[]) and partner=any(?::text[]) order by id desc',keys,keys).all()).results
}
try{dirty=fresh&&b.practice===true?beginPractice(r,b,key,t):step(r,fresh?{...b,a:'join'}:b,key,Date.now())}catch(e){return json({error:e.message})}
if(dirty||change){
let ops=[fresh?q('insert into rooms values(?,?,?,?)',id,1,JSON.stringify(r),t):q('update rooms set data=?,ts=?,v=v+1 where id=? and v=?',JSON.stringify(r),t,id,v)]
if(!r.practice&&r.ranked&&was==='play'&&b.a==='leave'&&seat&&!seat.out)
 ops.push(updateWallet(key,null,q("insert into results(id,player,name,win) select ?,?,?,0 where exists(select 1 from rooms where id=? and v=? and data=?) on conflict do nothing",id+'-'+r.round+'-'+key,key,u.display,id,v+1,JSON.stringify(r)),{match:id+'-'+r.round,ranked:true,win:false,forfeit:true,mode:r.choice}))
if(!r.practice&&was==='play'&&r.phase==='done')for(let x of r.p.filter(x=>!x.bot&&!x.idle).sort((a,b)=>a.key.localeCompare(b.key)))ops.push(updateWallet(x.key,null,q("insert into results(id,player,name,win,survival_points) select ?,?,?,?::int,?::int where exists(select 1 from rooms where id=? and v=? and data::jsonb->>'phase'='done' and data=?) on conflict do nothing",id+'-'+r.round+'-'+x.key,x.key,x.name,+(!teamGame(r)&&r.mode==='Sopravvivenza'?x.out:r.winners.includes(x.name)),r.standings?.find(y=>y.name===x.name)?.points??null,id,v+1,JSON.stringify(r)),{match:id+'-'+r.round,win:!teamGame(r)&&r.mode==='Sopravvivenza'?!!x.out:r.winners.includes(x.name),ranked:r.ranked,mode:r.mode,metrics:r.report?.find(m=>m.name===x.name),mvp:r.report?.[0]?.name===x.name,opponents:r.p.filter(y=>!y.bot&&!y.idle&&y.team!==x.team).map(y=>y.key),versus:r.p.filter(y=>!y.idle&&y.team!==x.team).map(y=>y.name),hardPair:r.choice==='HARD a coppie'||teamGame(r)&&r.mode==='HARD',actions:x.actions,place:r.standings?.find(y=>y.name===x.name)?.points,privateCup:r.tournament&&!r.open&&r.champion,champ:r.tournament&&r.champion,counter:x.counter,calls:x.calls,multi:x.multiCount}))
if(!r.practice&&was==='play'&&r.phase==='done'&&teamGame(r)){
 for(const pair of pairs(r))ops.push(q("insert into team_results(match_id,first_id,second_id,label,win) select ?,?,?,?,?::int where exists(select 1 from rooms where id=? and v=? and data=?) on conflict do nothing",id+'-'+r.round,pair.a,pair.b,pair.name,pair.win,id,v+1,JSON.stringify(r)))
}
let [res]=await db.batch(ops);if(!res.meta.changes)continue;v++;schedule(id,r)
}
let mine=r.p.findIndex(x=>x.key===key)
const reward=!r.practice&&r.phase==='done'&&mine>=0?(await q('select wallet from accounts where id=?',key).first()).wallet.last:null
return json({chat:chatFor(r,r.p[mine]),globalChat:teamGame(r)&&r.phase!=='wait'?globalChat(r):undefined,reward:reward?.match===id+'-'+r.round?reward:null,id,v,now:Date.now(),due:r.p[mine]?.due||0,discard:r.piles?.[0]?.slice(-4),mine,host:key===r.host,hand:r.p[mine]?.hand||[],...Object.fromEntries(['frozen','startedAt','endedAt','difficulty','cloth','impact','practice','report','cup','knockout','seconds','initial','teamNames','format','manual','trios','picking','history','multi','two','four','drawn','shout','standings','phase','mode','choice','max','auto','tournament','open','ranked','theme','fixed','fixedTeams','seq','end','alarm','grace','dir','turn','last','winners','champion','debt','sound','round'].map(k=>[k,r[k]])),tops:r.piles?.map(l=>l.at(-1)),players:r.p.map(({avatar,extras,name,bot,hand,score,out,idle,called,team,away,exposed})=>({shown:r.phase==='play'&&r.mode==='Pandemonio'&&exposed>0?hand:undefined,avatar,extras,name,bot,count:hand.length,score,out,idle,called,team,away}))})
}
return json({error:'Riprova'})
}
