import {dress} from '../shop.js'
export function inviteAllowed(room,me,peer){
 return !!room&&!room.closed&&room.phase==='wait'&&room.p.length<room.max&&room.p.some(x=>x.key===me)&&!room.p.some(x=>x.key===peer)
}
export async function social(q,me,b){
 const {op,peer}=b
 const error=error=>({error})
 if(op==='profile'){
  if(typeof peer!=='string')return error('Scegli un amico')
  const x=await q(`select a.display,a.avatar,a.wallet->'gear' as gear,a.wallet->'extras'->>'title' as title,
   a.wallet->'records'->>'run' as run,a.wallet->'records'->>'streak' as streak,a.wallet->'career'->>'mvp' as mvp,
   (select count(*) from results where player=a.id) games,(select coalesce(sum(win),0) from results where player=a.id) wins
   from accounts a where a.id=? and exists(select 1 from friendships where accepted and
   ((sender=? and recipient=a.id) or (recipient=? and sender=a.id)))`,peer,me,me).first()
  if(!x)return error('Profilo disponibile solo tra amici')
  return {profile:{name:x.display,avatar:dress(JSON.parse(x.avatar),x.gear||{}),title:+x.title||0,games:+x.games,wins:+x.wins,run:+x.run||0,streak:+x.streak||0,mvp:+x.mvp||0}}
 }
 if(op==='request'){
  const name=typeof b.username==='string'?b.username.trim().toLowerCase():''
  if(!name||name.length>32)return error('Inserisci il nome utente')
  const target=await q('select id from accounts where lower(display)=? or username=? limit 1',name,name).first()
  if(!target)return error('Giocatore non trovato')
  if(target.id===me)return error('Non puoi aggiungere te stesso')
  const res=await q('insert into friendships(sender,recipient) values(?,?) on conflict do nothing',me,target.id).run()
  if(!res.meta.changes)return error('Siete già amici o c’è una richiesta in sospeso')
 }else if(op==='accept'||op==='decline'||op==='cancel'){
  if(typeof peer!=='string')return error('Nome mancante')
  const cancel=op==='cancel'
  await q((op==='accept'?'update friendships set accepted=true':'delete from friendships')+' where sender=? and recipient=? and not accepted',cancel?me:peer,cancel?peer:me).run()
 }
 let messages=[]
 if(peer&&['sync','send','invite'].includes(op)){
  if(typeof peer!=='string')return error('Nome mancante')
  const f=await q('select id from friendships where accepted and ((sender=? and recipient=?) or (recipient=? and sender=?))',me,peer,me,peer).first()
  if(!f)return error('Chat disponibile solo tra amici')
  if(op==='send'||op==='invite'){
   let msg=typeof b.text==='string'?b.text.trim():'',code=null
   if(op==='invite'){
    if(typeof b.room!=='string')return error('Stanza mancante')
    const row=await q('select data from rooms where id=?',b.room).first()
    const room=row&&JSON.parse(row.data)
    if(!inviteAllowed(room,me,peer))return error('Invita dalla sala di attesa con un posto libero')
    code=b.room;msg='Invito · '+room.choice
   }
   if(!msg||msg.length>500)return error('Scrivi da 1 a 500 caratteri')
   await q('insert into private_messages(thread,author,body,room) values(?,?,?,?)',f.id,me,msg,code).run()
  }
  if(Number.isSafeInteger(b.seen)&&b.seen>0)await q('update private_messages set seen=true where thread=? and author=? and not seen and id<=?',f.id,peer,b.seen).run()
  messages=(await q('select id,author=? as mine,body,room,sent from private_messages where thread=? order by id desc limit 100',me,f.id).all()).results.reverse()
 }
 const rows=(await q(`select a.id,a.display,a.avatar,a.wallet->'gear' as gear,f.accepted,f.sender=? as outgoing,
 (select count(*) from private_messages m where m.thread=f.id and m.author=a.id and not m.seen) as unread,
 (select max(id) from private_messages m where m.thread=f.id) as latest
 from friendships f join accounts a on a.id=case when f.sender=? then f.recipient else f.sender end
 where f.sender=? or f.recipient=? order by unread desc,latest desc nulls last,a.display`,me,me,me,me).all()).results
 return {people:rows.map(({avatar,gear,...x})=>({...x,avatar:dress(JSON.parse(avatar),gear||{})})),messages}
}
