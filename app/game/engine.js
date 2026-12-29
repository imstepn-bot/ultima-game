import {arrange} from './clubs.js'
export function chatFor(r,seat){
 if(teamGame(r)&&r.phase!=='wait'&&!r.picking)return seat?r.privateChat?.[seat.team]||[]:[]
 return globalChat(r)
}
export function globalChat(r){
 return r.chat.filter(x=>typeof x!=='string')
}
import {reactions,powers,allowed,special,cardMode,teamCapacity,teamGame,teamChoice,legal,compatible,names} from '../hand.js'
const more=['Pandemonio','Vendetta','HARD Extreme']
const modes=['Classica','Veloce','Squadre','Sopravvivenza','HARD']
function shuffle(a){for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function shuffleSeats(players){
 const first=1+Math.floor(Math.random()*(players.length-1))
 const rest=shuffle(players.filter((_,i)=>i!==first))
 // Una semplice rotazione lascia gli stessi vicini sullo schermo.
 if(rest.length>1&&rest.every((x,j)=>x===players[(first+j+1)%players.length])){
  ;[rest[0],rest[1]]=[rest[1],rest[0]]
 }
 players.splice(0,players.length,players[first],...rest)
}
function seatTrios(p,rematch){
 const teams=[0,1].map(j=>shuffle(p.filter(x=>x.team===j)))
 if(teams.some(group=>group.length!==3))throw Error('Servono due squadre da tre')
 if(teams[0][0].team!==p[0].team)teams.reverse()
 if(rematch){
  teams.reverse()
  if(teams[0][0]===p[1]&&teams[1][0]===p[2])teams[0].reverse()
 }else{
  const k=teams[0].indexOf(p[0])
  ;[teams[0][0],teams[0][k]]=[teams[0][k],teams[0][0]]
 }
 p.splice(0,6,...teams[0].flatMap((x,i)=>[x,teams[1][i]]))
}
function seatPartners(players,rematch){
 const n=players.length
 const first=rematch?1+Math.floor(Math.random()*(n-1)):0
 const order=[players[first],...shuffle(players.filter((_,j)=>j!==first))]
 const near=[],far=[],seen=new Set()
 for(const x of order){
  if(seen.has(x.team))far[near.findIndex(y=>y.team===x.team)]=x
  else {near.push(x);seen.add(x.team)}
 }
 if(near.length!==n/2||near.some((_,j)=>!far[j]))throw Error('Ripeti il sorteggio delle squadre')
 if(rematch&&near.concat(far).every((x,j)=>x===players[(first+j)%n])){
  ;[near[1],far[1]]=[far[1],near[1]]
 }
 players.splice(0,n,...near,...far)
}
export function step(r,b,key,t){
let {p}=r,i=p.findIndex(x=>x.key===key),me=p[i],a=b.a
function check(ok,msg='Mossa non valida'){if(!ok)throw Error(msg)}
function log(msg){r.history=[...(r.history||[]),msg].slice(-150)}
function say(msg){log(msg)}
function declare(x){
 if(!x.bot)x.calls=(x.calls||0)+1;x.called=true;x.due=0;r.shout=p.indexOf(x);r.sound=t;say(x.name+' · ULTIMA!')
}
function arm(x){
 if(x.called||x.due||x.out)return
 if(x.bot)declare(x)
 else x.due=t+2000
}
function timer(){
 let x=p[r.turn]
 r.started=t
 if(!r.debt&&x.hand.length===2&&compatible(r,x.hand)&&x.hand.some((c,j)=>(r.drawn==null||r.drawn===j)&&legal(c,r.piles[0].at(-1),x.hand,cardMode(r),0)))arm(x)
 r.end=t+(p[r.turn].bot||p[r.turn].away?1450:r.seconds?r.seconds*1000:r.mode==='Veloce'?5000:10000)}
function start(){
check(p.length>=2,'Servono almeno due giocatori')
if(r.format)check(!r.knockout&&p.length===teamCapacity(r.format,r.max),'Servono '+teamCapacity(r.format,r.max)+' giocatori')
let pool=modes.filter(m=>m!=='Squadre'||p.length>=4&&p.length%2===0)
const size=r.trios?3:2
const replay=r.phase==='done'&&teamGame(r)&&r.teamNames?.length===p.length/size
const fresh=!replay&&r.phase!=='teams'&&(!r.mode||!r.round||!r.tournament||r.champion)
if(fresh)r.mode=r.choice==='Random'?shuffle(r.format!=null?pool.filter(m=>m!=='Squadre'):pool)[0]:teamChoice(r.choice)?'Squadre':r.choice
if(r.knockout){
 check(r.choice!=='Random'&&!['Random','Squadre','Sopravvivenza'].includes(r.mode)&&[2,4,8].includes(p.length),'Eliminazione diretta individuale con 2, 4 o 8 giocatori')
 if(!r.cup||r.champion){
  const list=shuffle(p.map(x=>x.name))
  r.cup={matches:[],index:0}
  for(let n=list.length;n>=2;n/=2)for(let j=0;j<n;j+=2)r.cup.matches.push({size:n,names:n===list.length?list.slice(j,j+2):[null,null]})
 }else r.cup.index++
}
check(more.includes(r.mode)||pool.includes(r.mode),'Squadre richiede 4, 6 o 8 giocatori')
if(teamGame(r)&&r.trios)check(p.length===6,'Il 3 vs 3 richiede sei giocatori')
if(teamGame(r)&&fresh){
 r.picking=!!r.manual
 const fixed=r.manual||r.trios?[]:arrange(p,r.fixed?b.clubs||[]:[])
 if(r.manual)p.forEach(x=>x.team=null)
 else if(r.trios)shuffle([...p]).forEach((x,j)=>x.team=j%2)
 r.fixedTeams=fixed;r.privateChat={}
 const ids=p.map(x=>x.team)
 p.forEach((x,j)=>Object.assign(x,{team:ids[j],hand:[],out:false,due:0,score:0}))
 Object.assign(r,{phase:'teams',teamNames:['Comete','Fulmini','Draghi','Fenici'].slice(0,p.length/size).map((n,j)=>fixed[j]||n),end:0,seq:(r.seq||0)+1})
 say(r.picking?'Scegliete le squadre.':'Squadre sorteggiate. Scegliete i nomi.')
 return
}
if(r.knockout){
 const pair=r.cup.matches[r.cup.index].names
 p.sort((a,b)=>Number(pair.includes(b.name))-Number(pair.includes(a.name)))
 if(Math.random()<.5)[p[0],p[1]]=[p[1],p[0]]
}else if(teamGame(r))(r.trios?seatTrios:seatPartners)(p,!!r.round)
else if(r.round)shuffleSeats(p)
if(!teamGame(r))r.teamNames=null
if(r.champion||!r.tournament)p.forEach(x=>x.score=0)
Object.assign(r,{phase:'play',frozen:0,startedAt:t,endedAt:null,impact:null,pickup:null,history:[],drawn:null,shout:null,standings:[],champion:false,winners:[],round:(r.round||0)+1,turn:0,dir:1,debt:0,seq:(r.seq||0)+1,deck:[],piles:[[]],last:null})
for(let c=0;c<5;c++)for(let v of '01234567890123456789SSRR22'.split('').map((x,j)=>j>=24?'+2':x))r.deck.push({c,v})
for(let j=0;j<10;j++)r.deck.push({c:5,v:j%2?'★':'+4'})
if(cardMode(r)==='HARD Extreme')for(let j=0;j<4;j++)r.deck.push({c:5,v:'⇆'},{c:5,v:'⟳'})
if(['HARD','HARD Extreme','Pandemonio'].includes(cardMode(r)))for(let i=0;i<3;i++)r.deck.push({c:5,v:'+7'},{c:5,v:'+10'})
if(r.mode==='Pandemonio')for(const v of Object.keys(powers))for(let j=0;j<3;j++)r.deck.push({c:5,v})
shuffle(r.deck)
for(let pile of r.piles)pile.push(...r.deck.splice(r.deck.findIndex(x=>/^\d$/.test(x.v)),1))
p.forEach((x,j)=>Object.assign(x,{exposed:0,attackers:[],reaction:null,metrics:{peak:r.initial||7,played:0,draws:0,hits:0,misses:0,time:0,turns:0},idle:!!r.knockout&&j>1,actions:{},counter:0,calls:0,multiCount:0,hand:r.knockout&&j>1?[]:r.deck.splice(0,r.initial||7),out:!!r.knockout&&j>1,due:0,called:false,team:teamGame(r)?x.team:j}))
r.report=null;r.returned=false;r.penaltyBy=null
timer();say('Giro '+r.round+' · '+(r.choice==='HARD a coppie'?r.choice:r.mode))
if(r.round>1)say('Posti sorteggiati · Inizia '+p[0].name)
}
function draw(x,n){
x.due=0;
r.pickup={at:t,count:n}
if(n>=2)r.impact={name:x.name,count:n,at:t}
if(x.metrics&&n>1)x.metrics.hits++
while(n--){
if(!r.deck.length){
let cards=r.piles.flatMap(l=>l.splice(0,l.length-1))
if(!cards.length)break
r.deck=shuffle(cards)}
const card=r.deck.pop();delete card.color;if(x.metrics)x.metrics.draws++;x.hand.push(card);if(x.metrics)x.metrics.peak=Math.max(x.metrics.peak||0,x.hand.length);x.called=false}
}
function credit(total,target){
 const sender=p.find(y=>y.name===r.penaltyBy)
 if(sender&&target&&total>0&&target!==sender){
  const i=sender.attackers?.indexOf(target.name)??-1
  if(i>=0||r.returned){
   if(i>=0)sender.attackers.splice(i,1)
   if(sender.metrics)sender.metrics.revenge=(sender.metrics.revenge||0)+1
  }
  target.attackers??=[]
  if(!target.attackers.includes(sender.name))target.attackers.push(sender.name)
 }
 if(sender){sender.actions??={};sender.actions.sent=(sender.actions.sent||0)+total}
}
function closeRound(){
 r.endedAt=t
 r.report=p.filter(x=>!x.idle).map(x=>{
 const m=x.metrics||{}
 const sent=x.actions?.sent||0
 return {name:x.name,counter:x.counter,...m,sent,score:(m.played||0)+2*(x.counter||0)+sent+2*(x.calls||0)-3*(m.misses||0),near:x.hand.length===1}
}).sort((a,b)=>b.score-a.score)
r.phase='done'
 const marker={divider:r.round,sent:t}
 r.chat=[...r.chat,marker].slice(-30)
 if(teamGame(r)){
  r.privateChat??={}
  r.teamNames.forEach((_,i)=>{r.privateChat[i]=[...(r.privateChat[i]||[]),marker].slice(-30)})
 }
}
function finish(x){
closeRound();r.winners=p.filter(y=>y.team===x.team).map(y=>{y.score++;return y.name})
r.champion=!r.tournament||x.score>=3
if(r.knockout){
 const {matches,index}=r.cup
 matches[index].winner=x.name
 r.champion=index===matches.length-1
 if(!r.champion)matches[(matches.length+1)/2+Math.floor(index/2)].names[index%2]=x.name
}
r.end=r.auto||!r.champion?t+(r.knockout?10000:6500):0
say('Vittoria · '+r.winners.join(' e '))}
function next(){
 if(r.frozen>0&&!--r.frozen)log('Gelo terminato · Speciali disponibili')
 for(const y of p)if(y.exposed>0)y.exposed--
 do{r.turn=(r.turn+r.dir+p.length)%p.length}while(p[r.turn].out)}
if(r.removed?.includes(key))throw Error('Stanza · Sei stato espulso dall’host')
if(a==='join'){
if(me){if(!me.away)return false;me.away=false}
else{check(r.phase==='wait'&&p.length<r.max,'Stanza piena o partita iniziata')
let name=String(b.name||'').trim().slice(0,16)
check(name&&!p.some(x=>x.name.toLowerCase()===name.toLowerCase()),'Nome occupato o mancante')
p.push({avatar:b.avatar,extras:b.extras,key,name,hand:[],score:0})}
return true}
let expired=false
if(r.phase==='play')for(const x of p){
 if(x.due&&t>=x.due){
  if(x.metrics)x.metrics.misses++;draw(x,3);say(x.name+' · ULTIMA! non dichiarato · +3');expired=true
 }
}
if(a==='expire')return expired
if(expired&&me&&a==='call'&&!me.due)return true
if(a==='sync'&&(!r.end||r.end>t))return expired
if(a==='react'){
 check(me&&!me.bot&&!me.idle&&r.phase==='play'&&reactions.includes(b.emoji))
 check(!me.reaction||t-me.reaction.at>=2200,'Aspetta un momento')
 me.reaction={emoji:b.emoji,at:t}
 return true
}
if(a==='chat'){
 check(me&&typeof b.msg==='string'&&b.msg.trim())
 const privateRoom=teamGame(r)&&r.phase!=='wait'&&!r.picking
 check(privateRoom?['team','global'].includes(b.channel):b.channel==='table','Chat cambiata, riprova')
 const message={sent:t,name:me.name,msg:b.msg.slice(0,140),color:b.chatcolor}
 if(privateRoom&&b.channel==='team'){
  r.privateChat??={}
  r.privateChat[me.team]=[...(r.privateChat[me.team]||[]),message].slice(-30)
 }else r.chat=[...r.chat,message].slice(-30)
 return true
}
if(a==='kick'){
 check(me&&key===r.host,'Solo l’host può espellere')
 check(!r.ranked||r.phase!=='play','Classificata in corso')
 check(b.phase===r.phase,'La fase della partita è cambiata')
 i=p.findIndex(x=>x.name===b.target)
 check(i>=0&&p[i]!==me,'Giocatore non disponibile')
 me=p[i]
 if(!me.bot)(r.removed??=[]).push(me.key)
}
if(a==='leave'||a==='kick'){
 check(me)
 const playing=r.phase==='play',current=p[r.turn],wasTurn=current===me
 if(playing&&wasTurn)next()
 const target=p[r.turn]
 p.splice(i,1)
 if(a==='leave'&&r.host===key)r.host=p.find(x=>!x.bot)?.key
 if(!r.host){r.closed=true;r.end=0;return true}
 say(me.name+(a==='kick'?' è stato espulso dall’host':' ha lasciato il tavolo'))
 r.shout=null;r.seq=(r.seq||0)+1
 if(r.phase==='wait')return true
 if(r.knockout){
  Object.assign(r,{cup:null,phase:'wait',mode:null,end:0,debt:0,drawn:null,champion:false})
  p.forEach(y=>Object.assign(y,{idle:false,out:false,hand:[],due:0}))
  return true
 }
 if(playing&&me.hand.length)r.deck=shuffle(r.deck.concat(me.hand))
 r.turn=Math.max(0,p.indexOf(target))
 const live=p.filter(x=>!x.out)
 if(playing&&!teamGame(r)&&r.mode==='Sopravvivenza'&&live.length===1&&r.standings.length){
  r.standings.push({name:live[0].name,points:0})
  const first=p.find(x=>x.name===r.standings[0].name)
  if(first)finish(first)
  else {closeRound();r.winners=[r.standings[0].name];r.end=0}
 }else if(live.length<2||r.phase==='done'||r.phase==='teams'||teamGame(r)){
  Object.assign(r,{phase:'wait',picking:false,end:0,mode:null,drawn:null,debt:0,standings:[]})
  p.forEach(x=>Object.assign(x,{hand:[],out:false,due:0,score:0}))
  say('Mano interrotta. In attesa di giocatori.')
 }else if(wasTurn||r.mode==='Vendetta'&&r.debt&&r.penaltyBy===me.name){
  r.drawn=null;r.debt=0;timer()
 }
 return true
}
if(a==='teamSetup'){
 check(key===r.host&&r.phase==='wait'&&!r.knockout)
 if(b.format!=null){
  const capacity=teamCapacity(b.format,b.seats)
  check([0,2,3].includes(b.format)&&(!b.format||p.length<=capacity),'Troppi giocatori per questo formato')
  if(teamChoice(r.choice))r.choice=r.choice==='Squadre'?'Classica':'HARD'
  r.format=b.format;r.trios=b.format===3;r.manual=!!b.format&&b.manual===true
  if(b.format)r.max=capacity
  if(r.manual||r.format!==2)r.fixed=false
  return true
 }
 check(teamChoice(r.choice))
 check(!b.trios||p.length<=6,'Ci sono più di sei giocatori')
 r.trios=b.trios===true;r.manual=b.manual===true
 if(r.trios)r.max=6
 if(r.manual||r.trios)r.fixed=false
 return true
}
if(a==='pickTeam'||a==='confirmTeams'||a==='fillTeams'){
 check(r.phase==='teams'&&r.picking&&me&&b.seq===r.seq,'Formazione aggiornata, riprova')
 const size=r.trios?3:2
 const free=j=>size-p.filter(x=>x.team===j).length
 if(a==='pickTeam'){
  const target=p.find(x=>x.name===b.target)
  check(target&&(target===me||key===r.host))
  check(b.team===null||Number.isInteger(b.team)&&b.team>=0&&b.team<r.teamNames.length&&free(b.team)>0,'Squadra completa')
  target.team=b.team
 }else{
  check(key===r.host)
  if(a==='fillTeams'){
   const slots=shuffle(r.teamNames.flatMap((_,j)=>Array(free(j)).fill(j)))
   for(const x of p)if(x.team==null)x.team=slots.pop()
  }else{
   check(r.teamNames.every((_,j)=>free(j)===0),'Completa prima le squadre')
   r.picking=false;r.privateChat={}
   say('Formazioni confermate. Scegliete i nomi.')
  }
 }
 r.seq++
 return true
}
if(a==='renameTeam'){
 check(!r.picking)
 check(!r.fixedTeams?.[b.team]&&r.phase==='teams'&&me&&Number.isInteger(b.team)&&r.teamNames[b.team]&&b.seq===r.seq)
 check(me.team===b.team||key===r.host&&p.filter(x=>x.team===b.team).every(x=>x.bot))
 const label=typeof b.label==='string'?b.label.trim().replace(/\s+/g,' '):''
 check(label.length>=1&&label.length<=18,'Usa da 1 a 18 caratteri')
 check(!r.teamNames.some((x,j)=>j!==b.team&&x.toLowerCase()===label.toLowerCase()),'Nome squadra già usato')
 r.teamNames[b.team]=label
 return true
}
if(a==='newGame'){
 check(key===r.host&&r.phase==='done'&&b.seq===r.seq)
 Object.assign(r,{phase:'wait',cup:null,mode:null,end:0,teamNames:null,champion:false,standings:[],debt:0,drawn:null,seq:r.seq+1})
 p.forEach(x=>Object.assign(x,{hand:[],out:false,due:0,score:0}))
 say('Nuova partita · scegliete la modalità')
 return true
}
if(a==='setMode'){
 check(r.phase==='wait'&&key===r.host&&[...modes,...more,'HARD a coppie','Random'].includes(b.mode))
 check(!r.knockout||!['Squadre','HARD a coppie','Sopravvivenza','Random'].includes(b.mode),'Scegli una modalità individuale')
 if(teamChoice(b.mode)){r.format=undefined}
 else if(!r.format){r.trios=false;r.manual=false}
 r.choice=b.mode;if(teamChoice(b.mode))r.max=Math.max(4,r.max+(r.max%2));return true
}
if(a==='bot'){check(!r.ranked,'Niente bot in classificata');check(key===r.host&&r.phase==='wait'&&p.length<r.max)
let name=['Niko','Luna','Milo','Aria','Leo','Zoe','Max','Iris','Teo'].find(n=>!p.some(x=>x.name===n))
p.push({name,bot:true,hand:[],score:0});return true}
if(a==='deal'){check(!r.picking&&r.phase==='teams'&&key===r.host&&b.seq===r.seq);start();return true}
if(a==='start'||a==='sync'&&r.phase==='done'){check(['wait','done'].includes(r.phase)&&(a==='sync'||key===r.host));start();return true}
check(r.phase==='play')
if(a==='call'){check(me?.due&&t<me.due&&!me.called);declare(me);return true}
let x=p[r.turn],moves=[]
const blocked=r.debt&&((r.piles[0].at(-1).v==='+2'?!r.two:!r.four)&&r.mode==='Vendetta')
x.hand.forEach((card,j)=>{
if(blocked||r.drawn!=null&&j!==r.drawn)return
if(allowed(r,card,r.piles[0].at(-1),x.hand))moves.push({j,k:0})
})
let auto=t>=r.end
if(!auto)check(i===r.turn&&b.seq===r.seq,'Turno cambiato')
let move=auto?(x.bot?botDecision(r,moves):moves[0]):moves.find(m=>m.j===b.j&&m.k===b.k&&a==='play')
if(!auto&&x.due)throw Error('Premi prima ULTIMA!')
if(x.metrics){x.metrics.time+=Math.max(0,t-(r.started??t));x.metrics.turns++}
r.seq++
if(!auto&&a==='revenge'){
 check(r.mode==='Vendetta'&&r.debt&&!r.returned&&r.penaltyBy)
 const sender=p.findIndex(y=>y.name===r.penaltyBy)
 check(sender>=0&&sender!==r.turn)
 r.last={from:r.turn,target:sender,revenge:true,seq:r.seq,at:t}
 r.turn=sender;r.penaltyBy=x.name;r.returned=true
 log(x.name+' restituisce +'+r.debt+' a '+p[sender].name)
 credit(Math.min(r.debt,r.deck.length+r.piles[0].length-1),p[sender]);draw(p[sender],r.debt);r.debt=0;next();timer();return true
}
if(r.drawn!=null&&!auto&&a==='pass'){
log(x.name+' passa');r.drawn=null;next();timer();return true
}
if(!move){
check(auto||a==='draw','Mossa non valida')
check(r.drawn==null,'Hai già pescato in questo turno')
let n=r.debt||1,before=x.hand.length
if(r.debt)credit(Math.min(n,r.deck.length+r.piles[0].length-1),x)
draw(x,n);log(x.name+' pesca '+n+(n===1?' carta':' carte'));r.debt=0;r.last={from:r.turn,draw:n,seq:r.seq}
if(n===1&&!x.out&&x.hand.length>before){
let card=x.hand[before],top=r.piles[0].at(-1)
if(allowed(r,card,top,x.hand)){
r.drawn=before;timer();return true
}}
next()
}else{
let {j,k}=move,card=x.hand[j],{c,v}=card
const also=auto?(x.bot&&r.difficulty==='hard'&&r.multi&&!r.debt&&/^\d$/.test(v)?
 x.hand.flatMap((z,i)=>i!==j&&z.v===v?[i]:[]):[]):(b.also??[])
check(Array.isArray(also)&&also.length<=x.hand.length)
if(also.length){
check(!r.debt&&new Set([j,...also]).size===1+also.length)
check(also.every(i=>Number.isInteger(i)&&i>=0&&i<x.hand.length))
check(compatible(r,[card,...also.map(i=>x.hand[i])]))
}
if(x.metrics)x.metrics.played+=1+also.length
if(also.length)x.multiCount=(x.multiCount||0)+1;let played=[card,...also.map(i=>x.hand[i])]
if(!auto){
 const actions=x.actions??={}
 const add=(k,n=1)=>actions[k]=(actions[k]||0)+n
 add('cards',played.length)
 if(r.drawn!=null)add('fresh')
 if(played.length>=3)add('triple')
 if(v==='R')add('reverse')
 if(v==='S')add('skip')
 if(c===5)add('wild')
 if(v==='+2')add('two')
 if(v==='+4')add('four')
 if(v==='+7'||v==='+10')add('heavy')
}
for(let idx of [j,...also].sort((a,b)=>b-a))x.hand.splice(idx,1)
r.drawn=null
if(v==='Jolly'){
 const top=r.piles[0].at(-1)
 card.color=top.color??top.c
 log(x.name+' annulla +'+r.debt)
 r.debt=0;r.penaltyBy=null
}else if(c===5){card.color=auto?(x.bot&&r.difficulty==='hard'?[0,1,2,3,4].sort((a,b)=>x.hand.filter(z=>z.c===b).length-x.hand.filter(z=>z.c===a).length)[0]:Math.floor(Math.random()*5)):b.color;check([0,1,2,3,4].includes(card.color))}
r.last={from:r.turn,k,seq:r.seq,at:t,combo:played.length};r.piles[k].push(...played)
const label=y=>(({'⇆':'Scambio mano','⟳':'Rotazione mani',R:'Inversione',S:'Blocco','★':'Jolly'})[y.v]||y.v)+' '+names[y.color??y.c]
log(x.name+' → '+played.map(label).join(' · '))
if(!x.hand.length){
 if(r.mode!=='Sopravvivenza'){finish(x);return true}
 const points=r.standings.length?1:3
 x.out=true
 r.standings.push({name:x.name,points});r.last.place=r.standings.length
 say(x.name+' · '+r.standings.length+'° posto · +'+points+' pt')
 const active=p.filter(y=>!y.out)
 if(active.length>1){next();timer();return true}
 r.standings.push({name:active[0].name,points:0})
 say(active[0].name+' perde la mano')
 // The earliest completed team wins, even if a different team placed first individually.
 const placed=r.standings.slice(0,-1).map(entry=>p.find(y=>y.name===entry.name))
 const first=teamGame(r)?placed.find((y,j)=>y&&p.every(z=>z.team!==y.team||placed.indexOf(z)>=0&&placed.indexOf(z)<=j)):placed[0]
 if(first)finish(first)
 else {closeRound();r.winners=[r.standings[0].name];r.end=0}
 return true
}
if(r.mode==='Pandemonio'){
 const active=p.filter(y=>!y.out),others=active.filter(y=>y!==x)
 const pick=list=>list[Math.floor(Math.random()*list.length)]
 if(v==='Furto'){
  const eligible=others.filter(y=>y.hand.length>=2)
  const victim=pick(eligible.length?eligible:others)
  const amount=Math.min(2,victim.hand.length)
  r.last.target=p.indexOf(victim);r.last.stolen=amount
  for(let n=0;n<amount;n++)x.hand.push(...victim.hand.splice(Math.floor(Math.random()*victim.hand.length),1))
  if(x.metrics)x.metrics.peak=Math.max(x.metrics.peak||0,x.hand.length)
  x.called=false;x.due=0
  log(x.name+' ruba '+amount+(amount===1?' carta':' carte')+' a '+victim.name)
  if(!victim.hand.length){victim.due=0;finish(victim);return true}
  if(victim.hand.length===1)arm(victim)
 }
 if(v==='Bomba'){
  const target=pick(active)
  r.last.target=p.indexOf(target);draw(target,5);log('Bomba · '+target.name+' pesca 5 carte')
 }
 if(v==='Mani Scoperte'){
  const target=auto?pick(others):others.find(y=>y.name===b.target)
  check(target,'Scegli un avversario al tavolo')
  r.last.target=p.indexOf(target);target.exposed=active.length+1
  log('Mani Scoperte · '+target.name+' per un giro')
 }
 if(v==='Gelo')r.frozen=active.length+1
}
if(v==='Terremoto'||r.mode==='HARD Extreme'&&['⇆','⟳'].includes(v)){
 const active=p.filter(y=>!y.out)
 const targets=v==='⇆'?[x,active[(active.indexOf(x)+r.dir+active.length)%active.length]]:active
 if(v==='⇆')r.last.target=p.indexOf(targets[1])
 const hands=targets.map(y=>y.hand)
 targets.forEach((y,j)=>{y.hand=hands[(j-r.dir+hands.length)%hands.length];if(y.metrics)y.metrics.peak=Math.max(y.metrics.peak||0,y.hand.length);y.called=false;y.due=0;if(y.hand.length===1)arm(y)})
 log(v==='⇆'?x.name+' scambia con '+targets[1].name:'Tutte le mani ruotano nel senso del giro')
}else if(x.hand.length===1)arm(x)
if(v==='R'){r.dir*=-1;log('Giro '+(r.dir===1?'orario':'antiorario'))}
next()
if(v==='S'||v==='R'&&p.filter(y=>!y.out).length===2){r.last.target=r.turn;log(x.name+' salta '+p[r.turn].name);next()}
if(v.startsWith('+')){
 r.last.target=r.turn
 if(r.debt&&!auto)x.counter=(x.counter||0)+1
 r.returned=false;r.penaltyBy=x.name;r.debt+=Number(v)
 const y=p[r.turn],enabled=v==='+2'?r.two:v==='+4'?r.four:['HARD','HARD Extreme','Pandemonio'].includes(cardMode(r))
 const stack=y.hand.some(z=>(enabled||z.v==='Jolly')&&allowed(r,z,card,y.hand))
 if(!stack&&r.mode!=='Vendetta'){
  log(x.name+' → '+y.name+' pesca '+r.debt+' e salta')
  credit(Math.min(r.debt,r.deck.length+r.piles[0].length-1),y);draw(y,r.debt);r.debt=0;next()
 }else log(y.name+' può rispondere o pescare '+r.debt)
}
}
timer()
return true
}

export function beginPractice(r,b,key,t){
 Object.assign(r,{practice:true,open:false,ranked:false,fixed:false,knockout:false,tournament:false})
 step(r,{...b,a:'join'},key,t)
 while(r.p.length<r.max)step(r,{a:'bot'},key,t)
 return step(r,{a:'start'},key,t)
}

export function botDecision(r,moves){
 const x=r.p[r.turn],hand=x.hand
 if(!moves.length)return
 if(r.difficulty==='easy')return moves[Math.floor(Math.random()*moves.length)]
 if(r.difficulty!=='hard')return moves[0]
 const active=r.p.filter(y=>!y.out)
 const next=active[(active.indexOf(x)+r.dir+active.length)%active.length]
 const count=c=>hand.filter(z=>z.c===c).length
 const score=({j})=>{
  const {v,c}=hand[j]
  if(hand.length===1)return 1000
  const remain=hand.filter((_,k)=>k!==j)
  if(remain.length===1&&special(remain[0].v)&&!['⇆','⟳'].includes(v))return -100
  if(v==='⇆'&&next)return (hand.length-next.hand.length-1)*5
  const attack=v.startsWith('+')?Number(v):v==='S'?3:0
  return count(c)+(c===5?-2:0)+attack*(next?.hand.length<=2?3:0.6)+(r.multi&&/^\d$/.test(v)?remain.filter(z=>z.v===v).length*6:0)
 }
 return moves.reduce((best,m)=>score(m)>score(best)?m:best)
}
