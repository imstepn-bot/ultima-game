import test from 'node:test'
import assert from 'node:assert/strict'
import {step} from './app/game/engine.js'
function room(choice='HARD',n=3){
let r={host:'a',max:n,choice,p:[],phase:'wait',chat:[]}
for(let j=0;j<n;j++)step(r,{a:'join',name:'user'+j},'abcdefgh'[j],0)
step(r,{a:'start'},'a',1)
return r}
function play(r,b={}){
step(r,{a:'play',j:0,k:0,seq:r.seq,...b},'abcdefgh'[r.turn],10)}
let c=(v,col=0)=>({v,c:col})
test('HARD: limiti e penalità',()=>{
for(let v of ['+7','+10']){
let r=room(),all=[...r.deck,...r.p.flatMap(x=>x.hand),...r.piles.flat()]
assert.equal(all.filter(x=>x.v===v).length,1)
r.p[0].hand=[c(v,5),c('4')];play(r,{color:1});assert.equal(r.turn,2);assert.equal(r.p[1].hand.length,7+Number(v))
}})
test('Più carte e ultimo colore',()=>{
let r=room();r.piles=[[c('5')]];r.p[0].hand=[c('3'),c('3',2),c('5')]
assert.throws(()=>play(structuredClone(r),{also:[1]}));r.multi=true
for(let also of [[0],[1,1],[2],[42]])assert.throws(()=>play(structuredClone(r),{also}))
play(r,{also:[1]});assert.equal(r.piles[0].at(-1).c,2);assert.equal(r.alarm,0)
})
for(let v of ['+2','+4'])test('Contrasto '+v,()=>{
let r=room();r.piles=[[c('1')]]
for(let x of r.p)x.hand=[c(v,v==='+2'?0:5),c('9',3)]
let normal=structuredClone(r);play(normal,{color:1});assert.equal(normal.turn,2)
r[v==='+2'?'two':'four']=true
play(r,{color:1});assert.equal(r.turn,1)
let wrong=structuredClone(r);wrong.p[1].hand=[c(v==='+2'?'+4':'+2',5)];assert.throws(()=>play(wrong,{color:1}))
play(r,{color:1});assert.equal(r.debt,2*Number(v));play(r,{a:'draw'});assert.equal(r.p[2].hand.length,2+2*Number(v))
})
test('Partite complete con 2–8 giocatori',()=>{
for(let n=2;n<=8;n++)for(let mode of ['Classica','Caos','Veloce','Survival','HARD','Random',...(n%2||n<4?[]:['Squadre'])]){
let r=room(mode,n);r.two=r.four=r.multi=true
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
test('Speciali appena pescate anche fuori colore, scelta di passare e divieto di ripescare',()=>{
 for(let mode of ['Classica','Caos','Veloce','Squadre','Survival','HARD']){
 for(let value of ['S','R','+2','★','+4',...(mode==='HARD'?['+7','+10']:[])]){
 let r=room(mode,4);r.piles=[[c('8')]];r.p[0].hand=[c('R',2),c('6',1)]
 r.deck.push(c(value,['S','R','+2'].includes(value)?3:5))
 play(r,{a:'draw'})
 assert.equal(r.drawn,2);assert.equal(r.turn,0)
 assert.throws(()=>play(structuredClone(r),{j:0}))
 assert.throws(()=>play(structuredClone(r),{a:'draw'}))
 let pass=structuredClone(r);play(pass,{a:'pass'});assert.equal(pass.turn,1)
 play(r,{j:2,color:4})
 assert.equal(r.piles[0].at(-1).v,value);assert.equal(r.drawn,null)
 }
 }
})
test('Una penalità non riapre il turno e un numero incompatibile non si può scartare',()=>{
 const r=room();r.piles=[[c('8')]];r.p[0].hand=[c('3',2)]
 r.deck.push(c('9',3));play(r,{a:'draw'});assert.equal(r.turn,1)
 r.p[1].hand=[c('+2'),c('8')];r.two=true;play(r);r.deck.push(c('R',1),c('S',1))
 play(r,{a:'draw'});assert.equal(r.turn,0);assert.equal(r.drawn,null)
})
