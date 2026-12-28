import {logos} from '../perks.js'
export function arrange(p,clubs){
 const left=new Set(p),groups=[],names=[]
 for(const c of clubs){
  const pair=p.filter(x=>left.has(x)&&x.key&&[c.owner,c.partner].includes(x.key))
  if(pair.length!==2)continue
  pair.forEach(x=>left.delete(x));groups.push(pair);names.push(c.logo+' '+c.label)
 }
 const rest=[...left]
 while(rest.length){
  const pair=[]
  for(let i=0;i<2;i++)pair.push(rest.splice(Math.floor(Math.random()*rest.length),1)[0])
  groups.push(pair);names.push(null)
 }
 groups.forEach((pair,j)=>pair.forEach(x=>x.team=j))
 return names
}
export async function clubAction(q,key,b){
 if(b.op==='create'){
  const label=typeof b.label==='string'?b.label.trim():''
  if(!label||label.length>18||!logos.includes(b.logo)||typeof b.partner!=='string')return 'Nome o logo non valido'
  const other=await q('select id from accounts where username=?',b.partner.trim().toLowerCase()).first()
  if(!other||other.id===key)return 'Compagno non valido'
  const res=await q('insert into clubs(owner,partner,label,logo) values(?,?,?,?) on conflict do nothing',key,other.id,label,b.logo).run()
  if(!res.meta.changes)return 'Coppia già registrata o in attesa'
 }else if(b.op==='accept'){
  await q('update clubs set accepted=true where id=? and partner=?',b.id,key).run()
 }else if(b.op==='leave'){
  await q('delete from clubs where id=? and (owner=? or partner=?)',b.id,key,key).run()
 }else return 'Azione non valida'
}
export const myClubs=`select c.id,c.label,c.logo,c.accepted,c.partner=? as incoming,a.display as mate,
 (select json_agg(h order by h.played desc) from (select t.win,t.played from team_results t where first_id=least(c.owner,c.partner) and second_id=greatest(c.owner,c.partner) order by t.played desc limit 10) h) history,
 (select count(*) from team_results t where first_id=least(c.owner,c.partner) and second_id=greatest(c.owner,c.partner)) games,
 (select count(*) from team_results t where first_id=least(c.owner,c.partner) and second_id=greatest(c.owner,c.partner) and win=1) wins
 from clubs c join accounts a on a.id=case when c.owner=? then c.partner else c.owner end
 where c.owner=? or c.partner=? order by c.id desc`
export const ladder=`select display as name,(wallet->'records'->>'rating')::int as rating,(wallet->'records'->>'ranked')::int as games from accounts where (wallet->'records'->>'ranked')::int>0 order by rating desc,games,display limit 10`
