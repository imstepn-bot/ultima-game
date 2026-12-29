export function pairs(r){
 if(r.trios)return []
 return (r.teamNames||[]).flatMap((name,team)=>{
  const members=r.p.filter(x=>x.team===team&&!x.bot)
  if(members.length!==2)return []
  const [a,b]=members.map(x=>x.key).sort()
  return [{a,b,name,win:Number(r.winners.includes(members[0].name))}]
 })
}
export const leaderboard=`select (array_agg(t.label order by t.played desc,t.match_id desc))[1] as name,
 a.display as first_name,b.display as second_name,sum(t.win) wins,count(*) games
 from team_results t join accounts a on a.id=t.first_id join accounts b on b.id=t.second_id
 group by first_id,second_id,a.display,b.display order by wins desc,games asc,a.display,b.display limit 10`
