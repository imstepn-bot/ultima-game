export const validName=name=>typeof name==='string'&&/^[-a-zA-Z0-9_]{3,16}$/.test(name)
export const nameHint='Usa da 3 a 16 caratteri tra lettere, numeri, trattino e _'
function replaceLabel(r,player,name){
 const old=player.name
 player.name=name
 if(r.penaltyBy===old)r.penaltyBy=name
 for(const chat of Object.values(r.privateChat||{}))for(const entry of chat)if(entry.name===old)entry.name=name
 if(r.winners)r.winners=r.winners.map(n=>n===old?name:n)
 for(const entry of r.standings||[])if(entry.name===old)entry.name=name
 for(const entry of r.chat||[])if(entry?.name===old)entry.name=name
}
export function renameSeat(r,key,name){
 const player=r.p.find(x=>x.key===key)
 if(!player||player.name===name)return false
 const conflict=r.p.find(x=>x!==player&&x.name.toLowerCase()===name.toLowerCase())
 if(conflict){
  let i=1
  while(r.p.some(x=>x.name==='Bot '+i))i++
  if(!conflict.bot)throw Error('occupied')
  replaceLabel(r,conflict,'Bot '+i)
 }
 replaceLabel(r,player,name)
 return true
}
export function renameOperation(user,name){
 return {async run(client){
  const rooms=await client.query("select id,data from rooms where data::jsonb->'p' @> $1::jsonb order by id for update",[JSON.stringify([{key:user.id}])])
  const result=await client.query('update accounts set username=$1, display=$2 where id=$3 and display=$4 returning id',[name.toLowerCase(),name,user.id,user.display])
  if(!result.rowCount)throw Error('stale')
  for(const row of rooms.rows){
   const room=JSON.parse(row.data)
   if(!room.closed&&renameSeat(room,user.id,name))await client.query('update rooms set data=$1,v=v+1 where id=$2',[JSON.stringify(room),row.id])
  }
  return {name}
 }}
}
