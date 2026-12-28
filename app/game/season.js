// Reserved IDs from the retired Eclissi pass. Never reuse these for new items.
export const retiredSkin=id=>typeof id==='string'&&id.startsWith('s1-')
import {winter} from '../winter.js'
const pool=[
 ['games','Completa partite',[2,7,22]],['played','Gioca carte',[10,55,180]],
 ['calls','Dichiara ULTIMA!',[1,3,8]],['wins','Vinci partite',[1,2,6]],
 ['multi','Gioca combinazioni',[1,4,12]],['turns','Gioca turni',[7,35,110]],
 ['modes','Prova modalità diverse',[2,3,4]]
]
function cycle(id,i){
 if(i===2)return +id.slice(0,4)*12+Number(id.slice(5))
 return Math.floor(Date.parse(id)/86400000/(i?7:1))
}
export function missions(p,i,pass=false){
 const n=cycle(p.id,i)
 return [0,1,2].map(j=>{
 const idx=(3*n+i*2+j+(pass?3:0))%pool.length
 const [k,desc,targets]=pool[idx],target=targets[i]
 const price=(pass?[20,85,220]:[25,95,260])[i]+j*[5,10,20][i]
 const retry=p.replay?.keys.includes(k),source=retry?p.replay:p
 return {k,title:desc+' · '+target+(retry?' · Bis':''),target,price,value:Math.min(target,k==='modes'?(source.modes||[]).length:source[k]||0)}
 })
}
export function track(old,id,r){
 const p=old?.id===id?{...old,modes:Array.isArray(old.modes)?[...old.modes]:[]}:{id,games:0,wins:0,calls:0,multi:0,turns:0,played:0,modes:[]}
 // One extra run for previously credited objectives only. Original flags and totals stay intact.
 const replay=old?.id===id?old.replay:null
 p.replay=replay?{...replay,modes:[...replay.modes]}:{keys:pool.map(([k])=>k).filter(k=>p[k+'Paid']),modes:[]}
 if(r){
  advance(p,r)
  if(p.replay.keys.length)advance(p.replay,r)
 }
 return p
}
function advance(p,r){
 for(const [k,v] of Object.entries({games:1,wins:+!!r.win,calls:r.calls,multi:r.multi,played:r.metrics?.played,turns:r.metrics?.turns}))p[k]=(p[k]||0)+(v||0)
 if(r.mode&&!p.modes.includes(r.mode))p.modes.push(r.mode)
}
export function creditMission(p,k){
 const source=p.replay?.keys.includes(k)?p.replay:p
 if(source[k+'Paid'])return false
 source[k+'Paid']=true
 return true
}
export function season(w,r){
 const s=w.winter={tokens:0,...w.winter}
 s.ended=w.periods[0].id>='2027-02-01'
 let tokens=0
 if(!s.ended)s.periods=w.periods.map(({id},i)=>{
 const p=track(s.periods?.[i],id,r)
 if(r)for(const m of missions(p,i,true))if(m.value===m.target&&creditMission(p,m.k)){
  tokens+=m.price
 }
 return p
 })
 s.tokens=Math.min(3000,s.tokens+tokens)
 s.level=Math.floor(s.tokens/100)
 if(s.level===30){w.flair=[...new Set([...(w.flair||[]),12])]}
 for(const x of winter)if(x.level<=s.level&&!w.owned.includes(x.id))w.owned.push(x.id)
 return tokens
}
