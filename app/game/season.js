import {relics} from '../shop.js'
export const missions=[
 ['games',3,20,'Completa 3 mani'],
 ['wins',2,30,'Vinci 2 mani'],
 ['calls',5,25,'Dichiara ULTIMA! 5 volte'],
 ['multi',6,25,'Gioca 6 combinazioni'],
 ['hard',3,30,'Completa 3 mani HARD'],
 ['survive',2,40,'Vinci 2 mani di Sopravvivenza'],
 ['team',2,35,'Vinci 2 mani in coppia'],
 ['counter',1,20,'Rispondi a una penalità'],
 ['cards',60,25,'Gioca 60 carte'],
 ['fresh',6,20,'Gioca 6 carte appena pescate'],
 ['triple',3,35,'Scarta almeno 3 carte insieme per 3 volte'],
 ['reverse',8,20,'Inverti il giro 8 volte'],
 ['skip',8,20,'Blocca 8 turni'],
 ['wild',12,25,'Scegli 12 volte il colore'],
 ['two',8,20,'Gioca 8 carte +2'],
 ['four',6,25,'Gioca 6 carte +4'],
 ['heavy',5,35,'Gioca 5 carte +7 o +10'],
 ['fast',3,35,'Vinci 3 mani Veloci'],
 ['classic',4,40,'Vinci 4 mani Classiche'],
 ['first',3,55,'Arriva primo 3 volte in Sopravvivenza'],
 ['champion',1,60,'Vinci un torneo'],
 ['hardWin',3,45,'Vinci 3 mani HARD']
]
export function season(w,t,result){
 const s=w.eclipse??={counts:{},tokens:0,level:0}
 s.ended=t>=Date.parse('2027-03-01T00:00:00+01:00')
 if(!result||s.ended){unlock(w,s);return 0}
 const {win,mode,calls,multi,counter}=result
 const delta={...result.actions,fast:+(mode==='Veloce'&&win),classic:+(mode==='Classica'&&win),first:+(result.place===3),champion:+!!(result.champ&&win&&(mode!=='Sopravvivenza'||result.place===3)),hardWin:+((mode==='HARD'||!!result.hardPair)&&win),games:1,wins:+win,calls,multi,counter,hard:+((mode==='HARD'||!!result.hardPair)),survive:+(mode==='Sopravvivenza'&&win),team:+(mode==='Squadre'&&win)}
 const before=s.tokens
 for(const [k,n,reward] of missions){
  const value=(s.counts[k]||0)+(delta[k]||0)
  s.tokens+=Math.floor(value/n)*reward
  s.counts[k]=value%n
 }
 unlock(w,s)
 return s.tokens-before
}
function unlock(w,s){
 s.level=Math.min(30,Math.floor(s.tokens/100))
 for(const item of relics)if(item.level<=s.level&&!w.owned.includes(item.id))w.owned.push(item.id)
}
