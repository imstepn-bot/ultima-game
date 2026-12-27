import {env} from '../../db.js'
import {step} from './engine.js'
export async function POST(req){
const db=env.DB,b=await req.json(),t=Date.now(),q=(s,...a)=>db.prepare(s).bind(...a),json=Response.json.bind(Response)
if(!req.headers.get('content-type')?.startsWith('application/json'))return json({error:'Richiesta non valida'})
let token=req.headers.get('cookie')?.match(/(?:^|; *)orbit_sid=([a-f0-9-]+)/)?.[1]||''
let u=await q('select id,display,avatar,chatcolor from accounts join sessions on accounts.id=sessions.uid where token=? and expires>?',token,t).first()
if(!u)return json({login:true})
let key=u.id
b.chatcolor=u.chatcolor;b.name=u.display;b.avatar=JSON.parse(u.avatar).slice(0,10)
if(b.a==='home'){
let stats=await q('select count(*) games,coalesce(sum(win),0) wins from results where player=?',key).first()
let rank=(await q('select max(name) name,sum(win) wins,count(*) games from results group by player order by wins desc, count(*) asc,max(name) limit 10').all()).results
let survival=(await q('select max(name) name,sum(survival_points) points,count(*) games from results where survival_points is not null group by player order by points desc,count(*) asc,max(name) limit 10').all()).results
let rooms=(await q("select id,data from rooms where ts>? and data::jsonb->>'open'='true' order by ts desc limit 40",t-7200000).all()).results.map(({id,data})=>{let r=JSON.parse(data);return {id,name:r.p[0]?.name,count:r.p.length,max:r.max,mode:r.choice==='Survival'?'Sopravvivenza':r.choice==='Caos'?'Classica':r.choice,phase:r.phase,closed:r.closed}}).filter(x=>!x.closed)
return json({stats,rank,survival,rooms,name:u.display,avatar:b.avatar})}
let fresh=b.a==='create',id=fresh?crypto.randomUUID().replaceAll('-','').slice(0,8).toUpperCase():b.id
if(typeof id!=='string')return json({error:'Codice mancante'})
for(let attempt=0;attempt<4;attempt++){
let row=fresh?null:await q('select v,data from rooms where id=?',id).first()
if(!fresh&&!row)return json({error:'Stanza inesistente'})
let r=fresh?{multi:b.multi===true,two:b.two===true,four:b.four===true,host:key,choice:['Classica','Veloce','Squadre','Sopravvivenza','HARD','Random'].includes(b.choice)?b.choice:'Classica',max:[2,3,4,5,6,7,8].includes(b.max)?b.max:4,auto:!!b.auto,tournament:!!b.tournament,open:!!b.open,p:[],phase:'wait',chat:[]}:JSON.parse(row.data)
if(r.choice==='Caos')r.choice='Classica'
if(r.mode==='Caos')r.mode='Classica'
if(r.choice==='Survival')r.choice='Sopravvivenza'
if(r.mode==='Survival'){
 r.mode='Sopravvivenza';r.standings=[]
 for(const x of r.p)x.out=false
}
if(r.closed)return json({error:'Stanza chiusa'})
let v=row?.v||0,was=r.phase,dirty
let seat=r.p.find(x=>x.key===key),change=seat&&JSON.stringify(seat.avatar)!==JSON.stringify(b.avatar)
if(change)seat.avatar=b.avatar
try{dirty=step(r,fresh?{...b,a:'join'}:b,key,t)}catch(e){return json({error:e.message})}
if(dirty||change){
let ops=[fresh?q('insert into rooms values(?,?,?,?)',id,1,JSON.stringify(r),t):q('update rooms set data=?,ts=?,v=v+1 where id=? and v=?',JSON.stringify(r),t,id,v)]
if(was==='play'&&r.phase==='done')for(let x of r.p.filter(x=>!x.bot))ops.push(q("insert into results(id,player,name,win,survival_points) select ?,?,?,?::int,?::int where exists(select 1 from rooms where id=? and v=? and data::jsonb->>'phase'='done' and data=?) on conflict do nothing",id+'-'+r.round+'-'+x.key,x.key,x.name,+(r.mode==='Sopravvivenza'?x.out:r.winners.includes(x.name)),r.standings?.find(y=>y.name===x.name)?.points??null,id,v+1,JSON.stringify(r)))
let [res]=await db.batch(ops);if(!res.meta.changes)continue;v++
}
let mine=r.p.findIndex(x=>x.key===key)
return json({id,v,now:t,mine,host:key===r.host,hand:r.p[mine]?.hand||[],...Object.fromEntries(['multi','two','four','drawn','shout','standings','phase','mode','choice','max','auto','tournament','open','chat','seq','end','alarm','grace','dir','turn','last','winners','champion','debt','sound','round'].map(k=>[k,r[k]])),tops:r.piles?.map(l=>l.at(-1)),players:r.p.map(({avatar,name,bot,hand,score,out,called,team,away})=>({avatar,name,bot,count:hand.length,score,out,called,team,away}))})
}
return json({error:'Riprova'})
}
