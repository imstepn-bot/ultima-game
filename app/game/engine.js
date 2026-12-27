const modes=['Classica','Caos','Veloce','Squadre','Survival','HARD']
function shuffle(a){for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
export function step(r,b,key,t){
let {p}=r,i=p.findIndex(x=>x.key===key),me=p[i],a=b.a
function check(ok,msg='Mossa non valida'){if(!ok)throw Error(msg)}
function say(msg){r.chat=[...r.chat,msg].slice(-30)}
function timer(){r.end=t+(p[r.turn].bot||p[r.turn].away?1450:r.mode==='Veloce'?5000:10000)}
function start(){
check(p.length>=2,'Servono almeno due giocatori')
let pool=modes.filter(m=>m!=='Squadre'||p.length>=4&&p.length%2===0)
if(!r.round||!r.tournament||r.champion)r.mode=r.choice==='Random'?shuffle(pool)[0]:r.choice
check(pool.includes(r.mode),'Squadre richiede 4, 6 o 8 giocatori')
if(r.champion||!r.tournament)p.forEach(x=>x.score=0)
Object.assign(r,{phase:'play',drawn:null,shout:null,steps:0,cap:14,champion:false,winners:[],round:(r.round||0)+1,turn:0,dir:1,debt:0,alarm:-1,seq:(r.seq||0)+1,deck:[],piles:[[]],last:null})
for(let c=0;c<5;c++)for(let v of '01234567890123456789SSRR22'.split('').map((x,j)=>j>=24?'+2':x))r.deck.push({c,v})
for(let j=0;j<10;j++)r.deck.push({c:5,v:j%2?'★':'+4'})
if(r.mode==='HARD')r.deck.push({c:5,v:'+7'},{c:5,v:'+10'})
shuffle(r.deck)
for(let pile of r.piles)pile.push(...r.deck.splice(r.deck.findIndex(x=>/^\d$/.test(x.v)),1))
p.forEach((x,j)=>Object.assign(x,{hand:r.deck.splice(0,7),out:false,called:false,team:r.mode==='Squadre'?j%(p.length/2):j}))
timer();say('Giro '+r.round+' · '+r.mode)
}
function draw(x,n){
while(n--){
if(!r.deck.length){
let cards=r.piles.flatMap(l=>l.splice(0,l.length-1))
if(!cards.length)break
r.deck=shuffle(cards)}
x.hand.push(r.deck.pop());x.called=false}
if(r.mode==='Survival'&&x.hand.length>=r.cap)x.out=true
}
function finish(x){
r.phase='done';r.winners=p.filter(y=>y.team===x.team).map(y=>{y.score++;return y.name})
r.champion=!r.tournament||x.score>=3
r.end=r.auto||!r.champion?t+6500:0
say('Vittoria · '+r.winners.join(' e '))}
function next(){do{r.turn=(r.turn+r.dir+p.length)%p.length}while(p[r.turn].out)}
if(a==='join'){
if(me){if(!me.away)return false;me.away=false}
else{check(r.phase==='wait'&&p.length<r.max,'Stanza piena o partita iniziata')
let name=String(b.name||'').trim().slice(0,16)
check(name&&!p.some(x=>x.name.toLowerCase()===name.toLowerCase()),'Nome occupato o mancante')
p.push({avatar:b.avatar,key,name,hand:[],score:0})}
return true}
if(a==='sync'&&(!r.end||r.end>t))return false
if(a==='chat'){check(me&&typeof b.msg==='string');say({name:me.name,msg:b.msg.slice(0,140),color:b.chatcolor});return true}
if(a==='leave'){
check(me)
if(r.phase==='wait')p.splice(i,1);else me.away=true
if(key===r.host)r.host=p.find(x=>!x.bot&&!x.away)?.key||key
if(!p.some(x=>!x.bot&&!x.away)&&r.phase==='wait')r.closed=true
return true}
if(a==='bot'){check(key===r.host&&r.phase==='wait'&&p.length<r.max)
let name=['Niko','Luna','Milo','Aria','Leo','Zoe','Max','Iris','Teo'].find(n=>!p.some(x=>x.name===n))
p.push({name,bot:true,hand:[],score:0});return true}
if(a==='start'||a==='sync'&&r.phase==='done'){check(r.phase!=='play'&&(a==='sync'||key===r.host));start();return true}
check(r.phase==='play')
if(a==='call'){check(me?.hand.length===1&&!me.called);me.called=true;if(r.alarm===i)r.alarm=-1;say(me.name+' · ULTIMA!');r.shout=i;r.sound=t;return true}
if(a==='catch'){check(me&&!me.out&&r.alarm>=0&&i!==r.alarm&&t>=r.grace);let x=p[r.alarm];draw(x,2);say(x.name+' · penalità +2');r.alarm=-1;return true}
let x=p[r.turn],moves=[]
x.hand.forEach(({c,v},j)=>r.piles.forEach((l,k)=>{
let top=l.at(-1)
if(!r.debt&&v==='+4'&&x.hand.some(card=>card.c===(top.color??top.c)))return
if(r.debt?(r.mode==='Caos'?v.startsWith('+'):v===top.v):c===5||c===(top.color??top.c)||v===top.v)moves.push({j,k})}))
if(r.drawn!=null)moves=moves.filter(m=>m.j===r.drawn)
let auto=t>=r.end
if(!auto)check(i===r.turn&&b.seq===r.seq,'Turno cambiato')
let move=auto?moves[0]:moves.find(m=>m.j===b.j&&m.k===b.k&&a==='play')
r.alarm=-1;r.seq++
if(r.drawn!=null&&!auto&&a==='pass'){
r.drawn=null;next();timer();return true
}
if(!move){
check((!moves.length||r.debt)&&(auto||a==='draw'),'Hai una carta giocabile')
let n=r.debt||1,before=x.hand.length
draw(x,n);r.debt=0;r.last={from:r.turn,draw:n}
if(['Classica','HARD'].includes(r.mode)&&n===1&&x.hand.length>before){
let card=x.hand[before],top=r.piles[0].at(-1)
if(card.c===5||card.c===(top.color??top.c)||card.v===top.v){
r.drawn=before;timer();return true
}}
next()
}else{
let {j,k}=move,card=x.hand[j],{c,v}=card
const also=auto?[]:(b.also??[])
check(Array.isArray(also)&&also.length<=x.hand.length)
if(also.length){
check(r.multi&&r.drawn==null&&!r.debt&&/^\d$/.test(v)&&new Set([j,...also]).size===1+also.length)
check(also.every(i=>Number.isInteger(i)&&x.hand[i]?.v===v))
}
let played=[card,...also.map(i=>x.hand[i])]
for(let idx of [j,...also].sort((a,b)=>b-a))x.hand.splice(idx,1)
r.drawn=null
if(c===5){card.color=auto?Math.floor(Math.random()*5):b.color;check([0,1,2,3,4].includes(card.color))}
r.last={from:r.turn,k};r.piles[k].push(...played);if(also.length)say(x.name+" · "+played.length+" carte da "+v)
if(!x.hand.length&&v.startsWith('+')&&r.mode!=='Survival'){next();draw(p[r.turn],Number(v)+r.debt);finish(x);return true}
if(!x.hand.length){if(r.mode==='Survival'){draw(x,5);p.filter(y=>y!==x&&!y.out).forEach(y=>draw(y,2));if(p.filter(y=>!y.out).length>1){next();timer();return true}}finish(x);return true}
if(x.hand.length===1){x.called=!!x.bot;if(!x.called){r.alarm=r.turn;r.grace=t+900}else {r.sound=t;r.shout=r.turn}}
if(v==='R')r.dir*=-1
next()
if(v==='S'||v==='R'&&p.filter(y=>!y.out).length===2)next()
if(v.startsWith('+')){r.debt+=Number(v)
if(r.mode!=='Caos'&&!(v==='+2'&&r.two)&&!(v==='+4'&&r.four)){draw(p[r.turn],r.debt);r.debt=0;next()}}
}
if(r.mode==='Survival'&&++r.steps%(p.length*2)===0){r.cap--;let live=p.filter(y=>!y.out).sort((a,b)=>a.hand.length-b.hand.length);for(let y of live.slice(1))if(y.hand.length>=r.cap)y.out=true}
let alive=p.filter(y=>!y.out)
if(alive.length===1)finish(alive[0]);else timer()
return true
}
