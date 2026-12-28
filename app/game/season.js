import {relics} from '../shop.js'
export const missions=[
 ['games',3,20,'Completa 3 mani'],
 ['wins',2,30,'Vinci 2 mani'],
 ['calls',5,25,'Dichiara ULTIMA! 5 volte'],
 ['multi',6,25,'Gioca 6 combinazioni'],
 ['hard',3,30,'Completa 3 mani HARD'],
 ['survive',2,40,'Vinci 2 mani di Sopravvivenza'],
 ['team',2,35,'Vinci 2 mani in coppia'],
 ['counter',1,20,'Rispondi a una penalità']
]
export function season(w,t,result){
 const s=w.eclipse??={counts:{},tokens:0,level:0}
 s.ended=t>=Date.parse('2027-03-01T00:00:00+01:00')
 if(!result||s.ended)return 0
 const {win,mode,calls,multi,counter}=result
 const delta={games:1,wins:+win,calls,multi,counter,hard:+(mode==='HARD'),survive:+(mode==='Sopravvivenza'&&win),team:+(mode==='Squadre'&&win)}
 const before=s.tokens
 for(const [k,n,reward] of missions){
  const value=(s.counts[k]||0)+(delta[k]||0)
  s.tokens+=Math.floor(value/n)*reward
  s.counts[k]=value%n
 }
 s.level=Math.min(8,Math.floor(s.tokens/100))
 for(const item of relics)if(item.level<=s.level&&!w.owned.includes(item.id))w.owned.push(item.id)
 return s.tokens-before
}
