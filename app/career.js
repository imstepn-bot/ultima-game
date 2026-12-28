import {holidaySet} from './winter.js'
export const milestones=[
 ['games',10,100,'Primi passi'],['wins',5,150,'Cinque vittorie'],['wins',25,500,'Veterano'],['wins',100,1500,'Centenario'],['mvp',10,350,'Fuoriclasse'],['played',500,400,'Mano veloce']
]
export const flair=[
 ['frame','Bordo aurora',240],['frame','Bordo magma',360],['frame','Bordo prisma',500],
 ['entry','Ingresso cometa',300],['entry','Ingresso portale',400],['entry','Ingresso fulmine',550],
 ['call','ULTIMA glaciale',320],['call','ULTIMA solare',420],['call','ULTIMA arcobaleno',600],
 ['frame','Podio mensile',0],null,['entry','Ingresso polvere di stelle',0],['call','ULTIMA! Bufera di Natale',0],['frame','Corona astrale',0]
]
export const grinchChance=0.20
export const prizes=[20,40,60,25,100,35,75,'Cosmetico']
export const labels={frame:'Cornice',entry:'Ingresso',call:'ULTIMA'}
export const shame={draws:'🧲 Calamita',hits:'💀 Bersaglio',sent:'😈 Infame',misses:'🧠 Smemorato',near:'🤡 Illuso',slow:'🐌 Lumaca'}
export function rotation(day){
 const d=Math.floor(Date.parse(day)/86400000)%9
 return [d,(d+4)%9,(d+8)%9]
}
export function earn(w,result,t,month){
 const c=w.career??={}
 const add=(k,n)=>c[k]=(c[k]||0)+n
 const m=result.metrics||{}
 add('games',1);add('wins',+result.win);add('mvp',+!!result.mvp)
 for(const k of ['played','draws','hits','misses','time','turns','sent'])add(k,m[k]||0)
 if(!result.win&&m.near)add('near',1)

 if(result.privateCup&&result.win){
  w.cups=(w.cups||0)+1
  w.cupLog=[{time:t,mode:result.hardPair?'HARD a coppie':result.mode},...(w.cupLog||[])].slice(0,20)
 }
 if(result.ranked){
  const months=w.months??={}
  const a=months[month]??={wins:0,games:0}
  a.games++;a.wins+=+result.win
 }
 for(const id of result.opponents||[]){
  const vs=w.duels??={}
  const pair=vs['u'+id]??={wins:0,games:0}
  pair.history=[{time:t,mode:result.hardPair?'HARD a coppie':result.mode,win:result.win},...(pair.history||[])].slice(0,10)
  pair.games++;pair.wins+=+result.win
 }
 w.recent=[{time:t,mode:result.hardPair?'HARD a coppie':result.mode,win:result.win,versus:result.versus,mvp:result.mvp,played:m.played,draws:m.draws},...(w.recent||[])].slice(0,20)
 let bonus=0
 const completed=[]
 w.badges??=[]
 milestones.forEach(([key,n,coins,title],i)=>{
  if(c[key]>=n&&!w.badges.includes(i)){bonus+=coins;w.badges.push(i);completed.push(title)}
 })
 return {bonus,completed}
}
function unlock(w,id){
 const ids=w.flair??=[]
 if(!ids.includes(id))ids.push(id)
}
export function spinReady(spin,day,now){
 if(spin?.free===true)return 0
 return spin?.at!=null?spin.at+86400000:spin?.day===day?now+1:0
}
export function collect(w,b,day,now=Date.now(),random=Math.random){
 w.extras??={}
 if(b.a==='podium'){if(b.monthly!==false)unlock(w,9);if(b.season)unlock(w,13);return}
 if(b.a==='spin'){
  if(spinReady(w.spin,day,now)>now)throw Error('Giro già usato')
  const roll=random(),i=roll<grinchChance?7:Math.min(prizes.length-1,Math.floor((roll-grinchChance)/(1-grinchChance)*prizes.length))
  let amount=prizes[i]
  if(roll<grinchChance){
   const ids=holidaySet.map(x=>x.id)
   if(ids.every(id=>w.owned.includes(id)))amount=250
   else {for(const id of ids)if(!w.owned.includes(id))w.owned.push(id);amount='Maschera del Grinch + maglione Natale alpino'}
  }else if(i===7){
   if(w.flair?.includes(11))amount=150
   else unlock(w,11)
  }
  if(typeof amount==='number')w.coins+=amount
  w.spin={day,i,at:now,label:roll<grinchChance&&typeof amount==="string"?amount:typeof amount==='number'?amount+' monete':flair[11][1]}
  return
 }
 if(b.a==='preset'){
  w.presets??={}
  w.presets[b.slot]=b.value
  return
 }
 const id=b.option,item=flair[id]
 if(!Number.isInteger(id)||!item)throw Error('Articolo sconosciuto')
 if(!w.flair?.includes(id)){
  if(!rotation(day).includes(id)||item[2]!==b.price)throw Error('Prezzo cambiato, aggiorna la pagina')
  if(w.coins<item[2])throw Error('Monete insufficienti')
  w.coins-=item[2];unlock(w,id)
 }
 w.extras[item[0]]=b.reset?0:id+1
}
