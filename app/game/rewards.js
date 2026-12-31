import {wear} from '../creatures.js'
import {earn,collect} from '../career.js'
import {daily,purchase,record} from '../perks.js'
import {creditMission,retiredSkin,missions,track,season} from './season.js'
import {ownsMob,catalog,fits,putOn} from '../shop.js'
const format=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Rome',year:'numeric',month:'2-digit',day:'2-digit'})
export function periods(t){
 const day=format.format(t),monday=new Date(day)
 monday.setUTCDate(monday.getUTCDate()-(monday.getUTCDay()+6)%7)
 return [day,monday.toISOString().slice(0,10),day.slice(0,7)]
}
export function needsRefresh(w,t){
 const ids=periods(t)
 return w.login?.day!==ids[0]||ids.some((id,i)=>w.periods?.[i]?.id!==id||
 (!w.winter?.ended&&w.winter?.periods?.[i]?.id!==id))
}
const retired=new Map([['mc-pick',300],['mc-sword',400],['mc-goldpick',220],['mc-goldsword',260]])
function cleanGear(gear){
 return Object.fromEntries(Object.entries(gear||{}).filter(([k,id])=>!retiredSkin(id)&&!retired.has(id)&&!/-([567]|10|15)$/.test(k)))
}
export function wallet(data={},t=Date.now(),result){
 const w={coins:150,owned:[],gear:{},...data}
 if(w.extras?.deck!=null){w.extras={...w.extras};delete w.extras.deck}
 for(const id of new Set(w.owned))w.coins+=retired.get(id)||0
 w.owned=w.owned.filter(id=>!retired.has(id)&&!retiredSkin(id))
 w.gear=cleanGear(w.gear)
 if(w.presets)w.presets=Object.fromEntries(Object.entries(w.presets).map(([k,x])=>[k,{...x,gear:cleanGear(x.gear)}]))
 // Retire the old individual skins without leaving invalid equipment in saves.
 const strip=gear=>Object.fromEntries(Object.entries(gear||{}).filter(([,v])=>!String(v).startsWith('voxel-')))
 if(w.owned.some(x=>x.startsWith('voxel-'))){
  for(const id of new Set(w.owned)){
   const old=/^voxel-[01]-([012])-([0234])$/.exec(id)
   if(old)w.coins+=({0:210,2:350,3:180,4:140})[old[2]]+60*Number(old[1])
  }
  w.owned=w.owned.filter(x=>!x.startsWith('voxel-'))
  w.gear=strip(w.gear)
  if(w.presets)w.presets=Object.fromEntries(Object.entries(w.presets).map(([k,x])=>[k,{...x,gear:strip(x.gear)}]))
 }
 delete w.eclipse
 if(w.last){w.last={...w.last};delete w.last.tokens;delete w.last.level}
 if(w.flair)w.flair=w.flair.filter(i=>i!==10)
 if(w.badges)w.badges=w.badges.filter(i=>i!==6)
 if(w.extras?.frame===11)w.extras={...w.extras,frame:0}
 if(w.career?.pass){w.career={...w.career};delete w.career.pass}
 w.periods=periods(t).map((id,i)=>track(w.periods?.[i],id,result))
 const tokens=season(w,result)
 if(result){
  let base=result.win?50:0,{bonus,completed}=earn(w,result,t,w.periods[2].id)
  w.periods.forEach((p,i)=>missions(p,i).forEach(({k,target,price,title,value})=>{
   if(value>=target&&creditMission(p,k)){bonus+=price;completed.push(title)}
  }))
  w.coins+=base+bonus
  w.last={winterTokens:tokens,rating:record(w,result),base,bonus,completed,match:result.match}
 }
 return w
}
export function view(w){
 return {...w,now:Date.now(),challenges:w.periods.map((p,i)=>missions(p,i)),winterMissions:w.winter.periods?.map((p,i)=>missions(p,i,true))||[]}
}
export function change(w,b){
 const item=catalog.find(x=>x.id===b.item)
 if(!item)throw Error('Articolo sconosciuto')
 if((item.winter||item.wheel)&&!w.owned.includes(item.id))throw Error('Articolo da sbloccare')
 const g=item.anime||item.ebrelin||item.eternia||item.kitty||item.hunter||item.creature||item.mc||item.classic?(b.gender===1?1:0):item.g,mob=b.mob===true,key=g+'-'+(mob?12:item.slot)
 if(item.classic&&!mob)throw Error("Scegli una skin")
 if(mob&&(w.gear[g+'-4']?.startsWith('gp26-')||!w.gear[g+'-4']||!fits(item,g,12)||g!==(b.gender===1?1:0)))throw Error('Accessorio non compatibile')

 if(!item.classic&&b.a==='buy'&&!w.owned.includes(item.id)){
  if(ownsMob(w.owned,item))throw Error('Possiedi già questa skin')
  if(w.coins<item.price)throw Error('Monete insufficienti')
  w.coins-=item.price;w.owned.push(item.id)
 }
 if(!item.classic&&!w.owned.includes(item.id))throw Error('Articolo da acquistare')
 if(item.creature){
  if(b.a==='remove')w.gear=wear(w.gear,g,null)
  else w.gear=wear(w.gear,g,item.id)
 }
 else if(b.a==='remove'){if(w.gear[key]===item.id)delete w.gear[key]}
 else {
  w.gear=putOn(mob?w.gear:wear(w.gear,g,null),g,item,mob)
 }
 return w
}
export function updateWallet(key,b,insert,result){
 return {async run(client){
  if(insert&&!(await insert.run(client)).meta.changes)return {}
  const row=(await client.query('select wallet from accounts where id=$1 for update',[key])).rows[0]
  if(!row)return {}
  const w=wallet(row.wallet,Date.now(),result?.forfeit?null:result)
  if(result?.forfeit)record(w,result)
  if(!result){
  if(b.a==='daily')daily(w,w.periods[0].id)
  if(['flair','preset','spin','podium'].includes(b.a))collect(w,b,w.periods[0].id)
  else if(b.a==='extra')purchase(w,b)
  else if(b.a!=='daily')change(w,b)
 }
  await client.query('update accounts set wallet=$1 where id=$2',[w,key])
  return view(w)
 }}
}

export function gift(sender,to,item){
 return {async run(client){
 const x=catalog.find(c=>c.id===item)
 if(!x||!Number.isInteger(x.price)||x.price<=0||x.winter||x.level||x.classic||x.wheel||typeof to!=='string'||sender===to)return {error:'Regalo non valido'}
 const rows=(await client.query('select id,display,wallet from accounts where id=any($1::text[]) order by id for update',[[sender,to]])).rows
 if(rows.length!==2||!(await client.query('select id from friendships where accepted and ((sender=$1 and recipient=$2) or (sender=$2 and recipient=$1)) for share',[sender,to])).rows.length)return {error:'Scegli un amico confermato'}
 const from=rows.find(y=>y.id===sender),a=wallet(from.wallet),b=wallet(rows.find(y=>y.id===to).wallet)
 if(b.owned.includes(item)||ownsMob(b.owned,x))return {error:'Il tuo amico possiede già questo articolo'}
 if(a.coins<x.price)return {error:'Monete insufficienti'}
 a.coins-=x.price
 b.owned.push(item)
 b.gifts=[{name:x.name,from:from.display,time:Date.now()},...(b.gifts||[])].slice(0,20)
 for(const [id,w] of [[sender,a],[to,b]])await client.query('update accounts set wallet=$1 where id=$2',[w,id])
 return {account:view(a)}
 }}
}
