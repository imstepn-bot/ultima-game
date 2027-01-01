import test from 'node:test'
import assert from 'node:assert/strict'
import {step} from './app/game/engine.js'
function room(choice='HARD',n=3){
let r={host:'a',max:n,choice,p:[],phase:'wait',chat:[]}
for(let j=0;j<n;j++)step(r,{a:'join',name:'user'+j},'abcdefgh'[j],0)
step(r,{a:'start'},'a',1)
if(r.phase==='teams')step(r,{a:'deal',seq:r.seq},'a',2)
return r}
function play(r,b={}){
step(r,{a:'play',j:0,k:0,seq:r.seq,...b},r.p[r.turn].key,10)}
let c=(v,col=0)=>({v,c:col})
test('HARD: limiti e penalità',()=>{
for(let v of ['+7','+10']){
let r=room(),all=[...r.deck,...r.p.flatMap(x=>x.hand),...r.piles.flat()]
assert.equal(all.filter(x=>x.v===v).length,3)
r.p[1].hand=Array.from({length:7},()=>c('3'));r.p[0].hand=[c(v,5),c('4')];play(r,{color:1});assert.equal(r.turn,2);assert.equal(r.p[1].hand.length,7+Number(v))
}})
test('Più carte e ultimo colore',()=>{
let r=room();r.piles=[[c('5')]];r.p[0].hand=[c('3'),c('3',2),c('5')]
assert.throws(()=>play(structuredClone(r),{also:[1]}));r.multi=true
for(let also of [[0],[1,1],[2],[42]])assert.throws(()=>play(structuredClone(r),{also}))
play(r,{also:[1]});assert.equal(r.piles[0].at(-1).c,2);assert.equal(r.p[0].due,2010)
})
const modes=['Classica','Veloce','Squadre','Sopravvivenza','HARD']
for(let mode of modes)for(let v of ['+2','+4'])test(mode+' contrasto '+v,()=>{
let r=room(mode,4);r.piles=[[c('1')]]
for(let x of r.p)x.hand=[c(v,v==='+2'?0:5),c('9',3)]
let normal=structuredClone(r);play(normal,{color:1});assert.equal(normal.turn,2)
r[v==='+2'?'two':'four']=true
play(r,{color:1});assert.equal(r.turn,1)
let wrong=structuredClone(r);wrong.p[1].hand=[c(v==='+2'?'+4':'+2',5),c('7',2)];assert.throws(()=>play(wrong,{color:1}))
play(r,{color:1});assert.equal(r.debt,2*Number(v));play(r,{a:'draw'});assert.equal(r.p[2].hand.length,2+2*Number(v))
})
test('Partite complete con 2–8 giocatori',()=>{
for(let n=2;n<=8;n++)for(let mode of ['Classica','Veloce','Sopravvivenza','HARD','Random',...(n%2||n<4?[]:['Squadre'])]){
let r=room(mode,n);r.p.forEach(x=>x.bot=true);r.two=r.four=r.multi=true
for(let i=0;i<4000&&r.phase==='play';i++)step(r,{a:'sync'},'a',r.end)
assert.equal(r.phase,'done')
}})
import {splitHand} from './app/hand.js'
test('La mano mantiene ordine e indici su due file bilanciate',()=>{
 for(let n=1;n<=142;n++){
  let cards=Array.from({length:n},(_,i)=>i),rows=splitHand(cards)
  assert.equal(rows.length,n<10?1:2)
  assert.deepEqual(rows.flat(),cards)
  if(rows.length===2)assert.ok(rows[0].length-rows[1].length<=1)
 }
})
test('Pesca rispetta simbolo, colore e jolly',()=>{
 for(let mode of modes)for(let value of ['S','R','+2','★','+4','+7','+10'])for(let top of [c('2',3),c('2',2),c(value,3)]){
 let r=room(mode,4);r.piles=[[top]];r.p[0].hand=[c('6',1)]
 let wild=['★','+4','+7','+10'].includes(value)
 r.deck.push(c(value,wild?5:2))
 play(r,{a:'draw'})
 if(!wild&&top.c!==2&&top.v!==value){assert.equal(r.turn,1);assert.equal(r.drawn,null);continue}
 assert.equal(r.drawn,1)
 assert.throws(()=>play(structuredClone(r),{j:0}))
 assert.throws(()=>play(structuredClone(r),{a:'draw'}))
 let pass=structuredClone(r);play(pass,{a:'pass'});assert.equal(pass.turn,1)
 play(r,{j:1,color:4});assert.equal(r.piles[0].at(-1).v,value)
 }
})
test('Speciali vietate alla chiusura anche in risposta',()=>{
 for(const mode of modes)for(const v of ['S','R','+2','★','+4','+7','+10']){
 const r=room(mode,4);r.piles=[[c('2')]];r.p[0].hand=[c(v,['S','R','+2'].includes(v)?0:5)]
 assert.throws(()=>play(structuredClone(r),{color:1}))
 if(['+2','+4'].includes(v)){r.debt=Number(v);r.piles=[[c(v)]];assert.throws(()=>play(structuredClone(r),{color:1}))}
 play(r,{a:'draw'});assert.ok(r.p[0].hand.length>=2)
 }
})
test('Ordine e punti',()=>{
 for(let n=2;n<=8;n++){
 const r=room('Sopravvivenza',n);r.piles=[[c('2')]]
 r.p.forEach(x=>x.hand=[c('2')])
 for(let i=0;i<n-1;i++){assert.equal(r.phase,'play');assert.equal(r.turn,i);play(r);assert.equal(r.p[i].out,true)}
 assert.equal(r.phase,'done')
 assert.deepEqual(r.standings.map(y=>y.points),[3,...Array(n-2).fill(1),0])
 assert.equal(r.standings.at(-1).name,'user'+(n-1))
 }
})
test('Inversione salta i classificati e rivincita azzera i posti',()=>{
 let r=room('Sopravvivenza');r.piles=[[c('1')]];r.p[0].hand=[c('1')];r.p[1].hand=[c('R'),c('3')]
 play(r);play(r);assert.equal(r.turn,1);play(r,{a:'call'});play(r);assert.equal(r.phase,'done')
 step(r,{a:'start'},'a',90);assert.equal(r.standings.length,0);assert(r.p.every(x=>!x.out&&x.hand.length===7))
})
test('Una penalità non riapre il turno e un numero incompatibile non si può scartare',()=>{
 const r=room();r.piles=[[c('8')]];r.p[0].hand=[c('3',2)]
 r.deck.push(c('9',3));play(r,{a:'draw'});assert.equal(r.turn,1)
 r.p[1].hand=[c('+2'),c('8')];r.two=true;r.p[2].hand=[c('9')];play(r);assert.equal(r.p[2].hand.length,3)
 assert.equal(r.turn,0);assert.equal(r.drawn,null)
})
test('La pescata apre una coppia e ULTIMA dura due secondi',()=>{
 const r=room();r.multi=true;r.piles=[[c('2')]];r.p[0].hand=[c('3',1)];r.deck.push(c('3'))
 play(r,{a:'draw'});assert.equal(r.p[0].due,2010)
 assert.throws(()=>play(structuredClone(r),{j:1,also:[0]}))
 const late=structuredClone(r)
 step(late,{a:'expire'},null,2010);step(late,{a:'expire'},null,2020);assert.equal(late.p[0].hand.length,5)
 step(r,{a:'call'},'a',2009)
 step(r,{a:'play',seq:r.seq,j:1,k:0,also:[0]},'a',2011)
 assert.equal(r.phase,'done');assert.equal(r.piles[0].at(-1).c,1)
})
test('Penalità fuori turno, una sola volta',()=>{
 const r=room();r.piles=[[c('2')]];r.p[0].hand=[c('3'),c('5')];play(r)
 for(let t of [2009,2010,2011]){step(r,{a:'sync'},'b',t);assert.equal(r.p[0].hand.length,t<2010?1:4)}
 assert.equal(r.turn,1)
})
test('Solo stesso numero con colori anche ripetuti, anche per stanze precedenti',()=>{
 const r=room();r.sameColor=r.multi=true;r.piles=[[c('1')]];r.p[0].hand=[c('2'),c('3'),c('9'),c('2',1)]
 assert.throws(()=>play(structuredClone(r),{also:[1,3]}))
 assert.throws(()=>play(structuredClone(r),{also:[2,1]}))
 r.p[0].hand=[c('2'),c('2'),c('2',2),c('2',1)]
 for(const also of [[1],[3,1],[2,1,3]])play(structuredClone(r),{also})
 play(r,{also:[2,3]});assert.deepEqual(r.piles[0].map(x=>x.c),[0,0,2,1])
})
test('Scelta colore e pesca facoltativa con +4',()=>{
 for(let v of ['★','+4']){
 const r=room();r.piles=[[c('2')]];r.p[0].hand=[c(v,5),c('8',1)];r.four=true;r.p[1].hand=[c('+4',5)]
 if(v==='+4')play(structuredClone(r),{a:'draw'})
 assert.throws(()=>play(structuredClone(r),{color:5}))
 for(let color=0;color<5;color++){
 const s=structuredClone(r);play(s,{color});assert.equal(s.piles[0].at(-1).color,color)
 if(v==='+4'){assert.equal(s.p[1].hand.length,5);assert.equal(s.turn,2)}
 }
 }
})
test('Uscita senza sostituzione e passaggio host',()=>{
 const r=room();step(r,{a:'leave'},'a',50)
 assert.deepEqual(r.p.map(x=>x.key),['b','c']);assert.equal(r.host,'b');assert.equal(r.turn,0)
 step(r,{a:'leave'},'b',51);assert.equal(r.phase,'wait')
})
import {wallet,change,view,periods,updateWallet} from './app/game/rewards.js'
import {catalog,dress,equipped} from './app/shop.js'
test('Premi automatici una volta per periodo, ora italiana',()=>{
 const t=Date.parse('2026-03-29T21:59Z'),match={win:true,mode:'HARD',calls:1,multi:1}
 let w=wallet({},t,match)
 assert.equal(w.coins,290)
 w=wallet(w,t,match);assert.equal(w.coins,445)
 w=wallet(w,t,match);assert.equal(w.coins,590)
 assert.deepEqual(periods(t+60000),['2026-03-30','2026-03-30','2026-03'])
 w=wallet(w,t+60000,match);assert.equal(w.coins,640)
 assert.deepEqual(w.periods.map(p=>p.games),[1,1,4])
 assert.equal(wallet(w,Date.parse('2026-04-01')).periods[2].games,0)
})
test('Acquisti controllati, inventari separati e rimozione gratuita',()=>{
 let w=wallet()
 assert.throws(()=>change(w,{a:'buy',item:catalog.find(x=>x.price>w.coins).id,price:0}))
 assert.throws(()=>change(w,{a:'equip',item:catalog[0].id}))
 const item=catalog[0].id
 for(let i=0;i<2;i++)change(w,{a:'buy',item,price:0})
 assert.equal(w.coins,50)
 assert.equal(equipped(dress([0,1,2,3],w.gear),0).id,item)
 assert.equal(equipped(dress([0,1,2,3,1,0,1,0,1,0],w.gear),0),undefined)
 change(w,{a:'remove',item});assert.deepEqual(w.owned,[item]);assert.deepEqual(w.gear,{})
})
test('Risultato duplicato non accredita monete',async()=>{
 const op=updateWallet('a',null,{run:async()=>({meta:{changes:0}})},{win:true})
 await op.run({query:()=>assert.fail()})
})
test('Due 3 verdi attivano ULTIMA e permettono la chiusura',()=>{
 const r=room();r.multi=true;r.piles=[[c('1',3)]]
 r.p[0].hand=[c('1',3),c('7'),c('8')];r.p[1].hand=[c('3',3),c('3',3)]
 play(r);assert.equal(r.p[1].due,2010)
 play(r,{a:'call'});play(r,{also:[1]});assert.equal(r.phase,'done')
})
for(const n of [2,3,4])test(n+' carte identiche in una giocata',()=>{
 const r=room();r.piles=[[c('3',2)]]
 r.p[0].hand=[...Array.from({length:n},()=>c('3',3)),c('5'),c('6')]
 const also=Array.from({length:n-1},(_,i)=>i+1)
 assert.throws(()=>play(structuredClone(r),{also}))
 r.multi=true;play(r,{also});assert.equal(r.p[0].hand.length,2)
 assert.equal(r.piles[0].length,n+1)
})
import {social,inviteAllowed} from './app/game/social.js'
test('Inviti riservati ai partecipanti in attesa con un posto libero',()=>{
 const r={phase:'wait',max:2,p:[{key:'a'}]}
 assert.ok(inviteAllowed(r,'a','b'))
 for(const patch of [{phase:'play'},{closed:true},{max:1},{p:[{key:'b'}]},{max:3,p:[{key:'a'},{key:'b'}]}])assert.ok(!inviteAllowed({...r,...patch},'a','b'))
})
test('Nessuna lettura, invio o invito senza amicizia confermata',async()=>{
 for(const op of ['send','invite','sync']){
 const q=(s,...params)=>{assert.match(s,/friendships where accepted/);assert.deepEqual(params,['a','b','a','b']);return {first:async()=>undefined}}
 assert.match((await social(q,'a',{op,peer:'b',text:'Ciao'})).error,/amici/)
 }
})
test('Una richiesta verso il proprio account viene rifiutata',async()=>{
 const q=()=>({first:async()=>({id:'a'})})
 assert.match((await social(q,'a',{op:'request',username:'Anna'})).error,/te stesso/)
})
test('Sorteggio prima della distribuzione, nomi, torneo e cambio modalità',()=>{
 for(const n of [4,6,8]){
 const r=room('Classica',n);r.phase='done';r.tournament=true;r.auto=true;r.end=600
 const act=(a,b={},key='a')=>step(r,{a,seq:r.seq,...b},key,20)
 assert.throws(()=>act('newGame',{},'b'))
 act('newGame');assert.equal(r.end,0)
 act('setMode',{mode:'Squadre'});act('start')
 assert.equal(r.phase,'teams');assert(r.p.every(x=>!x.hand.length))
 const pair=r.p[0].team
 for(let j=0;j<n/2;j++)assert.equal(r.p.filter(x=>x.team===j).length,2)
 assert.throws(()=>act('renameTeam',{team:(pair+1)%(n/2),label:'Invasori'}))
 act('renameTeam',{team:pair,label:'Leoni'})
 assert.throws(()=>act('deal',{},'b'))
 act('deal');assert.equal(r.teamNames[pair],'Leoni')
 assert(r.p.every(x=>x.hand.length===7))
 r.p[0].hand=[c('2')];r.piles=[[c('2')]];play(r)
 assert.equal(r.winners.length,2)
 act('start');assert.equal(r.phase,'play');assert.equal(r.p.find(x=>x.key==='a').team,pair)
 assert.equal(r.teamNames[pair],'Leoni')
 r.p[0].hand=[c('2')];r.piles=[[c('2')]];play(r)
 act('newGame');act('setMode',{mode:'HARD'});act('start')
 assert.equal(r.mode,'HARD');assert.equal(r.p.length,n);assert.equal(r.teamNames,null);assert.equal(r.round,4)
 }
})
import {styles,limits,hairs} from './app/look.js'
test('Tagli validi e tinte distinte per entrambi i personaggi',()=>{
 for(const g of [0,1]){
 assert.equal(styles[g][6].length,limits[6])
 const colors=[...hairs,...catalog.filter(x=>x.slot===1&&x.g===g).map(x=>x.color)]
 assert.equal(new Set(colors).size,colors.length)
 }
})
import {previewHair} from './app/shop.js'
test('La tinta resta acquistata e indossata cambiando taglio',()=>{
 for(const g of [0,1]){
 const w=wallet({coins:5000}),base=[1,1,1,0,g,0,2,0,0,0]
 const dye=catalog.find(x=>x.g===g&&x.slot===1)
 change(w,{a:'buy',item:dye.id})
 for(const cut of catalog.filter(x=>!x.winter&&x.g===g&&x.slot===3)){
 const old=structuredClone(w)
 const v=previewHair(base,w.gear,cut.id,dye.id,true)
 assert.equal(equipped(v,3).id,cut.id);assert.deepEqual(w,old)
 change(w,{a:'buy',item:cut.id});change(w,{a:'buy',item:dye.id})
 assert.equal(w.coins,old.coins-cut.price)
 assert.equal(equipped(dress(base,w.gear),1).id,dye.id)
 assert.equal(previewHair(base,w.gear,'base-5',dye.id,true)[6],5)
 }
 }
})
test('Le sei penalità HARD non compaiono nelle altre modalità',()=>{
 for(const mode of modes){
 const r=room(mode,4)
 assert.equal([...r.deck,...r.p.flatMap(x=>x.hand),...r.piles.flat()].filter(x=>['+7','+10'].includes(x.v)).length,mode==='HARD'?6:0)
 }
})
import {validName,renameSeat,renameOperation} from './app/account/rename.js'
test('Nome utente con gli stessi limiti della registrazione',()=>{
 for(const x of ['An_na','a-b','Player123'])assert(validName(x))
 for(const x of ['A','',null,'con spazi','a'.repeat(17)])assert(!validName(x))
})
test('Il cambio nome preserva mano, squadra e piazzamento anche con un bot omonimo',()=>{
 const r=room('Squadre',4),x=r.p[0],before=structuredClone(x)
 r.p[1].bot=true;r.p[1].name='Niko';r.standings=[{name:x.name,points:3}]
 r.winners=[x.name];r.chat=[{name:x.name,msg:'ciao'}]
 renameSeat(r,x.key,'Niko')
 assert.deepEqual(x,{...before,name:'Niko'})
 assert.notEqual(r.p[1].name,'Niko')
 assert.equal(r.winners[0],'Niko');assert.equal(r.standings[0].name,'Niko');assert.equal(r.chat[0].name,'Niko')
})
test('Rinomina solo il titolare e rifiuta modifiche concorrenti',async()=>{
 const op=renameOperation({id:'uid',display:'Prima'},'Dopo')
 const client={async query(sql,args){
 if(sql.startsWith('select'))return {rows:[]}
 assert.deepEqual(args,['dopo','Dopo','uid','Prima'])
 return {rowCount:0}
 }}
 await assert.rejects(op.run(client),/stale/)
})
for(const mode of modes)test(mode+' · pesca volontaria con carte giocabili',()=>{
 const r=room(mode,4);r.piles=[[c('5')]]
 r.p[0].hand=[c('8'),c('5',1),c('★',5)]
 r.deck.push(c('7'))
 play(r,{a:'draw'})
 assert.equal(r.drawn,3);assert.equal(r.turn,0)
 for(const action of [{a:'draw'},{j:0}])assert.throws(()=>play(structuredClone(r),action))
 const pass=structuredClone(r);play(pass,{a:'pass'});assert.equal(pass.turn,1)
 play(r,{j:3});assert.equal(r.piles[0].at(-1).v,'7')
 r.p[1].hand=[c('4'),c('7',2)];r.deck.push(c('6',1))
 play(r,{a:'draw'});assert.equal(r.turn,2);assert.equal(r.p[1].hand.length,3)
})
test('Rivincite manuali e automatiche cambiano primo e ordine circolare da 2 a 8',()=>{
 for(let n=2;n<=8;n++){
  const r=room('Classica',n)
  for(let i=0;i<30;i++){
   const prev=r.p.slice()
   r.auto=i%2===0
   r.p[0].hand=[c('2')];r.piles=[[c('2')]];play(r)
   step(r,{a:r.auto?'sync':'start'},r.host,r.auto?r.end:20)
   assert.equal(r.host,'a');assert.equal(r.turn,0)
   assert.notEqual(r.p[0],prev[0])
   assert.deepEqual(new Set(r.p),new Set(prev))
   const shift=prev.indexOf(r.p[0])
   if(n>2)assert(r.p.some((x,j)=>x!==prev[(shift+j)%n]))
  }
 }
})
for(const a of ['+7','+10'])for(const b of ['+7','+10'])test('HARD '+a+' → '+b+', somma e pesca automatica',()=>{
 const r=room();r.p[0].hand=[c(a,5),c('2')];r.p[1].hand=[c(b,5),c('8')];r.p[2].hand=[c('+7',5)]
 play(r,{color:1})
 if(a!==b){
  assert.equal(r.debt,0);assert.equal(r.turn,2);assert.equal(r.p[1].hand.length,2+Number(a));return
 }
 assert.equal(r.debt,Number(a));assert.equal(r.turn,1)
 play(r,{color:2});assert.equal(r.p[2].hand.length,1+Number(a)+Number(b));assert.equal(r.debt,0);assert.equal(r.p[1].counter,1)
})
test('Ritiro Eclissi conserva gli acquisti e pulisce i look',()=>{
 const gear={'0-1':'s1-0-0','1-12':'s1-1-29','1-4':'mob-2'}
 const w=wallet({coins:90,eclipse:{level:30},owned:Object.values(gear),gear,presets:{a:{gear}},flair:[9,10,11],extras:{frame:11},badges:[1,6]})
 assert.deepEqual(w.owned,['mob-2']);assert.deepEqual(w.gear,{'1-4':'mob-2'})
 assert.deepEqual(w.presets.a.gear,w.gear);assert.equal(w.coins,90)
 assert.deepEqual(w.flair,[9,11]);assert.equal(w.extras.frame,0);assert.deepEqual(w.badges,[1])
 assert.throws(()=>change(w,{a:'buy',item:'s1-0-0'}))
 assert(!catalog.some(x=>x.id.startsWith('s1-')))
})
for(const n of [4,6,8])test('Compagni frontali e +4 agli avversari in entrambe le direzioni · '+n,()=>{
 const r=room('Squadre',n);r.tournament=true
 const teams=new Map(r.p.map(x=>[x.key,x.team]))
 for(let j=0;j<20;j++){
  for(let i=0;i<n;i++){
   const player=r.p[i]
   assert.equal(player.team,teams.get(player.key))
   assert.equal(player.team,r.p[(i+n/2)%n].team)
   for(const dir of [-1,1]){
    const s=structuredClone(r),next=(i+dir+n)%n
    s.turn=i;s.dir=dir;s.piles=[[c('1')]];s.p[i].hand=[c('+4',5),c('2',1)]
    play(s,{color:3});assert.notEqual(s.p[next].team,player.team);assert.equal(s.p[next].hand.length,11)
   }
  }
  const old=r.p.slice()
  r.phase='done';r.end=50;step(r,{a:'sync'},'a',50)
  assert.notEqual(old[0],r.p[0])
  const shift=old.indexOf(r.p[0]);assert(r.p.some((x,i)=>x!==old[(shift+i)%n]))
 }
})
import {pairs} from './app/game/pairs.js'
test('Rivincite manuali e automatiche conservano nomi e coppie',()=>{
 for(const auto of [true,false])for(const n of [4,6,8]){
 const r=room('Squadre',n);r.auto=auto;r.tournament=false
 r.teamNames[0]='Leoni'
 const initial=r.p.map(x=>[x.key,x.team]).sort()
 for(let j=0;j<4;j++){
 r.p[0].hand=[c('2')];r.piles=[[c('2')]];play(r)
 assert.equal(pairs(r).length,n/2);assert.equal(pairs(r).filter(x=>x.win).length,1)
 step(r,{a:auto?'sync':'start'},r.host,auto?r.end:50)
 assert.equal(r.phase,'play');assert.equal(r.teamNames[0],'Leoni')
 assert.deepEqual(r.p.map(x=>[x.key,x.team]).sort(),initial)
 }
 r.p[0].bot=true;assert.equal(pairs(r).length,n/2-1)
 }
})
test('Le nuove partite non generano più progressi Eclissi',()=>{
 let w=wallet({})
 for(let i=0;i<100;i++)w=wallet(w,Date.now(),{mode:'HARD',win:true,calls:1,multi:2,counter:1})
 assert.equal(w.eclipse,undefined);assert.equal(w.last.tokens,undefined)
 assert(!w.owned.some(id=>id.startsWith('s1-')));assert.equal(w.career.games,100)
})
import {chatFor} from './app/game/engine.js'
import {daily,purchase,record,grade,goods,allowedTitle} from './app/perks.js'
test('Messaggi privati solo alla coppia e ULTIMA solo nel feed',()=>{
 const r=room('Squadre',6),sender=r.p[0]
 step(r,{a:'chat',msg:'segreto',channel:'team'},sender.key,9)
 for(const x of r.p)assert.equal(chatFor(r,x).length,Number(x.team===sender.team))
 assert.deepEqual(chatFor(r,undefined),[])
 assert.throws(()=>step(r,{a:'chat',msg:'x',channel:'table'},sender.key,10))
 assert(!r.history.join('').includes('segreto'))
 r.phase='wait';r.mode=null;r.choice='Classica'
 assert.deepEqual(chatFor(r,sender),[])
 const s=room('Classica');s.p[0].due=1000;step(s,{a:'call'},'a',50)
 assert(s.history.at(-1).includes('ULTIMA!'));assert.deepEqual(chatFor(s,s.p[1]),[])
})
test('Coppie permanenti e scelta senza sovrapposizioni',()=>{
 const r=room('Classica',6);r.phase='wait';r.mode=null;r.choice='Squadre';r.fixed=true
 step(r,{a:'start',clubs:[{owner:'a',partner:'d',label:'Blu',logo:'🌙'},{owner:'a',partner:'c',label:'Rossi',logo:'🔥'}]},'a',80)
 assert.equal(r.teamNames[0],'🌙 Blu')
 assert.equal(r.p[0].team,r.p[3].team)
 assert.notEqual(r.p[0].team,r.p[2].team)
})
test('Bonus unico, ripartenza dopo una pausa e prezzi decisi dal server',()=>{
 const w=wallet({coins:3000}),day='2026-12-28'
 assert.equal(daily(w,day),15);assert.equal(daily(w,day),0)
 assert.equal(daily(w,'2026-12-29'),20);assert.equal(daily(w,'2027-01-01'),15)
 const item=goods[0],price=item.price,before=w.coins
 assert.throws(()=>purchase(w,{item:item.id,price:0}))
 assert.throws(()=>purchase(w,{item:item.id,price:Math.round(price*.6)}))
 purchase(w,{item:item.id,price});purchase(w,{item:item.id,price})
 assert.equal(w.coins,before-price)
})
test('Gradi e statistiche, niente bot in classificata',()=>{
 const r=room();r.phase='wait';r.ranked=true;r.max=8;assert.throws(()=>step(r,{a:'bot'},'a',100))
 const w=wallet()
 for(let n=0;n<4;n++)record(w,{win:true,ranked:true,actions:{sent:5}})
 assert.equal(grade(w.records.rating),'Argento');assert(allowedTitle(w,2))
 record(w,{win:false,ranked:true});assert.equal(w.records.rating,90);assert.equal(w.records.run,0);assert.equal(w.records.sent,20)
})
for(const n of [4,6,8])test('HARD a coppie · '+n+' giocatori, contrasti e rivincita',()=>{
 const r=room('HARD a coppie',n)
 assert.equal(r.mode,'Squadre')
 const all=[...r.deck,...r.p.flatMap(x=>x.hand),...r.piles.flat()]
 for(const v of ['+7','+10']){
  assert.equal(all.filter(x=>x.v===v).length,3)
  const s=structuredClone(r)
  s.p[0].hand=[c(v,5),c('2')];s.p[1].hand=[c(v,5),c('3')];s.p[2].hand=[c('9'),c(v==='+7'?'+10':'+7',5)]
  play(s,{color:1});assert.equal(s.debt,Number(v));play(s,{color:2})
  assert.equal(s.p[2].hand.length,2+2*Number(v))
 }
 const mate=r.p[n/2]
 step(r,{a:'chat',channel:'team',msg:'ok'},r.p[0].key,5)
 assert.equal(chatFor(r,mate).length,1);assert.equal(chatFor(r,r.p[1]).length,0)
 r.p[0].hand=[c('1')];r.piles=[[c('1')]];play(r);assert(r.winners.includes(mate.name))
 step(r,{a:'start'},r.host,100);assert.equal(r.phase,'play')
 assert.equal(r.p.find(x=>x.key==='a').team,mate.team)
})
test('HARD a coppie rifiuta tavoli incompleti',()=>{
 for(const n of [2,3,5,7])assert.throws(()=>room('HARD a coppie',n))
})

import {globalChat} from './app/game/engine.js'
for(const mode of ['Classica','Squadre','HARD a coppie'])test('Orari, canali e fine partita '+mode,()=>{
 const r=room(mode,4),team=mode!=='Classica',sender=r.p[0]
 if(team)step(r,{a:'chat',msg:'segreto',channel:'team'},sender.key,7)
 step(r,{a:'chat',msg:'ciao',channel:team?'global':'table'},sender.key,8)
 assert.deepEqual(globalChat(r).map(x=>[x.msg,x.sent]),[['ciao',8]])
 if(team)assert.equal(chatFor(r,r.p[1]).length,0)
 sender.hand=[c('1')];r.piles=[[c('1')]];play(r)
 for(const rows of [globalChat(r),...r.p.map(x=>chatFor(r,x))])assert.deepEqual(rows.at(-1),{divider:1,sent:10})
})

import {shirts,fabricNames,edit as changeFabric} from './app/look.js'
test('Tessuti per entrambi i personaggi e compatibilità colori salvati',()=>{
 assert.deepEqual(shirts.slice(0,8),['#f83262','#3078ff','#ffb900','#06c796','#9954ff','#fff4da','#38394b','#fa769a'])
 assert.equal(new Set(shirts).size,40)
 assert.equal(limits[2],shirts.length)
 assert.equal(fabricNames.length,shirts.length)
 for(const i of shirts.keys()){
  assert.match(shirts[i],/^#[a-f0-9]{6}$/)
  const v=[1,0,4,0,0,0,1,1,2,0,1,0,7,0,1,0,1,1,3,0]
  const both=changeFabric(changeFabric(changeFabric(v,2,i),4,1),2,i)
  assert.equal(both[2],i);assert.equal(both[12],i)
  assert.equal(both[8],3);assert.equal(both[18],2)
 }
})

import {closetGroup,trimColor} from './app/look.js'
test('Guardaroba separa gli acquisti dalle ricompense e dagli articoli bloccati',()=>{
 const owned=['jacket','star']
 assert.deepEqual([{base:true},{id:'jacket'},{id:'star',level:4},{id:'hat'},{id:'moon',level:9}].map(x=>closetGroup(x,owned)),['Base','Acquistati','Pass sbloccato','Negozio','Pass da sbloccare'])
})
test('Dettagli leggibili su tutti i tessuti',()=>{
 const luminance=color=>color.slice(1).match(/../g).reduce((sum,p,i)=>{
  const x=parseInt(p,16)/255
  return sum+[.2126,.7152,.0722][i]*(x<=.04045?x/12.92:((x+.055)/1.055)**2.4)
 },.05)
 for(const color of shirts){
  const ratio=luminance(color)/luminance(trimColor(color))
  assert(Math.max(ratio,1/ratio)>=3,color)
 }
})

import {coversHair} from './app/look.js'
test('I cappelli coprono la chioma, gli accessori aperti mantengono il taglio',()=>{
 for(const g of [0,1]){
  assert(coversHair(null,9))
  for(const variant of [2,6,9,12])assert(coversHair({variant,g},0))
  for(const variant of [0,1,3,4,5,8,10,11])assert(!coversHair({variant,g},9))
  assert.equal(coversHair({variant:13,g},0),!g)
  assert.equal(coversHair({level:12,g},0),!g)
 }
})

test('HARD in stanza passa a coppie e torna individuale',()=>{
 for(const max of [2,3,4,5,6,7,8]){
  const r={host:'a',phase:'wait',p:[],chat:[],max,choice:'HARD'}
  step(r,{a:'join',name:'user0'},'a',0)
  step(r,{a:'setMode',mode:'HARD a coppie'},'a',1)
  assert.equal(r.choice,'HARD a coppie')
  assert.equal(r.max,Math.max(4,max+max%2))
  step(r,{a:'setMode',mode:'HARD'},'a',2)
  assert.equal(r.choice,'HARD')
 }
})

test('Titoli e animazioni a pagamento verificano prezzo, saldo e proprietà',()=>{
 const premium=goods.filter(x=>x.slot==='title'||x.slot==='fx'&&x.index>=5)
 assert.equal(premium.length,17)
 for(const x of premium){
  const w=wallet({coins:x.price-1}),request={item:x.id,price:x.price}
  if(x.slot==='title')assert.throws(()=>purchase(w,{slot:'title',index:x.index}))
  assert.throws(()=>purchase(w,request))
  w.coins++
  assert.throws(()=>purchase(w,{...request,price:0}))
  purchase(w,request);purchase(w,request)
  assert.equal(w.coins,0);assert.equal(w.extras[x.slot],x.index)
  assert.deepEqual(w.owned,[x.id])
  if(x.slot==='title')assert(allowedTitle(w,x.index))
 }
})

test('Effetto ritirato non acquistabile, Eclissi conserva indice e prezzo',()=>{
 const w=wallet({coins:2000,owned:['fx9']})
 assert(!goods.some(x=>x.id==='fx9'))
 assert.throws(()=>purchase(w,{item:'fx9',price:1060}))
 const eclipse=goods.find(x=>x.id==='fx10')
 assert.equal(eclipse.name,'Eclissi totale')
 purchase(w,{item:'fx10',price:1180})
 assert.equal(w.extras.fx,10)
 assert.equal(w.coins,820)
})

import {collect,rotation} from './app/career.js'
test('Vendetta restituisce la pesca una sola volta',()=>{
 const r=room('Vendetta',3)
 r.p[0].hand=[c('+2'),c('3'),c('4')];r.piles=[[c('1')]]
 play(r)
 assert.equal(r.debt,2)
 step(r,{a:'revenge',seq:r.seq},r.p[1].key,20)
 assert.equal(r.p[0].hand.length,4);assert.equal(r.debt,0);assert.equal(r.turn,1)
 assert.throws(()=>step(r,{a:'revenge',seq:r.seq},r.p[1].key,22))
})
test('HARD Extreme: scambio e rotazione in entrambi i sensi',()=>{
 for(const v of ['⇆','⟳'])for(const dir of [1,-1]){
  const r=room('HARD Extreme',3)
  const all=[...r.deck,...r.p.flatMap(x=>x.hand),...r.piles.flat()]
  assert.equal(all.filter(x=>x.v===v).length,4)
  r.dir=dir;r.p[0].hand=[c(v,5),c('4'),c('3')]
  const target=dir===1?1:2
  play(r,{color:1})
  assert.equal(r.p[target].hand.length,2)
  assert.equal(r.p[0].hand.length,7)
  assert.equal(r.piles[0].at(-1).color,1)
 }
})
test('Torneo seriale completo, durata e distribuzione personalizzate',()=>{
 for(const n of [2,4,8]){
  const r=room('Classica',n)
  Object.assign(r,{knockout:true,tournament:true,phase:'wait',initial:9,seconds:20})
  const winners=[]
  for(let i=0;i<n-1;i++){
   step(r,{a:'start'},r.host,5)
   assert.equal(r.cup.index,i);assert.equal(r.end,20005)
   assert.equal(r.p.filter(x=>!x.out).length,2)
   assert.deepEqual(r.p.slice(0,2).map(x=>x.name).sort(),[...r.cup.matches[i].names].sort())
   if(i>=n/2)assert(r.p.slice(0,2).every(p=>winners.includes(p.name)))
   assert.equal(r.p[0].hand.length,9)
   winners.push(r.p[0].name)
   r.p[0].hand=[c('1')];r.piles=[[c('1')]];play(r)
   assert.equal(r.report.length,2);assert.equal(r.report[0].played,1)
   assert.equal(r.champion,i===n-2)
  }
 }
})
for(const mode of ['HARD','HARD Extreme'])test(mode+' · il vecchio limite non interrompe la catena',()=>{
 const r=room(mode,3)
 r.cap=10
 for(const x of r.p)x.hand=[c('+7',5),c('2'),c('3')]
 play(r,{color:0});assert.equal(r.debt,7)
 play(r,{color:0});assert.equal(r.debt,14)
 play(r,{color:0});assert.equal(r.debt,0);assert.equal(r.p[0].hand.length,23);assert.equal(r.p[0].metrics.peak,23)
})
test('Profilo, storico, rivalità senza bonus permanenti',()=>{
 const t=Date.parse('2026-12-28')
 let w=wallet({},t)
 for(let i=0;i<23;i++)w=wallet(w,t,{mode:'Classica',opponents:['abc'],win:true,ranked:true,metrics:{played:5,peak:i===5?25:9},mvp:true})
 assert.equal(w.career.peak,25);assert.equal(w.recent.length,20)
 assert.equal(w.months['2026-12'].wins,23);assert.equal(w.duels.uabc.games,23)
 assert.equal(w.career.games,23);assert.equal(w.career.xp,undefined);assert.equal(w.badges,undefined)
})
test('Ruota ogni 24 ore e vetrina con verifica sul server',()=>{
 const day='2026-12-28',w=wallet({coins:2000})
 collect(w,{a:'spin'},day)
 assert.throws(()=>collect(w,{a:'spin'},day))
 const option=rotation(day)[0]
 assert.throws(()=>collect(w,{a:'flair',option,price:0},day))
 assert.throws(()=>collect(w,{a:'flair',option:9,price:0},day))
 collect(w,{a:'spin'},'2026-12-29',w.spin.at+86400000)
})

import {creatures} from './app/shop.js'
test('Compatibilità dei 68 ID storici su account distinti per entrambi i generi',()=>{
 assert.equal(creatures.length,68)
 assert.equal(creatures.filter(x=>x.group===3).length,32)
 assert.equal(new Set(creatures.map(x=>x.id)).size,68)
 assert(!catalog.some(x=>x.id.startsWith('voxel-')))
 for(const x of creatures){
  const w=wallet({coins:100000})
  const before=w.coins
  change(w,{a:'buy',gender:0,item:x.id})
  change(w,{a:'buy',gender:1,item:x.id})
  assert.equal(w.coins,before-x.price)
  for(const g of [0,1]){
   const base=[1,1,1,0,g,0,1,1,0,0]
   assert.equal(equipped(dress(base,w.gear),4).id,x.id)
   change(w,{a:'remove',gender:g,item:x.id})
   assert.equal(equipped(dress(base,w.gear),4),undefined)
  }
 }
})
test('Il rimborso degli articoli ritirati avviene una sola volta e conserva gli altri acquisti',()=>{
 const old='voxel-1-2-2',other=catalog[0].id
 const w=wallet({coins:0,owned:[old,other],gear:{'1-2':old,'0-0':other},presets:{'1-0':{gear:{'1-2':old}}}})
 assert.equal(w.coins,470);assert.equal(wallet(w).coins,470)
 assert.deepEqual(w.owned,[other]);assert.equal(w.gear['0-0'],other)
 assert.deepEqual(w.presets['1-0'].gear,{})
})

import {fits,classics} from './app/shop.js'
test('Skin unica al tavolo con accessori classici e senza pezzi separati',()=>{
 for(const g of [0,1]){
 const base=[1,1,1,0,g,0,0,1,2,1],w=wallet({owned:['mob-19','mob-0'],gear:{[g+'-4']:'mob-19',[g+'-6']:'mob-0'}})
 assert.deepEqual(w.gear,{[g+'-4']:'mob-19'})
 change(w,{a:'equip',part:2,item:'mob-0',gender:g})
 assert.deepEqual(w.gear,{[g+'-4']:'mob-0'})
 assert(!fits(creatures[0],g,6))
 const previous=w.coins
 for(const x of classics){
 change(w,{a:'equip',item:x.id,gender:g,mob:true})
 assert.equal(equipped(dress(base,w.gear),12).id,x.id)
 }
 assert.throws(()=>change(w,{a:'buy',gender:g,item:'mc-armor',mob:true}))
 assert.equal(w.coins,previous)
 change(w,{a:'equip',gender:g,item:'classic-1-4',mob:true})
 const outfit=JSON.parse(JSON.stringify(dress(base,w.gear)))
 const r={host:'a',max:2,choice:'Classica',p:[],phase:'wait',chat:[]}
 step(r,{a:'join',avatar:outfit,name:'Alice'},'a',0)
 step(r,{a:'join',name:'Bob'},'b',1)
 step(r,{a:'start'},'a',2)
 const avatar=r.p.find(p=>p.name==='Alice').avatar
 assert.equal(equipped(avatar,4).name,'Pig')
 assert.equal(equipped(avatar,12).name,'Fiocco')
 change(w,{a:'remove',gender:g,item:'classic-1-4',mob:true})
 assert.deepEqual(w.gear,{[g+'-4']:'mob-0'})
 }
})
test('Spade e picconi rimossi e rimborsati una volta per acquisto',()=>{
 const old=['mc-pick','mc-sword','mc-goldpick','mc-goldsword']
 const gear={'0-10':old[1],'0-8':'mc-helmet','1-10':old[0]}
 const w=wallet({coins:50,owned:[...old,'mc-helmet'],gear,presets:{a:{gear}}})
 assert.equal(w.coins,1230)
 assert.equal(wallet(w).coins,1230)
 assert.deepEqual(w.owned,['mc-helmet'])
 assert.deepEqual(w.gear,{'0-8':'mc-helmet'})
 assert.deepEqual(w.presets.a.gear,w.gear)
 for(const item of old)assert.throws(()=>change(w,{a:'buy',item}))
})

import {winter,knit} from './app/winter.js'
test('Winter Pass · premi invernali vincolati ai livelli e ai rispettivi slot',()=>{
 const t=Date.parse('2027-01-05'),w=wallet({coins:9000},t)
 assert.equal(new Set(winter.map(x=>x.id)).size,62)
 for(const x of [...winter,...knit])assert.throws(()=>change(w,{a:'buy',item:x.id}))
 for(let level=1;level<=30;level++){
 const unlocked=wallet({winter:{tokens:level*100}},t)
 assert.equal(unlocked.owned.length,2*level+(level===30?2:0))
 for(const x of winter.filter(y=>y.level===level)){
 change(unlocked,{a:'equip',item:x.id})
 assert.equal(equipped(dress([0,1,1,0,x.g,0,1,1,1,1],unlocked.gear),x.slot).id,x.id)
 }}
})
test('Missioni distinte, rotazione Roma e premi una tantum',()=>{
 const t=Date.parse('2026-05-31T21:59Z'),match={mode:'HARD',win:true,multi:8,calls:8,metrics:{turns:100,played:200}}
 let w=wallet({},t)
 const first=view(w)
 for(let i=0;i<30;i++)w=wallet(w,t,{...match,mode:'M'+i%4})
 assert.equal(w.winter.tokens,75+285+720)
 assert.equal(w.last.winterTokens,0)
 const next=view(wallet(w,t+60000))
 for(const key of ['winterMissions','challenges'])for(let i=0;i<3;i++){
 assert.notDeepEqual(first[key][i].map(x=>x.k),next[key][i].map(x=>x.k))
 assert(next[key][i].every(x=>x.value===0))
 }
 const end=wallet(w,Date.parse('2027-01-31T23:00Z'),match)
 assert(end.winter.ended);assert.equal(end.winter.tokens,w.winter.tokens)
})
test('Ruota · 20%, doppione e intervallo mobile',()=>{
 const w=wallet({}),t=Date.parse('2027-01-10T22:59Z')
 collect(w,{a:'spin'},'2027-01-10',t,()=>.19999)
 assert(knit.every(x=>w.owned.includes(x.id)))
 assert.throws(()=>collect(w,{a:'spin'},'2027-01-11',t+86399999))
 collect(w,{a:'spin'},'2027-01-11',t+86400000,()=>0)
 assert.equal(w.coins,400)
 collect(w,{a:'spin'},'2027-01-12',t+172800000,()=>.20)
 assert.equal(w.coins,420)
})
test('Premio 23 intero per entrambi, compatibile con i vecchi look',()=>{
 const w=wallet({winter:{tokens:2300},gear:{'0-15':'winter27-0-23'},presets:{a:{gear:{'1-15':'winter27-1-23'}}}})
 assert.deepEqual(w.gear,{})
 assert.deepEqual(w.presets.a.gear,{})
 assert(!catalog.some(x=>x.slot===15||/boots|scarpe|pantaloni/i.test(x.name)))
 for(const g of [0,1]){
 const id='winter27-'+g+'-23'
 assert(w.owned.includes(id))
 change(w,{a:'equip',item:id})
 assert.equal(w.gear[g+'-0'],id)
 }
})
test('Il giro raro consegna maschera e maglione insieme anche a chi aveva il maglione',()=>{
 for(const owned of [[],knit.map(x=>x.id)]){
 const w=wallet({owned})
 collect(w,{a:'spin'},'2026-12-28',100000000,()=>0.01)
 assert.equal(new Set(w.owned).size,4)
 assert.equal(w.owned.length,4)
 for(const g of [0,1])for(const [slot,prefix] of [[0,'grinch-mask-'],[2,'lime-knit-']]){
 change(w,{a:'equip',item:prefix+g})
 assert.equal(w.gear[g+'-'+slot],prefix+g)
 }
 }
})
test('Livello 30 · due corone e chiamata esclusiva anche per i veterani',()=>{
 const t=Date.parse('2027-01-03'),day='2027-01-03'
 const w=wallet({winter:{tokens:2999}},t)
 assert.throws(()=>collect(w,{a:'flair',option:12,price:0},day))
 const v=wallet(wallet({winter:{tokens:3000},owned:['winter27-0-30','winter27-1-30']},t),t)
 assert.deepEqual(v.flair,[12])
 collect(v,{a:'flair',option:12,price:0},day)
 assert.equal(v.extras.call,13)
 for(const g of [0,1])assert(v.owned.includes('summit-crown-'+g))
})
import {racingTeams} from './app/shop.js'
test('Formula 1 · acquisto condiviso, guardaroba e tavolo',()=>{
 assert.equal(racingTeams.length,11)
 for(const x of racingTeams){
 const w=wallet({coins:499})
 assert.throws(()=>change(w,{a:'buy',item:x.id,price:0}))
 w.coins=500
 for(const gender of [0,1]){
 change(w,{a:'buy',item:x.id,gender})
 assert.equal(w.coins,0)
 const avatar=dress([1,1,1,0,gender,0,1,1,0,0],w.gear)
 const r={host:'a',max:2,choice:'Classica',p:[],phase:'wait',chat:[]}
 step(r,{a:'join',avatar,name:'Alice'},'a',0)
 step(r,{a:'join',name:'Bob'},'b',1)
 step(r,{a:'start'},'a',2)
 assert.equal(equipped(r.p.find(p=>p.name==='Alice').avatar,4).id,x.id)
 change(w,{a:'remove',item:x.id,gender})
 assert(!w.gear[gender+'-4'])
 }
 assert.deepEqual(w.owned,[x.id])
 }
})

import {gift} from './app/game/rewards.js'
test('Regali · solo amici, costo a catalogo, niente doppioni o esclusivi',async()=>{
 const rows=[{id:'a',display:'A',wallet:{coins:500}},{id:'b',display:'B',wallet:{}}]
 let accepted=false
 const db={async query(sql,[first,id]){
 if(sql.startsWith('update'))rows.find(x=>x.id===id).wallet=first
 return {rows:sql.includes('friendships')?(accepted?[{}]:[]):rows}
 }}
 const send=item=>gift('a','b',item).run(db)
 assert.ok((await send('gp26-0')).error)
 accepted=true
 assert.ok((await send(catalog.find(x=>x.winter).id)).error)
 assert.ok((await gift('a','a','gp26-0').run(db)).error)
 assert.equal((await send('gp26-0')).account.coins,0)
 assert.deepEqual(rows[1].wallet.owned,['gp26-0'])
 assert.ok((await send('gp26-0')).error)
 assert.ok((await send('gp26-1')).error)
 assert.equal(rows[1].wallet.gifts.length,1)
})
test('Tornei, rivalità e cornice trimestrale indipendente dal podio mensile',()=>{
 let w={}
 for(let i=0;i<12;i++)w=wallet(w,Date.now(),{win:i===0,privateCup:true,mode:'HARD',opponents:['b'],metrics:{},actions:{}})
 assert.equal(w.cups,1)
 assert.equal(w.duels.ub.history.length,10)
 assert.equal(w.duels.ub.games,12)
 collect(w,{a:'podium',monthly:false,season:true})
 assert.deepEqual(w.flair,[13])
})
test('Dorsi ritirati senza perdere animazioni, titoli o monete',()=>{
 const w=wallet({coins:520,owned:['deck1','fx1'],extras:{deck:1,fx:1,title:1}})
 assert.equal(w.extras.deck,undefined)
 assert.equal(w.extras.fx,1)
 assert.equal(w.extras.title,1)
 assert.ok(!goods.some(x=>x.slot==='deck'))
 assert.throws(()=>purchase(w,{item:'deck1',price:100}))
 purchase(w,{item:'fx1',price:100})
 assert.equal(w.coins,520)
})

import {beginPractice} from './app/game/engine.js'
for(const choice of ['Classica','HARD','Veloce','Sopravvivenza','Squadre','HARD a coppie','Vendetta','HARD Extreme','Random']){
 test('Allenamento privato · '+choice,()=>{
 const r={choice,host:'a',phase:'wait',chat:[],max:4,p:[],ranked:true,tournament:true,open:true,fixed:true,knockout:true}
 beginPractice(r,{name:'Luna'},'a',1)
 assert.equal(r.practice,true)
 assert.equal(r.ranked||r.tournament||r.open||r.knockout||r.fixed,false)
 assert.equal(r.p.filter(x=>x.bot).length,3)
 assert.equal(new Set(r.p.map(x=>x.name)).size,4)
 if(r.phase==='teams')step(r,{a:'deal',seq:r.seq},'a',2)
 assert.equal(r.phase,'play')
 assert.ok(r.p.every(x=>x.hand.length===7))
 step(r,{a:'sync'},'a',r.end+1)
 step(r,{a:'leave'},'a',r.end+2)
 assert.ok(r.closed)
 })
}
test('Winter Pass · ultima frazione del 31 gennaio a Roma e stop a mezzanotte',()=>{
 const t=Date.parse('2027-01-31T23:59:59.999+01:00')
 const result={mode:'HARD',win:true,metrics:{turns:100,played:200},multi:8,calls:8}
 const active=wallet({winter:{tokens:100}},t,result)
 assert.equal(active.winter.ended,false)
 assert.ok(active.last.winterTokens>0)
 const closed=wallet(active,t+1,result)
 assert.equal(closed.winter.ended,true)
 assert.equal(closed.last.winterTokens,0)
 assert.equal(closed.winter.tokens,active.winter.tokens)
 assert.deepEqual(closed.owned,active.owned)
 assert.equal(closed.periods[0].id,'2027-02-01')
 assert.equal(closed.career.games,2)
})

import {sortedHand} from './app/hand.js'
import {botDecision} from './app/game/engine.js'
test('Ordine visivo preserva indici, doppioni e carta pescata',()=>{
 const hand=[c('9',1),c('4',3),c('2',2),c('2',2),c('+10',5),c('S',1),c('0',1),c('+4',5),c('2',1),c('2',2)]
 const list=sortedHand(hand)
 assert.deepEqual(list.map(x=>x.index),[6,8,0,5,2,3,9,1,7,4])
 for(const x of list)assert.deepEqual({c:x.c,v:x.v},hand[x.index])
 assert.equal(list[6].index,hand.length-1)
})
test('Bot difficile sceglie una penalità contro chi ha una carta e conserva il numero finale',()=>{
 const r=room('HARD',2)
 r.difficulty='hard';r.p[1].hand=[c('8')]
 r.p[0].hand=[c('4'),c('+10',5)]
 assert.equal(botDecision(r,[{j:0},{j:1}]).j,1)
 r.difficulty='normal'
 assert.equal(botDecision(r,[{j:0},{j:1}]).j,0)
})
test('Bot difficile combina carte uguali e segnala le penalità pesanti',()=>{
 const r=room('HARD',2);r.difficulty='hard';r.multi=true;r.p[0].bot=true
 r.p[0].hand=[c('4'),c('4',1),c('2'),c('1')];r.piles=[[c('4')]]
 step(r,{a:'sync'},'a',r.end+1)
 assert.equal(r.p[0].hand.length,2)
 r.p[1].hand=[c('+10',5),c('2')]
 play(r,{color:1})
 assert.equal(r.impact.count,10)
 assert.equal(r.impact.name,r.p[0].name)
})
test('Dettagli gratuiti indipendenti per i due avatar',()=>{
 for(const g of [0,1]){
 const gear=Object.fromEntries(Array.from({length:6},(_,i)=>[g+'-'+(17+i),'detail-'+(17+i)+'-0']))
 const a=dress([0,1,2,0,g,0,1,1,1,0],gear)
 for(let i=17;i<=22;i++){
  const item=equipped(a,i)
  assert.equal(item.slot,i);assert.equal(item.price,0)
  assert(!fits(item,g,12))
 }
 }
})

test('Trucco e gioielli · sei slot gratuiti indipendenti solo per ragazza',()=>{
 const items=catalog.filter(x=>x.feminine)
 assert.equal(items.length,30)
 for(let slot=23;slot<=28;slot++){
  const group=items.filter(x=>x.slot===slot)
  assert.equal(group.length,5)
  for(const x of group){
   assert.ok(x.classic&&x.price===0&&fits(x,1,slot))
   assert.ok(!fits(x,0,slot)&&!fits(x,1,12))
  }
 }
 const gear=Object.fromEntries(items.map(x=>['1-'+x.slot,x.id]))
 const saved=wallet({gear,presets:{'1-0':{gear}}})
 const look=dress([0,1,1,0,1,0,0,0,0,0],saved.presets['1-0'].gear)
 for(let i=23;i<=28;i++)assert.equal(equipped(look,i).id,gear['1-'+i])
})

import {purchasedDyes} from './app/shop.js'
test('Guardaroba · le tinte acquistate sono disponibili per il personaggio corretto',()=>{
 for(const g of [0,1]){
  const w=wallet({coins:50000})
  const all=catalog.filter(x=>x.g===g&&x.slot===1&&!x.winter)
  for(const x of all)change(w,{a:'buy',item:x.id})
  const restored=wallet(JSON.parse(JSON.stringify(w)))
  assert.deepEqual(purchasedDyes(restored.owned,g),all)
  assert.deepEqual(purchasedDyes(restored.owned,1-g),[])
  assert.deepEqual(purchasedDyes([...restored.owned,...winter.map(x=>x.id)],g),all)
 }
})

import {needsRefresh} from './app/game/rewards.js'
test('Missioni · reset separati in Italia, anche a cambio anno e ora legale',()=>{
 for(const [stamp,changed] of [
 ['2026-12-29T23:00Z',[0]],['2026-12-31T23:00Z',[0,2]],['2027-01-03T23:00Z',[0,1]],
 ['2026-05-31T22:00Z',[0,1,2]],['2026-03-29T22:00Z',[0,1]],['2026-10-25T23:00Z',[0,1]]
 ]){
  const t=Date.parse(stamp)
  const before=wallet({},t-1,{mode:'Classica',win:true,metrics:{played:1,turns:1}})
  for(const list of [before.periods,before.winter.periods])for(const x of list)x.gamesPaid=true
  const after=wallet(before,t)
  for(const list of [after.periods,after.winter.periods])for(const [i,p] of list.entries()){
   assert.equal(p.games,changed.includes(i)?0:1)
   assert.equal(!!p.gamesPaid,!changed.includes(i))
   assert.equal(p.modes.length,changed.includes(i)?0:1)
  }
  assert.equal(after.coins,before.coins)
  assert.equal(after.winter.tokens,before.winter.tokens)
  after.login={day:after.periods[0].id}
  assert.equal(needsRefresh(after,t),false)
  after.winter.periods[2].id='2025-01'
  assert.equal(needsRefresh(after,t),true)
 }
})
test('Missioni · tutte e 18 ottenibili una volta per periodo dopo il reset',()=>{
 const t=Date.parse('2026-12-28T20:00Z')
 let w=wallet({coins:111,winter:{tokens:75}},t)
 const snapshot=view(w)
 for(const list of [snapshot.challenges,snapshot.winterMissions]){
  assert.equal(list.flat().length,9);assert.ok(list.flat().every(m=>m.value===0))
 }
 const play=i=>({win:true,mode:['Classica','Veloce','Squadre','HARD'][i%4],calls:2,multi:3,metrics:{turns:10,played:12}})
 for(let i=0;i<30;i++)w=wallet(w,t,play(i))
 for(const list of [w.periods,w.winter.periods])for(const p of list)assert.equal(Object.keys(p).filter(k=>k.endsWith('Paid')).length,3)
 const next=wallet(w,t,play(0))
 assert.equal(next.last.winterTokens,0)
 assert.equal(next.last.bonus,0)
 assert.equal(next.winter.tokens,75+1080)
})

test('Bis · le 18 missioni già pagate ripartono una sola volta e le originali restano salvate',()=>{
 const t=Date.parse('2026-12-29T11:00Z')
 const play=i=>({win:true,mode:['Classica','Veloce','Squadre','HARD'][i%4],calls:3,multi:3,metrics:{turns:10,played:12}})
 let w=wallet({},t)
 for(let i=0;i<30;i++)w=wallet(w,t,play(i))
 for(const p of [...w.periods,...w.winter.periods])delete p.replay
 const original=structuredClone(w)
 w=wallet(w,t)
 assert.equal(w.coins,original.coins)
 assert.equal(w.winter.tokens,original.winter.tokens)
 for(const list of [view(w).challenges,view(w).winterMissions])assert.ok(list.flat().every(m=>!m.title.includes('Bis')&&m.value===0))
 for(let i=0;i<30;i++)w=wallet(w,t,play(i))
 assert.equal(w.winter.tokens,original.winter.tokens+1080)
 for(const p of [...w.periods,...w.winter.periods]){
  for(const key of p.replay.keys)assert.ok(p[key+'Paid']&&p.replay[key+'Paid'])
 }
 const next=wallet(w,t,play(0))
 assert.equal(next.last.bonus,0)
 assert.equal(next.last.winterTokens,0)
 const tomorrow=view(wallet(w,t+86400000))
 for(const list of [tomorrow.challenges,tomorrow.winterMissions]){
  assert.ok(list[0].every(m=>m.value===0&&!m.title.includes('Bis')))
  assert.ok(list[1].every(m=>m.value===m.target))
 }
})
test('Il bis non tocca gli obiettivi in corso',()=>{
 const t=Date.parse('2026-12-29T11:00Z')
 const w=wallet({},t,{mode:'Classica',metrics:{played:1,turns:1}})
 for(const p of [...w.periods,...w.winter.periods])delete p.replay
 const old=view(w),updated=view(wallet(w,t))
 assert.deepEqual(updated.challenges,old.challenges)
 assert.deepEqual(updated.winterMissions,old.winterMissions)
})
test('Ruota · un giro sbloccato, poi 24 ore e 20% esatto su 1000 estrazioni uniformi',()=>{
 let won=0
 const t=Date.parse('2026-12-29T11:00Z'),day='2026-12-29'
 for(let i=0;i<1000;i++){
  const w={owned:[],coins:0,spin:{day,at:t-1,free:true}}
  collect(w,{a:'spin'},day,t,()=>(i+.5)/1000)
  if(w.owned.includes('grinch-mask-0'))won++
  if(i===0)assert.throws(()=>collect(w,{a:'spin'},day,t+86399999))
 }
 assert.equal(won,200)
})

test('Espulsione in sala, riservata all’host e persistente nella stanza',()=>{
 const r={host:'a',max:4,p:[],phase:'wait'}
 for(const name of 'abc')step(r,{a:'join',name},name,0)
 const kick={a:'kick',target:'b',phase:'wait'}
 for(const k of ['c','b','guest'])assert.throws(()=>step(r,kick,k,1))
 assert.throws(()=>step(r,{...kick,target:'a'},'a',1))
 step(r,kick,'a',1)
 assert.deepEqual(r.p.map(x=>x.name),['a','c'])
 assert.equal(r.host,'a')
 assert.throws(()=>step(JSON.parse(JSON.stringify(r)),{a:'join',name:'alt'},'b',2),/espulso/)
 step(r,{a:'join',name:'d'},'d',2)
})
test('Espulsione al turno del giocatore e protezione classificata',()=>{
 const r=room()
 r.turn=1
 const kick={a:'kick',target:r.p[1].name,phase:'play'}
 r.ranked=true
 assert.throws(()=>step(r,kick,'a',3))
 r.ranked=false
 const next=r.p[1+r.dir]
 step(r,kick,'a',3)
 assert.equal(r.p[r.turn],next)
 assert.equal(r.host,'a')
 assert.equal(r.phase,'play')
 step(r,{...kick,target:r.p[1].name},'a',4)
 assert.equal(r.phase,'wait')
})

import {visibleMobs} from './app/shop.js'
test('Catalogo unico con priorità alle varianti acquistate e indossate',()=>{
 assert.equal(visibleMobs().length,55)
 for(const x of creatures){
  const first=creatures.find(y=>y.name===x.name)
  assert(visibleMobs([x.id]).includes(x))
  if(first===x)continue
  const owned=[x.id,first.id]
  assert(visibleMobs(owned).includes(x))
  assert(visibleMobs(owned,first.id).includes(first))
  const w={owned:[x.id],coins:5000,gear:{}}
  assert.throws(()=>change(w,{a:'buy',item:first.id}),/già/)
  assert.equal(w.coins,5000)
 }
})
test('Il cronometro parte alla distribuzione e resta invariato al cambio turno',()=>{
 const r=room()
 assert.equal(r.startedAt,1)
 step(r,{a:'sync'},'a',r.end+1)
 assert.equal(r.startedAt,1)
})

import {powers,allowed} from './app/hand.js'
function pandemonio(v,n=3){
 const r=room('Pandemonio',n)
 r.p.forEach(x=>{x.hand=[c('1'),c('2'),c('3'),c('4')];x.due=0})
 r.p[0].hand[0]=c(v,5)
 return r
}
test('Pandemonio · tre copie per potere e nessuna chiusura speciale',()=>{
 const r=room('Pandemonio')
 for(const v of [...Object.keys(powers),'+7','+10']){
  assert.equal([...r.deck,...r.p.flatMap(x=>x.hand)].filter(x=>x.v===v).length,3)
  assert(!allowed(r,c(v,5),c('1'),[c(v,5)]))
 }
})
test('Furto trasferisce due carte e riattiva Ultima alla vittima',()=>{
 const r=pandemonio('Furto',2)
 r.p[1].hand.pop()
 play(r,{color:0})
 assert.deepEqual(r.p.map(x=>x.hand.length),[5,1])
 assert.equal(r.p[1].due,2010)
})
test('Terremoto segue entrambi i sensi del giro',()=>{
 for(const dir of [-1,1]){
  const r=pandemonio('Terremoto'),hands=r.p.map(x=>x.hand)
  r.dir=dir;play(r,{color:0})
  r.p.forEach((y,i)=>assert.equal(y.hand,hands[(i-dir+3)%3]))
 }
})
test('Mani Scoperte · solo avversari e scadenza dopo un giro',()=>{
 const r=pandemonio('Mani Scoperte')
 assert.throws(()=>play(structuredClone(r),{color:0,target:r.p[0].name}))
 play(r,{color:0,target:r.p[2].name})
 assert.deepEqual(r.p.map(x=>x.exposed),[0,0,3])
 play(r);play(r);play(r)
 assert.equal(r.p[2].exposed,0)
})
test('Gelo blocca anche le carte pescate e dura un giro',()=>{
 const r=pandemonio('Gelo')
 play(r,{color:0})
 r.p[1].hand[0]=c('S')
 assert.throws(()=>play(structuredClone(r)))
 r.deck.push(c('Bomba',5))
 step(r,{a:'draw',seq:r.seq},r.p[1].key,20)
 assert.equal(r.drawn,null)
 play(r);play(r)
 assert.equal(r.frozen,0)
 play(r)
})
test('Bomba pesca cinque carte su un solo giocatore, anche su chi lancia',()=>{
 const random=Math.random
 try{
  for(const sample of [0,.99]){
   const r=pandemonio('Bomba',2)
   Math.random=()=>sample
   play(r,{color:0})
   Math.random=random
   assert.deepEqual(r.p.map(x=>x.hand.length),sample?[3,9]:[8,4])
  }
 }finally{Math.random=random}
})
test('Il Jolly annulla anche due +10 consecutivi',()=>{
 const r=pandemonio('+10')
 r.p[1].hand[0]=c('+10',5)
 r.p[2].hand[0]=c('Jolly',5)
 play(r,{color:2});play(r,{color:3})
 assert.equal(r.debt,20)
 play(r)
 assert.equal(r.debt,0)
 assert.equal(r.p[2].hand.length,3)
 assert.equal(r.piles[0].at(-1).color,3)
})
test('Jolly annulla tutti i valori anche senza accumulo e conserva il colore',()=>{
 for(const v of ['+2','+4','+7','+10']){
  const r=pandemonio(v)
  r.two=r.four=false
  r.p[0].hand=[c(v,v==='+2'?0:5),c('8',3),c('5',3)]
  r.piles=[[c('1')]]
  r.p[1].hand[0]=c('Jolly',5)
  play(r,{color:0})
  assert.equal(r.debt,Number(v))
  play(r)
  assert.equal(r.debt,0)
  assert.equal(r.p[1].hand.length,3)
  assert.equal(r.piles[0].at(-1).color,0)
  assert.equal(r.turn,2)
 }
})

import {nextMidnight,remainingWinter,remainingSpin,winterDeadline} from './app/countdown.js'
test('Countdown ruota e Winter Pass con scadenza italiana',()=>{
 assert.equal(remainingSpin(86400),'24:00:00')
 assert.equal(remainingSpin(3661),'01:01:01')
 assert.equal(winterDeadline,Date.parse('2027-01-31T23:00Z'))
 assert.equal(remainingWinter(winterDeadline-86460000),'1g 00h 01m')
 assert.equal(remainingWinter(winterDeadline+1000),'0g 00h 00m')
})
test('Ogni rinnovo cambia tutte le sfide della categoria, anche in ora legale',()=>{
 for(let t=Date.parse('2026-01-01T12:00Z');t<Date.parse('2027-01-31T12:00Z');t+=86400000){
  const at=nextMidnight(periods(t)[0])
  const before=wallet({},at-1),after=wallet(before,at)
  for(const key of ['challenges','winterMissions']){
   const a=view(before)[key],b=view(after)[key]
   for(let i=0;i<3;i++){
    if(before.periods[i].id===after.periods[i].id)assert.deepEqual(a[i],b[i])
    else assert(b[i].every(m=>m.value===0&&!a[i].some(old=>old.k===m.k)))
   }
  }
  assert.notEqual(periods(at-1)[0],periods(at)[0])
 }
})

import {hunters} from './app/shop.js'
test('Hunter × Hunter · 16 pezzi separati, riutilizzabili e combinabili',()=>{
 assert.equal(new Set(hunters.map(x=>x.id)).size,16)
 const w=wallet({coins:8000})
 for(const x of hunters){
  assert.throws(()=>change(w,{a:'equip',item:x.id,gender:0}))
  const before=w.coins
  change(w,{a:'buy',item:x.id,gender:0})
  change(w,{a:'equip',item:x.id,gender:1})
  assert.equal(w.coins,before-x.price)
  for(const g of [0,1])assert.equal(equipped(dress([1,0,1,0,g,0,0,0,0,0],w.gear),x.slot),x)
 }
 for(const i of [0,5,10,15])change(w,{a:'equip',item:hunters[i].id,gender:1})
 change(w,{a:'remove',item:hunters[0].id,gender:1})
 assert(!w.gear['1-29'])
 for(const i of [5,10,15])assert.equal(w.gear['1-'+hunters[i].slot],hunters[i].id)
})

test('Hunter × Hunter · gli accessori acquistati diventano effetti senza addebiti',()=>{
 for(let hero=0;hero<4;hero++){
  const id='hunter-'+hero+'-3'
  const w=wallet({coins:300,owned:[id],gear:{'0-32':id}})
  const effect=equipped(dress([1,0,1,0,0,0,0,0,0,1],w.gear),32)
  assert.equal(effect.id,id)
  assert.equal(effect.price,100)
  assert.equal(effect.hero,hero)
  change(w,{a:'equip',item:id,gender:1})
  assert.equal(w.gear['1-32'],id)
  assert.equal(w.coins,300)
 }
})

import {kitties} from './app/shop.js'
test('Hello Kitty · 3 completi modulari, acquisti condivisi fra avatar',()=>{
 assert.equal(new Set(kitties.map(x=>x.id)).size,12)
 const w=wallet({coins:1650})
 for(const x of kitties){
  assert.throws(()=>change(w,{a:'equip',item:x.id,gender:0}))
  change(w,{a:'buy',item:x.id,gender:0})
  change(w,{a:'equip',item:x.id,gender:1})
  for(const g of [0,1])assert.equal(equipped(dress([1,0,1,0,g,0,0,0,0,0],w.gear),x.slot),x)
 }
 assert.equal(w.coins,0)
})
import {heroes} from './app/shop.js'
test('He-Man · 3 completi modulari, acquisti condivisi fra avatar',()=>{
 assert.equal(new Set(heroes.map(x=>x.id)).size,12)
 const w=wallet({coins:1650})
 for(const x of heroes){
  assert.throws(()=>change(w,{a:'equip',item:x.id,gender:0}))
  change(w,{a:'buy',item:x.id,gender:0})
  change(w,{a:'equip',item:x.id,gender:1})
  for(const g of [0,1])assert.equal(equipped(dress([1,0,1,0,g,0,0,0,0,0],w.gear),x.slot),x)
 }
 assert.equal(w.coins,0)
})

test('3 vs 3 · ordine alternato, vittoria, chat e rivincita anche in HARD',()=>{
 for(const choice of ['Squadre','HARD a coppie'])for(const manual of [true,false]){
  const r={host:'a',max:6,choice,p:[],phase:'wait',chat:[]}
  const act=(a,b={},key='a')=>step(r,{a,seq:r.seq,...b},key,50)
  act('join',{name:'Anna'})
  act('teamSetup',{trios:true,manual})
  for(const key of 'bcde')act('join',{name:key},key)
  assert.throws(()=>act('start'))
  act('join',{name:'f'},'f')
  act('start')
  assert.equal(r.teamNames.length,2)
  if(manual){
   assert.throws(()=>act('deal'))
   assert.throws(()=>act('renameTeam',{team:0,label:'No'}))
   assert.throws(()=>act('confirmTeams'))
   assert.throws(()=>act('pickTeam',{target:'c',team:1},'b'))
   act('pickTeam',{target:'b',team:0},'b')
   act('pickTeam',{target:'Anna',team:0})
   act('pickTeam',{target:'c',team:0})
   assert.throws(()=>act('pickTeam',{target:'f',team:0}))
   act('fillTeams')
   assert.throws(()=>act('confirmTeams',{},'b'))
   act('confirmTeams')
   assert.throws(()=>act('pickTeam',{target:'b',team:null}))
  }
  const team=r.p[0].team
  act('renameTeam',{team,label:'Stelle'})
  act('deal')
  assert(r.p.every(x=>x.hand.length===7))
  const cards=[...r.deck,...r.p.flatMap(x=>x.hand),...r.piles.flat()]
  assert.equal(cards.filter(x=>x.v==='+10').length,choice==='Squadre'?0:3)
  act('chat',{channel:'team',msg:'ok'})
  assert.equal(r.p.filter(x=>chatFor(r,x).some(m=>m.msg==='ok')).length,3)
  const initial=r.p.map(x=>[x.key,x.team]).sort()
  for(let j=0;j<4;j++){
   assert(r.p.every((x,k)=>x.team!==r.p[(k+1)%6].team))
   assert.equal(r.teamNames[team],'Stelle')
   assert.deepEqual(initial,r.p.map(x=>[x.key,x.team]).sort())
   r.p[0].hand=[c('2')];r.piles=[[c('2')]];play(r)
   assert.equal(r.winners.length,3);assert.deepEqual(pairs(r),[])
   act('start');assert.equal(r.phase,'play')
  }
 }
})
test('Coppie manuali · formazioni a scelta prima dei nomi',()=>{
 for(const n of [4,6,8]){
  const r=room('Classica',n)
  r.phase='done'
  const act=(a,b={})=>step(r,{a,seq:r.seq,...b},'a',30)
  act('newGame');act('setMode',{mode:'Squadre'})
  act('teamSetup',{manual:true});act('start')
  act('pickTeam',{target:r.p[0].name,team:0})
  act('pickTeam',{target:r.p[1].name,team:0})
  act('fillTeams');act('confirmTeams');act('deal')
  assert(r.p.every((x,j)=>x.team===r.p[(j+n/2)%n].team))
 }
})

for(const choice of ['Classica','Veloce','Sopravvivenza','HARD','Random','Vendetta','HARD Extreme','Pandemonio']){
 test(choice+' · formato indipendente 2 vs 2 e 3 vs 3',()=>{
  for(const format of [2,3])for(const manual of [true,false]){
   const r={host:'a',choice:'Classica',max:8,p:[],phase:'wait',chat:[]}
   const act=(a,b={},key='a')=>step(r,{a,seq:r.seq,...b},key,5)
   act('join',{name:'a'})
   act('teamSetup',{format,manual})
   act('setMode',{mode:choice})
   assert.equal(r.max,format*2)
   assert.throws(()=>act('start'))
   for(const key of 'bcdef'.slice(0,r.max-1))act('join',{name:key},key)
   act('start')
   assert.equal(r.phase,'teams')
   assert.equal(r.picking,manual)
   if(manual){
    act('pickTeam',{target:'a',team:1})
    act('fillTeams');act('confirmTeams')
   }
   const first=r.p[0].team
   act('renameTeam',{team:first,label:'Blu'})
   act('deal')
   assert.equal(r.phase,'play')
   assert.notEqual(r.mode,'Squadre')
   if(choice!=='Random')assert.equal(r.mode,choice)
   assert.equal(r.end-r.started,r.mode==='Veloce'?5000:15000)
   assert(r.p.every((x,j)=>x.team!==r.p[(j+1)%r.max].team))
   const deck=[...r.deck,...r.p.flatMap(x=>x.hand),...r.piles.flat()]
   assert.equal(deck.some(x=>x.v==='+10'),['HARD','HARD Extreme','Pandemonio'].includes(r.mode))
   assert.equal(deck.some(x=>x.v==='Terremoto'),r.mode==='Pandemonio')
   act('chat',{channel:'team',msg:'ok'})
   assert.equal(r.p.filter(x=>chatFor(r,x).length).length,format)
   const turns=r.mode==='Sopravvivenza'?r.max-1:1
   for(let j=0;j<turns;j++){
    r.p[r.turn].hand=[c('2')];r.piles=[[c('2')]];play(r)
   }
   assert.equal(r.phase,'done')
   assert.equal(r.winners.length,format)
   assert(r.p.every(x=>r.winners.includes(x.name)===(x.team===first)))
   act('start');assert.equal(r.phase,'play');assert.equal(r.teamNames[first],'Blu')
  }
 })
}

test('Tre e quattro coppie · tutte le modalità, posti, chat e rivincita',()=>{
 for(const choice of ['Classica','Veloce','Sopravvivenza','HARD','Random','Vendetta','HARD Extreme','Pandemonio'])
 for(const seats of [6,8])for(const manual of [true,false]){
  const r={host:'a',choice,max:4,p:[],phase:'wait',chat:[]}
  const act=(a,b={},key='a')=>step(r,{a,seq:r.seq,...b},key,5)
  act('join',{name:'a'})
  act('teamSetup',{format:2,manual,seats})
  assert.equal(r.max,seats)
  for(const key of 'bcdefgh'.slice(0,seats-1))act('join',{name:key},key)
  assert.throws(()=>act('teamSetup',{format:2,seats:4}))
  act('start')
  if(manual){act('pickTeam',{target:'a',team:1});act('fillTeams');act('confirmTeams')}
  assert.equal(r.teamNames.length,seats/2)
  const team=r.p[0].team
  act('renameTeam',{team,label:'Stelle'})
  act('deal')
  act('chat',{channel:'team',msg:'ok'})
  assert.equal(r.p.filter(x=>chatFor(r,x).length).length,2)
  assert(r.p.every((x,j)=>r.p[(j+seats/2)%seats].team===x.team))
  const winner=r.mode==='Sopravvivenza'?r.p[1].team:team
  if(r.mode==='Sopravvivenza')r.turn=1
  do{r.p[r.turn].hand=[c('2')];r.piles=[[c('2')]];play(r)}while(r.phase==='play')
  assert.deepEqual(r.winners.sort(),r.p.filter(x=>x.team===winner).map(x=>x.name).sort())
  assert.equal(pairs(r).length,seats/2)
  act('start');assert.equal(r.phase,'play');assert.equal(r.teamNames[team],'Stelle')
  assert(r.p.every((x,j)=>r.p[(j+seats/2)%seats].team===x.team))
 }
})

test('Fine mano · chat globale e privata fino alla rivincita',()=>{
 for(const mode of ['Classica','Squadre']){
  const r=room(mode,4)
  r.p[0].hand=[c('2')];r.piles=[[c('2')]];play(r)
  assert.equal(r.phase,'done')
  const author=r.p[0]
  step(r,{a:'chat',channel:mode==='Squadre'?'global':'table',msg:'Bella partita'},author.key,100)
  assert.equal(r.chat.at(-1).msg,'Bella partita')
  if(mode==='Squadre'){
   step(r,{a:'chat',channel:'team',msg:'Bravi'},author.key,101)
   for(const x of r.p)assert.equal(chatFor(r,x).at(-1)?.msg==='Bravi',x.team===author.team)
  }
  assert.equal(r.phase,'done')
 }
})

import {followChat} from './app/chatViewport.js'
test('Chat mobile · tastiera, rotazione, zoom e chiusura',()=>{
 const win=new EventTarget(),view=new EventTarget(),vars=new Map()
 const panel={parentElement:{style:{setProperty:(k,v)=>vars.set(k,v),removeProperty:k=>vars.delete(k)}}}
 Object.assign(win,{matchMedia:()=>({matches:true}),visualViewport:view,document:{documentElement:{clientHeight:800}}})
 Object.assign(view,{height:800,scale:1,offsetTop:0})
 const cleanup=followChat(panel,win)
 assert.equal(vars.get('--chat-inset'),'0px')
 view.height=460;view.dispatchEvent(new Event('resize'))
 assert.equal(vars.get('--chat-inset'),'340px')
 view.offsetTop=40;view.dispatchEvent(new Event('scroll'))
 assert.equal(vars.get('--chat-inset'),'300px')
 view.scale=1.5;view.dispatchEvent(new Event('resize'))
 assert.equal(vars.size,0)
 Object.assign(view,{offsetTop:0,height:350,scale:1})
 win.document.documentElement.clientHeight=350
 win.dispatchEvent(new Event('resize'))
 assert.equal(vars.get('--chat-height'),'350px')
 assert.equal(vars.get('--chat-inset'),'0px')
 cleanup()
 view.dispatchEvent(new Event('resize'))
 assert.equal(vars.size,0)
})

import {ebrelin} from './app/shop.js'
test('Ebrelin · acquisto, combinazione, cambio avatar e rimozione dei singoli pezzi',()=>{
 const w=wallet({coins:450})
 for(const x of ebrelin){
  assert.throws(()=>change(w,{a:'equip',item:x.id,gender:0}))
  change(w,{a:'buy',item:x.id,gender:0})
  change(w,{a:'equip',item:x.id,gender:1})
 }
 assert.equal(w.coins,0)
 for(const g of [0,1]){
  const avatar=dress([1,0,1,0,g,0,0,0,0,0],w.gear)
  for(const x of ebrelin)assert.equal(equipped(avatar,x.slot),x)
  change(w,{a:'remove',item:ebrelin[1].id,gender:g})
  assert(!w.gear[g+'-30'])
  assert.equal(w.gear[g+'-29'],ebrelin[0].id)
  assert.equal(w.gear[g+'-31'],ebrelin[2].id)
 }
})

test('Occhi · retrocompatibilità e combinazioni per tutte le tinte',async()=>{
 const {eyes,eyeColor,eyeShape,eyeValue}=await import('./app/look.js')
 for(let color=0;color<eyes.length;color++)for(let shape=0;shape<3;shape++){
  const n=eyeValue(shape,color)
  if(color<5)assert.equal(n,shape*5+color)
  assert.ok(n<limits[9])
  assert.equal(eyeColor(n),color)
  assert.equal(eyeShape(n),shape)
 }
})
test('Il ritiro degli obiettivi conserva le monete già accreditate',()=>{
 const w=wallet({coins:2535,badges:[1,2,3]})
 assert.equal(w.coins,2535)
 assert.equal(wallet(w).coins,2535)
})
test('Reazioni · solo giocatori, pausa tra invii, turno invariato',()=>{
 const r=room(),x=r.p[1],before=[r.seq,r.turn,r.end,x.hand.length]
 const react=(key,emoji,t)=>step(r,{a:'react',emoji},key,t)
 assert.throws(()=>react('spectator','🔥',1))
 assert.throws(()=>react(x.key,'test',1))
 assert.ok(react(x.key,'🔥',10))
 assert.throws(()=>react(x.key,'😱',500))
 assert.ok(react(x.key,'😱',2210))
 assert.equal(x.reaction.emoji,'😱')
 assert.deepEqual([r.seq,r.turn,r.end,x.hand.length],before)
})
test('Il profilo amico richiede amicizia accettata e non espone il portafoglio',async()=>{
 const get=row=>social((sql,...args)=>{
  assert.match(sql,/friendships where accepted/);assert.deepEqual(args,['b','a','a'])
  return {first:async()=>row}
 },'a',{op:'profile',peer:'b'})
 assert.match((await get(null)).error,/amici/)
 const {profile}=await get({avatar:'[0,1,1,0]',display:'Ada',wins:'2',games:'4',title:'1',coins:600})
 assert.equal(profile.title,1);assert.equal(profile.games,4);assert.equal(profile.coins,undefined)
})
test('Penalità e pescata hanno un segnale anche per il +2',()=>{
 const r=room('Classica')
 r.p[0].hand=[c('+2'),c('3')];r.p[1].hand=[c('5'),c('6')];r.piles=[[c('1')]]
 play(r)
 assert.equal(r.pickup.count,2);assert.equal(r.impact.name,r.p[1].name)
})
import {anime} from './app/shop.js'
test('Anime · 56 pezzi separati, riutilizzabili e combinabili',()=>{
 assert.equal(new Set(anime.map(x=>x.id)).size,56)
 const w=wallet({coins:10000})
 for(const x of anime){
  assert.throws(()=>change(w,{a:'equip',item:x.id,gender:0}))
  const before=w.coins
  change(w,{a:'buy',item:x.id,gender:0})
  change(w,{a:'equip',item:x.id,gender:1})
  assert.equal(w.coins,before-x.price)
  for(const g of [0,1])assert.equal(equipped(dress([1,0,1,0,g,0,0,0,0,0],w.gear),x.slot),x)
 }
 for(const i of [0,5,10,15])change(w,{a:'equip',item:anime[i].id,gender:1})
 change(w,{a:'remove',item:anime[0].id,gender:1})
 assert(!w.gear['1-29'])
 for(const i of [5,10,15])assert.equal(w.gear['1-'+anime[i].slot],anime[i].id)
})
test('One Piece · dieci set con quattro slot indipendenti e prezzi standard',()=>{
 const parts=anime.filter(x=>x.onePiece)
 assert.equal(parts.length,40)
 for(let hero=4;hero<14;hero++){
  const group=parts.filter(x=>x.hero===hero)
  assert.deepEqual(group.map(x=>x.slot),[29,30,31,32])
  assert.deepEqual(group.map(x=>x.price),[150,125,175,100])
  assert.ok(group.every(x=>x.legendary===(hero===13)))
 }
})
