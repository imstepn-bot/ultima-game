import {wear} from '../creatures.js'
import {earn,collect} from '../career.js'
import {daily,purchase,record} from '../perks.js'
import {retiredSkin} from './season.js'
import {catalog,fits,putOn} from '../shop.js'
const format=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Rome',year:'numeric',month:'2-digit',day:'2-digit'})
export function periods(t){
 const day=format.format(t),monday=new Date(day)
 monday.setUTCDate(monday.getUTCDate()-(monday.getUTCDay()+6)%7)
 return [day,monday.toISOString().slice(0,10),day.slice(0,7)]
}
const goals=[
 [['games',2,25,'Completa 2 partite'],['wins',1,35,'Vinci una partita'],['calls',3,20,'Dichiara ULTIMA! 3 volte']],
 [['games',12,100,'Completa 12 partite'],['wins',5,140,'Ottieni 5 vittorie'],['modes',3,80,'Prova 3 modalità']],
 [['games',40,300,'Completa 40 partite'],['wins',15,450,'Ottieni 15 vittorie'],['multi',30,200,'Gioca 30 combinazioni']]
]
const retired=new Map([['mc-pick',300],['mc-sword',400],['mc-goldpick',220],['mc-goldsword',260]])
function cleanGear(gear){
 return Object.fromEntries(Object.entries(gear||{}).filter(([k,id])=>!retiredSkin(id)&&!retired.has(id)&&!/-([567]|10)$/.test(k)))
}
export function wallet(data={},t=Date.now(),result){
 const w={coins:150,owned:[],gear:{},...data}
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
 w.periods=periods(t).map((id,i)=>{
  const p=w.periods?.[i]?.id===id?w.periods[i]:{id,games:0,wins:0,calls:0,multi:0,modes:[]}
  if(result){
   p.games++;p.wins+=Number(result.win);p.calls+=result.calls||0;p.multi+=result.multi||0
   if(!p.modes.includes(result.mode))p.modes.push(result.mode)
  }
  return p
 })
 if(result){
  let base=result.win?50:0,{bonus,completed,xp}=earn(w,result,t,w.periods[2].id)
  w.periods.forEach((p,i)=>goals[i].forEach(([k,target,price,title])=>{
   if(progress(p,k)>=target&&!p[k+'Paid']){p[k+'Paid']=true;bonus+=price;completed.push(title)}
  }))
  w.coins+=base+bonus
  w.last={xp,rating:record(w,result),base,bonus,completed,match:result.match}
 }
 return w
}
function progress(p,k){return k==='modes'?p.modes.length:p[k]}
export function view(w){
 return {...w,challenges:w.periods.map((p,i)=>goals[i].map(([k,target,price,title])=>({title,target,price,value:Math.min(target,progress(p,k))})))}
}
export function change(w,b){
 const item=catalog.find(x=>x.id===b.item)
 if(!item)throw Error('Articolo sconosciuto')
 const g=item.creature||item.mc||item.classic?(b.gender===1?1:0):item.g,mob=b.mob===true,key=g+'-'+(mob?12:item.slot)
 if(item.classic&&!mob)throw Error("Scegli una skin")
 if(mob&&(!w.gear[g+'-4']||!fits(item,g,12)||g!==(b.gender===1?1:0)))throw Error('Accessorio non compatibile')

 if(!item.classic&&b.a==='buy'&&!w.owned.includes(item.id)){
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
  if(b.a==='daily'&&!daily(w,w.periods[0].id))return view(w)
  if(['flair','preset','spin','podium'].includes(b.a))collect(w,b,w.periods[0].id)
  else if(b.a==='extra')purchase(w,b)
  else if(b.a!=='daily')change(w,b)
 }
  await client.query('update accounts set wallet=$1 where id=$2',[w,key])
  return view(w)
 }}
}
