import {useEffect,useRef,useState} from 'react'
import {createPortal} from 'react-dom'
import {Opponent} from './Preferences'
import Avatar from './Avatar'
export default function Friends({room,waiting,join,note}){
 const [open,O]=useState(false),[peer,P]=useState(''),[people,L]=useState([]),[messages,M]=useState([]),[text,T]=useState(''),[name,N]=useState(''),[busy,B]=useState(false),[offline,E]=useState(false)
 const [profile,inspect]=useState(null)
 const profileTicket=useRef(0)
 async function visit(id){
  const ticket=++profileTicket.current
  try{
   const z=await fetch('/game',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({a:'social',op:'profile',peer:id})}).then(x=>x.json())
   if(ticket===profileTicket.current){if(z.profile)inspect({...z.profile,id});else note(z.error||'Profilo non disponibile')}
  }catch{note('Impossibile aprire il profilo')}
 }
 const seq=useRef(0),last=useRef(0),box=useRef(),lock=useRef(false),before=useRef(null)
 const pending=people.filter(p=>!p.accepted&&!p.outgoing),sent=people.filter(p=>!p.accepted&&p.outgoing),friends=people.filter(p=>p.accepted),person=friends.find(p=>p.id===peer)
 const total=pending.length+friends.reduce((n,x)=>n+x.unread,0)
 function select(id){profileTicket.current++;inspect(null);seq.current++;last.current=0;P(id);M([]);T('')}
 function close(){O(false);select('')}
 async function refresh(op='sync',extra={}){
  if(lock.current)return
  const writing=op!=='sync'
  if(writing){lock.current=true;B(true)}
  const ticket=++seq.current
  try{
   const z=await fetch('/game',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({a:'social',op,peer,room,seen:document.hidden?0:last.current,...extra})}).then(x=>x.json())
   if(ticket!==seq.current)return
   if(z.login)return
   if(z.error){if(writing)note(z.error);else if(peer&&z.error.includes('solo tra amici'))select('');else E(true);return}
   E(false)
   if(before.current){
    const arrived=z.people.find(p=>p.id!==peer&&(!p.accepted&&!p.outgoing&&!before.current.has(p.id)||p.unread>(before.current.get(p.id)||0)))
    if(arrived)note((arrived.accepted?'Messaggio da ':'Richiesta da ')+arrived.display)
   }
   before.current=new Map(z.people.map(p=>[p.id,p.unread]))
   L(z.people)
   if(peer){M(z.messages);last.current=z.messages.at(-1)?.id||0}
   if(op==='request'){N('');note('Richiesta inviata')}
   if(op==='send')T('')
   if(op==='invite')note('Invito inviato')
  }catch{E(true);if(writing)note('Connessione assente, riprova')}
  finally{if(writing){lock.current=false;B(false)}}
 }
 useEffect(()=>{
  let stopped=false,timer
  async function poll(){if(!document.hidden)await refresh();if(!stopped)timer=setTimeout(poll,open?1800:5500)}
  function visible(){if(!document.hidden)refresh()}
  poll();document.addEventListener('visibilitychange',visible)
  return()=>{stopped=true;clearTimeout(timer);document.removeEventListener('visibilitychange',visible)}
 },[peer,open,room])
 useEffect(()=>{if(box.current)box.current.scrollTop=box.current.scrollHeight},[messages.at(-1)?.id])
 function entry(x){
  return <div key={x.id} className="friendEntry"> {x.accepted?<button className="friendProfile" onClick={()=>visit(x.id)}><Avatar value={x.avatar}/><b>{x.display}<small>Profilo ›</small></b></button>:<><Avatar value={x.avatar}/><b>{x.display}</b></>}
  {x.accepted?<button onClick={()=>select(x.id)}>Chat {x.unread>0&&<em>{x.unread}</em>}</button>:x.outgoing?<button disabled={busy} onClick={()=>refresh('cancel',{peer:x.id})}>Annulla</button>:<><button disabled={busy} onClick={()=>refresh('accept',{peer:x.id})}>Accetta</button><button disabled={busy} aria-label="Rifiuta" onClick={()=>refresh('decline',{peer:x.id})}>×</button></>}
  </div>
 }
 return <><button className="socialKey" aria-label={'Amici, '+total+' notifiche'} onClick={()=>O(true)}>👥 <span>Amici</span>{total>0&&<em>{total}</em>}</button>
 {open&&createPortal(<div className="socialShade" onClick={close} onKeyDown={e=>{if(e.key==='Escape')close()}}><section role="dialog" aria-label="Amici" className="friends panel" onClick={e=>e.stopPropagation()}>
 <div className="friendTitle">{(peer||profile)&&<button onClick={()=>select('')}>←</button>}<h2>{profile?'Profilo':person?.display||'Amici'}</h2><button aria-label="Chiudi" onClick={close}>×</button></div>
 {offline&&<p>Connessione interrotta. Riprovo…</p>}
  {profile?<><Opponent player={profile}/><button className="invite" onClick={()=>select(profile.id)}>Apri chat</button></>:peer?<>{waiting&&<button className="invite" disabled={busy} onClick={()=>refresh('invite')}>Invita alla partita · {room}</button>}
 <div className="direct" ref={box}>{!messages.length&&<p>Scrivi il primo messaggio privato.</p>}{messages.map(m=><div key={m.id} className={m.mine?'outgoing':''}>{m.body}
 {m.room&&<div>{m.room} {!m.mine&&(room?<small>{room===m.room?'Sei già qui':'Esci dal tavolo per entrare'}</small>:<button onClick={()=>{close();join(m.room)}}>Entra →</button>)}</div>}
 <small>{new Date(m.sent).toLocaleString('it-IT',{dateStyle:'short',timeStyle:'short'})}</small></div>)}</div>
 <form onSubmit={e=>{e.preventDefault();if(text.trim())refresh('send',{text})}}><input autoFocus maxLength={500} disabled={busy} value={text} onChange={e=>T(e.target.value)} placeholder="Messaggio privato…"/><button disabled={busy||!text.trim()}>Invia</button></form></>:<>
 <form onSubmit={e=>{e.preventDefault();refresh('request',{username:name})}}><input autoFocus value={name} onChange={e=>N(e.target.value)} placeholder="Nome utente esatto" maxLength={32}/><button disabled={busy||!name.trim()}>Aggiungi</button></form>
 {pending.length>0&&<><h3>Richieste · {pending.length}</h3>{pending.map(entry)}</>}
 <h3>I tuoi amici · {friends.length}</h3>{friends.map(entry)}
 {!friends.length&&<p>Aggiungi un amico per scrivergli e invitarlo dalla sala d’attesa.</p>}
 {sent.length>0&&<><h3>Richieste inviate</h3>{sent.map(entry)}</>}
 </>}
 </section></div>,document.body)}</>
}
