'use client'
import {followChat} from './chatViewport'
import Market,{Collections,collections} from './Market'
import {nextMidnight} from './countdown'

import TableFX from './TableFX'
import {SnowHome,Snowman,Garland} from "./SnowHome"
import {memo,useMemo,useEffect,useState,useRef} from 'react'
import {cardPalette,Opponent,RoomSaves,Settings,TableSetup,useDevice} from './Preferences'
import {reactions,sortedHand,clothColors,teamGame,formatTitle,teamChoice,powers,allowed,splitHand,special,compatible,names} from './hand'
import {Studio,WinterPass} from './Studio'
import {Club,Celebration,VictoryPose} from './Club'
import Career,{Report} from './Career'
import {titles,felt,backs} from './perks'
import Store from './Store'
import Friends from './Friends'
import Pattern from './Pattern'
import Back from './Back'
import {chatColors} from './look'
function Rank({rows=[],short=false}){
return <section className="rank">{!rows.length&&<p>Il podio aspetta il primo vincitore.</p>}{rows.slice(0,short?3:10).map((x,i)=><div key={i}><strong>{['🥇','🥈','🥉'][i]||i+1}</strong><b>{x.name}{x.first_name&&<small className="duo">{x.first_name} + {x.second_name}</small>}</b><span>{x.points!=null?x.points+' pt':x.wins+' '+(x.wins===1?'vittoria':'vittorie')} · {x.games} giocate</span></div>)}</section>}
import Avatar from './Avatar'
import GameScene,{colors as originalColors,art} from './Scene'
const Scene=memo(GameScene)
const hardMode=mode=>mode==='HARD'||mode==='HARD a coppie'
const modes=['Classica','Veloce','Squadre','Sopravvivenza','HARD','HARD a coppie','Random','Vendetta','HARD Extreme','Pandemonio'],desc=['15 secondi per giocare.','Solo 5 secondi per turno.','Coppie contrapposte oppure due squadre da tre.','Chi finisce esce dal turno. Primo +3 pt, altri +1 pt. L’ultimo rimasto perde e prende 0 pt.','3 carte +7 e 3 carte +10. Puoi rispondere solo con +7 su +7 e +10 su +10. Scegli il colore e fai pescare il prossimo.', 'HARD a squadre. Tre +7 e tre +10, contrasti solo dello stesso valore.', 'La modalità viene estratta alla partenza.','Puoi rimandare la penalità a chi ha giocato l’ultimo +2 o +4.','HARD con 4 carte ⇆ (scambia con il prossimo) e 4 ⟳ (ruota tutte le mani). Scegli anche il colore.','Mazzo HARD con sei nuovi poteri, tre copie ciascuno. Scegli il colore, tranne con il Jolly difensivo.']
const cache={}
function Guide(){
 return <details className="rulebox"><summary>🌀 Le sei carte di Pandemonio</summary>{Object.entries(powers).map(([v,[icon,info]])=><p key={v}><b>{icon} {v}</b> · {info}</p>)}</details>
}
function Card({card,on,style,disabled,order,fresh,aid}){let {c,v}=card,k=(aid?'alt:':'base:')+c+v,hue=card.color??c
const signature=aid?aid.join(''):'original'
if(cache[k]?.signature!==signature)cache[k]={signature,url:art(c,v,aid||originalColors).toDataURL()}
return <button title={powers[v]?.[1]} disabled={disabled} aria-label={aid&&names[hue]?names[hue]+' · '+({S:'Blocco',R:'Inverti'}[v]||v):undefined} className={fresh?'card freshPick':'card'} style={style} onClick={on}>{!!order&&<b className="ordinal">{order}°</b>}<img alt={({S:'Blocco',R:'Inverti','★':'Cambio colore','✦':'Pesca'})[v]||v} src={cache[k].url}/>{v==='✦'&&<small>Pesca</small>}</button>}
function TeamSetup({max,format=0,manual=false,change,count=0}){
 return <div className="teamSetup">
 <label>Formato<select value={format===2?max:format} onChange={e=>{const v=+e.target.value;change(v>=4?2:v,manual,v===3?6:v)}}>
 <option value="0">Individuale</option>
 {[4,6,8].map(n=><option key={n} disabled={count>n} value={n}>{Array(n/2).fill(2).join(' vs ')} · {n} giocatori</option>)}
 <option disabled={count>6} value="3">3 vs 3 · 6 giocatori</option></select></label>
 {!!format&&<label>Formazione<select value={manual?'pick':'draw'} onChange={e=>change(format,e.target.value==='pick',max)}>
 <option value="draw">Sorteggio</option><option value="pick">Scelta manuale</option></select></label>}</div>
}
function Teams({r,send}){
 if(r.picking){
  const size=r.trios?3:2,free=r.players.filter(x=>x.team==null).length
  const labels=r.teamNames.map((_,j)=>'Squadra '+String.fromCharCode(65+j))
  const counts=labels.map((_,j)=>r.players.filter(x=>x.team===j).length)
  return <div className="panel lobby teams"><small>1 / 2 · {formatTitle(r)}</small><h2>Forma le squadre</h2>
   {r.players.map((x,i)=><div className="teamPick" key={x.name}><b>{x.bot?'🤖 ':''}{x.name}{i===r.mine?' · Tu':''}</b>
    <select aria-label={'Squadra di '+x.name} disabled={!r.host&&r.mine!==i} value={x.team??''} onChange={e=>send('pickTeam',{target:x.name,team:e.target.value===''?null:Number(e.target.value)})}>
     <option value="">Da scegliere</option>{labels.map((l,j)=><option key={l} value={j} disabled={counts[j]>=size&&x.team!==j}>{l} · {counts[j]}/{size}</option>)}
    </select></div>)}
   {r.host?<>{free>0&&<button onClick={()=>send('fillTeams')}>Sorteggia i mancanti ({free})</button>}
    <button className="main" disabled={free>0} onClick={()=>send('confirmTeams')}>Conferma e scegli i nomi →</button></>:<p>In attesa della conferma dell’host</p>}
  </div>
 }
 return <div className="panel lobby teams"><small>{r.manual?'2 / 2 · ':''}{formatTitle(r)}</small><h2>{r.manual?'Nomi delle squadre':'🎲 Squadre sorteggiate'}</h2>
 {r.teamNames.map((label,j)=>{
 const users=r.players.filter(x=>x.team===j),edit=!r.fixedTeams?.[j]&&(r.players[r.mine]?.team===j||r.host&&users.every(x=>x.bot))
 return <section key={j} style={{'--pair':['#ffe075','#66f3d9','#ff9fb9','#bcafff'][j]}}>
 <b>{label}</b><div>{users.map(x=><span key={x.name}>{x.bot?'🤖':<Avatar value={x.avatar}/>}{x.name}</span>)}</div>
 {edit&&<form key={label} onSubmit={e=>{e.preventDefault();send('renameTeam',{team:j,label:e.currentTarget.elements.titleInput.value})}}><input name="titleInput" aria-label="Nome squadra" defaultValue={label} maxLength={18} required/><button>Salva</button></form>}</section>
 })}
 {r.host?<button className="main" onClick={()=>send('deal')}>Distribuisci le carte</button>:<p>In attesa della distribuzione…</p>}</div>
}
export default function Game(){
const [hub,go]=useState('Gioca'),[working,lock]=useState(false)

function navigate(next){go(next);window.scrollTo(0,0)}
async function launch(a){
 if(working)return
 lock(true)
 try{await send(a,a==='create'?{practice,knockout:false}:{})}finally{lock(false)}
}
const [prefs,savePrefs]=useDevice('prefs',{buzz:false,lite:false,effects:true})
useEffect(()=>{
 const root=document.documentElement
 root.classList.toggle('ultimaNight',!!prefs.night)
 return ()=>root.classList.remove('ultimaNight')
},[prefs.night])
const aid=useMemo(()=>prefs.colorAid?[...cardPalette(prefs),originalColors[5]]:null,[prefs.colorAid,prefs.cardTints])
const colors=aid||originalColors
const [cloth,setCloth]=useState(0),[difficulty,setDifficulty]=useState('normal'),[opponent,inspect]=useState(null)
const viewRequest=useRef(0)
const [options,configure]=useState({seconds:0,initial:7,knockout:false})
const [fixed,fixedSet]=useState(false),[theme,themeSet]=useState(0)
let [points,P]=useState(false),[multi,setMulti]=useState(true),[two,setTwo]=useState(true),[four,setFour]=useState(true),[batch,B]=useState([])
let [r,R]=useState(null),[h,H]=useState({}),[name,N]=useState(''),[choice,C]=useState('Classica'),[max,M]=useState(4),[open,O]=useState(false),[auto,A]=useState(false),[id,I]=useState(''),[modal,D]=useState(''),[err,E]=useState(''),[msg,Q]=useState(''),[sel,S]=useState(null),[time,U]=useState(0),[chat,F]=useState(false)
const [missed,setMissed]=useState(0),lastChat=useRef(null)
const [globalTab,setGlobalTab]=useState(false),[unread,setUnread]=useState('')

const chatPanel=useRef(null)
useEffect(()=>{
 if(chat&&chatPanel.current&&r?.id)return followChat(chatPanel.current,window)
},[chat,r?.id])
function toggleChat(){
 if(chat&&window.matchMedia('(max-width:900px)').matches){
  chatPanel.current?.querySelector('input')?.blur()
  if(!window.visualViewport||window.visualViewport.scale===1)window.scrollTo(0,0)
 }
 F(!chat)
}
let key=useRef(),current=useRef(''),audio=useRef(),log=useRef(),clock=useRef(0),toast=useRef()
function note(s){E(s);clearTimeout(toast.current);toast.current=setTimeout(()=>E(''),2800)}
async function send(a,extras={}){
if(['quick','create','join','watch'].includes(a)){if(a!=='watch'&&!name.trim())return note('Inserisci il tuo nome');unlockAudio()}
let room=current.current
try{
let z=await fetch('/game',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({a:a==='watch'?'sync':a,id:room||id.trim().toUpperCase(),name,channel:teamChat?(globalTab||!me?'global':'team'):'table',...options,fixed,theme,cloth,difficulty,multi,two,four,max,open,choice,auto,seq:r?.seq,...extras})}).then(x=>x.json())
if(room!==current.current)return
if(z.account?.now)z.account.clockOffset=z.account.now-Date.now()
if(z.login){location.replace('/profilo'+location.hash);return}
if(a==='playerCard'){
 if(extras.request!==viewRequest.current)return
 if(z.error){D('');note(z.error)}else inspect(z.profile)
 return
}
if(z.error){if(a==='sync'&&z.error.startsWith('Stanza')){D('');home()};return note(z.error)}
if(['career','flair','preset','spin','gift','recipients'].includes(a)){
 H(old=>({...old,...z}))
 if(a==='gift')note('Regalo inviato ✓')
 if(a==='preset')note('Completo memorizzato')
 if(a==='flair')note('Stile aggiornato')
 return
}
if(a==='club'||a==='extra'){H(old=>({...old,...z}));note(a==='club'?'Squadre aggiornate':'Stile attivo ✓');return}
if(a==='style'){H(old=>({...old,...z}));note('Look salvato ✓');return}
if(['buy','equip','remove'].includes(a)){H(old=>({...old,...z}));note(a==='buy'?'Acquistato e indossato ✓':a==='equip'?'Indossato ✓':'Rimosso ✓');return}
if(a==='home'){N(z.name);return H(old=>({...z,careerData:old.careerData}))}
if(a==='leave')return home()
if(!room){N(z.players[z.mine]?.name||name);history.replaceState(null,'',location.pathname);D('');sessionStorage.orbitRoom=current.current=z.id}
clock.current=z.now-Date.now();if(!room)U(z.now)
R(old=>old&&old.v>=z.v?old:z)
}catch{note('Connessione assente · riprovo al tavolo')}}
function home(){go('Gioca');current.current='';sessionStorage.removeItem('orbitRoom');R(null);send('home')}
useEffect(()=>{
 const code=location.hash.slice(1)
 I(code.toUpperCase())
 let stop=false,timer
 async function resume(){
  const saved=sessionStorage.orbitRoom
  if(!saved||code){
   await send('home')
   return
  }
  await send('sync',{id:saved})
  if(!stop&&!current.current&&sessionStorage.orbitRoom===saved)timer=setTimeout(resume,2200)
 }
 resume()
 const tick=setInterval(()=>{if(current.current)U(Date.now()+clock.current)},100)
 return()=>{stop=true;clearTimeout(timer);clearInterval(tick)}
},[])
useEffect(()=>{
 if(!r)return
 let busy=false
 const sync=async()=>{if(busy)return;busy=true;try{await send('sync')}finally{busy=false}}
 const timer=setInterval(sync,r.phase==='wait'?1100:600)
 window.addEventListener('online',sync)
 return()=>{clearInterval(timer);window.removeEventListener('online',sync)}
},[r?.id,r?.phase])
useEffect(()=>{
 if(r||!['Sfide','Winter Pass','Profilo','Stili','Ruota giornaliera'].includes(modal))return
 const day=h.account?.periods?.[0]?.id
 if(!day)return
 const deadline=nextMidnight(day)
 const remaining=()=>deadline-Date.now()-(h.account.clockOffset||0)
 let pending=false,stopped=false,timer
 const schedule=delay=>{clearTimeout(timer);timer=setTimeout(refresh,Math.max(0,delay))}
 const refresh=async(force=false)=>{
  if(document.hidden||pending||stopped)return
  if(!force&&remaining()>0)return schedule(remaining())
  pending=true
  try{await send(['Profilo','Stili','Ruota giornaliera'].includes(modal)?'career':'home')}
  finally{pending=false;if(!stopped)schedule(Math.max(5000,remaining()))}
 }
 const resume=()=>refresh(true)
 schedule(remaining())
 document.addEventListener('visibilitychange',resume)
 window.addEventListener('online',resume)
 return()=>{stopped=true;clearTimeout(timer);document.removeEventListener('visibilitychange',resume);window.removeEventListener('online',resume)}
},[modal,r?.id,h.account?.now])
useEffect(()=>{S(null);B([])},[r?.seq,r?.phase,r?.hand?.length])
useEffect(()=>{if(log.current)log.current.scrollTop=log.current.scrollHeight},[r?.chat,r?.globalChat,chat,globalTab])
function unlockAudio(){
 if(prefs.mute)return
 try{
  audio.current??=new (window.AudioContext||window.webkitAudioContext)()
  if(audio.current.state==='suspended')audio.current.resume().catch(()=>{})
 }catch{}
}
useEffect(()=>{
 if(!r?.id||prefs.mute)return
 window.addEventListener('pointerdown',unlockAudio)
 return ()=>window.removeEventListener('pointerdown',unlockAudio)
},[r?.id,prefs.mute])
const heard=useRef({})
useEffect(()=>{
 if(!r)return
 const ctx=audio.current,now=Date.now()+clock.current
 const play=(key,at,from,to,duration,delay=0,kind='sine')=>{
  if(!at||heard.current[key]===at)return
  heard.current[key]=at
  if(prefs.mute||ctx?.state!=='running'||now-at>1900||at<r.startedAt)return
  const o=ctx.createOscillator(),gain=ctx.createGain(),start=ctx.currentTime+delay
  o.type=kind;o.connect(gain).connect(ctx.destination)
  o.frequency.setValueAtTime(from,start);o.frequency.exponentialRampToValueAtTime(to,start+duration)
  gain.gain.setValueAtTime(.0001,start);gain.gain.exponentialRampToValueAtTime(.085,start+.009);gain.gain.exponentialRampToValueAtTime(.0001,start+duration)
  o.start(start);o.stop(start+duration+.01)
 }
 play('call',r.sound,480,1320,.24)
 play('echo',r.sound,1180,1690,.32,.13)
 play('draw',r.pickup?.at,480,70,.115,.025,'triangle')
 if(r.pickup?.count>1)play('stack',r.pickup.at,330,55,.15,.115,'triangle')
 const v=r.tops?.[0]?.v
 if(r.last?.k===0&&special(v)){
  const [f,to]=v.startsWith('+')?[240,48]:v==='R'?[890,310]:v==='S'?[155,150]:v==='★'?[350,1550]:[580,980]
  play('card',r.last.at,f,to,.27,0,'triangle')
 }
},[r?.sound,r?.pickup?.at,r?.last?.at,prefs.mute])
const [reactOpen,reveal]=useState(false)
useEffect(()=>reveal(false),[r?.phase,r?.id])
function kickButton(x,i){
 if(!r.host||i===r.mine)return null
 return <button style={{marginLeft:'auto',color:'#ffbaca',padding:'8px 12px'}} onClick={()=>{
 const warning=r.phase==='play'&&(teamGame(r)||r.knockout||r.players.filter(y=>!y.out&&y!==x).length<2)?' La mano potrebbe interrompersi.':''
 if(window.confirm('Espellere '+x.name+' dalla stanza?'+(x.bot?'':' Non potrà rientrare in questa stanza.')+warning))send('kick',{target:x.name,phase:r.phase})
 }}>Espelli</button>
}
let mine=r?.mine,me=r?.players[mine],turn=r?.turn===mine&&r?.phase==='play',left=Math.max(0,Math.ceil(((r?.end||0)-time)/1000)),n=r?.players.length
const previousTurn=useRef(false)
useEffect(()=>{
 if(turn&&!previousTurn.current&&prefs.buzz&&typeof navigator.vibrate==='function')navigator.vibrate([90,45,90])
 previousTurn.current=turn
},[turn,prefs.buzz])
const hit=!prefs.lite&&prefs.effects&&r?.phase==='play'&&r.impact&&time-r.impact.at<1850?r.impact:null
function showPlayer(x){
 const request=++viewRequest.current
 D('Giocatore')
 inspect(x.bot?{name:x.name,bot:true,index:r.players.findIndex(y=>y.name===x.name),avatar:x.avatar,level:({easy:'Facile',normal:'Normale',hard:'Difficile'})[r.difficulty]||'Normale'}:null)
 if(!x.bot)send('playerCard',{target:x.name,request})
}
const liveEmoji=x=>r?.phase==='play'&&x?.reaction&&time-x.reaction.at<2100?x.reaction:null
const emojiKey=r?.players.map(x=>liveEmoji(x)?.at||0).join(",")
const actors=useMemo(()=>r?r.players.map((_,j)=>{const i=(j+Math.max(0,mine))%n,x=r.players[i];return {...x,emoji:liveEmoji(x),penalty:hit?.name===x.name?hit.at:null,seatIndex:i,mood:prefs.lite||!prefs.effects?'':hit?.name===x.name?'shock':r.phase==='done'&&r.winners?.includes(x.name)?'happy':x.count===1?'happy':x.count>=10?'shock':r.turn===i?'focus':''}}):[],[r?.players,r?.turn,mine,n,hit,prefs,r?.phase,emojiKey])
const angle=((r?.last?.from??0)-Math.max(0,mine??0))*2*Math.PI/(n||1)
const motion={'--dx':(-35*Math.sin(angle))+'cqw','--dy':(34*Math.cos(angle))+'cqh'}
const waitingTeam=r?.phase==='wait'&&teamGame(r)
const teamChat=teamGame(r)&&r.phase!=='wait'&&!r.picking
const elapsed=r?.startedAt?Math.max(0,Math.floor(((r.endedAt||time)-r.startedAt)/1000)):0
function speech(name,position){
 const a=r.chat?.findLast(m=>m.name===name&&m.msg)
 const b=r.globalChat?.findLast(m=>m.name===name&&m.msg)
 const m=b&&(!a||b.sent>a.sent)?b:a
 if(!m||time-m.sent>=5500||time<m.sent-1000)return null
 return <span key={m.sent} className={'tableSpeech '+position}><span>{teamChat&&<b>{m===a?'Squadra':'Tutti'} · </b>}{m.msg}</span></span>
}
const rows=teamChat&&(globalTab||!me)?r.globalChat||[]:r?.chat||[]
useEffect(()=>{Q('');setGlobalTab(false);setUnread('')},[teamChat,waitingTeam,r?.id])
useEffect(()=>{
 const hidden=!chat&&window.matchMedia('(max-width:900px)').matches
 const prev=lastChat.current
 const entries=[r?.chat?.at(-1),r?.globalChat?.at(-1)]
 if(!hidden||prev?.id!==r?.id)setMissed(0)
 if(prev&&prev.id===r?.id&&prev.team===teamChat)entries.forEach((e,i)=>{
  if(e?.name&&e.name!==me?.name&&JSON.stringify(e)!==prev.keys[i]){
   if(hidden)setMissed(x=>x+1)
   if(teamChat&&me&&Boolean(i)!==globalTab)setUnread(i?'global':'team')
  }
 })
 lastChat.current={id:r?.id,team:teamChat,keys:entries.map(e=>JSON.stringify(e))}
},[r?.chat,r?.globalChat,chat,globalTab,teamChat,r?.id])
function switchChat(next){if(next!==globalTab){Q('');setGlobalTab(next);setUnread('')}}
const ranks=<div className="filters ranktabs"><button className={!points?'active':''} onClick={()=>P(false)}>🏆 Vittorie</button><button className={points===true?'active':''} onClick={()=>P(true)}>Sopravvivenza</button><button className={points==='pairs'?'active':''} onClick={()=>P('pairs')}>Squadre</button></div>
const rack=useRef(null)
useEffect(()=>{
 if(!rack.current)return
 if(turn&&r?.drawn!=null){
 const el=rack.current.querySelector('.freshPick')
 if(el)el.scrollIntoView({block:'nearest',inline:'nearest'})
}
 else if(!r?.hand?.length||r?.hand?.length<10)rack.current.scrollLeft=0
},[r?.drawn,r?.hand?.length,turn])
function valid(c,j){
 if(r.debt&&((r.mode==='Vendetta'&&(r.tops[0].v==='+2'?!r.two:!r.four))))return false
 return (r.drawn==null||r.drawn===j)&&allowed(r,c,r.tops[0],r.hand)}
function move(j,k,color,target){
 const card=r.hand[j]
 if(card.c===5&&card.v!=='Jolly'&&color==null)return S({j,k})
 if(card.v==='Mani Scoperte'&&!target)return S({j,k,color})
 send('play',{j,k,color,target})
}
function select(j){
if(batch.length){if(j===batch[0])return B([]);return B(batch.includes(j)?batch.filter(x=>x!==j):[...batch,j])}
let v=r.hand[j].v
if(r.hand.some((other,i)=>i!==j&&compatible(r,[r.hand[j],other])))return B([j])
move(j,0)}
function copy(){navigator.clipboard.writeText(location.origin+'/#'+r.id).then(()=>note('Invito copiato'),()=>note(r.id))}
const practice=hub==='Allenamento',setup=practice||hub==='Crea'
const format=options.format||0
return <>{!prefs.lite&&<Pattern/>}{!r&&!prefs.lite&&<SnowHome/>}<header className={r?'gameHead':'homeHead'}><b className="logo">✦ Ultima Card Game</b>{r?.practice?<b className="practiceTag">🤖 Allenamento</b>:r&&<button onClick={copy}># {r.id} ⧉</button>}<span className="gap"/>{!r&&<div className="homeIdentity"><button onClick={()=>{D('Profilo');send('career')}}><Avatar value={h.avatar}/><span><b>{name}</b><small>Profilo e guardaroba ›</small></span></button><strong aria-label={(h.account?.coins??0)+' monete'}>🪙 {h.account?.coins??'…'}</strong></div>}<Friends room={r?.id} waiting={!r?.practice&&r?.phase==='wait'&&mine>=0&&n<r.max} join={id=>send('join',{id})} note={note}/>{!r&&<button onClick={()=>{send('home');D('Classifica')}}>🏆 Classifica</button>}{!r&&<button onClick={()=>{send('home');D('Sfide')}}>🎯 Sfide</button>}<button onClick={()=>D('Regole')}>Regole</button><button aria-label="Impostazioni" onClick={()=>D('Impostazioni')}>⚙</button>{r&&<button onClick={()=>me?send('leave'):home()}>Esci</button>}</header>

{!r?<main className={setup?"winterHome settingUp":"winterHome"}><section className="hero"><div className="festiveArt"><Garland/><div className="art">{['7','R','3'].map((v,i)=><Card key={v} aid={aid} card={{v,c:[1,0,2][i]}} disabled/>)}</div><Snowman/><Snowman blue/></div><h1>ULTIMA</h1><b className="subbrand">CARD GAME</b><p>Chi finirà le carte per primo?</p><div className="stats">{['Partite','Vittorie','Sconfitte'].map((l,i)=><div key={l}><strong>{[h.stats?.games,h.stats?.wins,(h.stats?.games||0)-(h.stats?.wins||0)][i]||0}</strong>{l}</div>)}</div></section>
<section className="panel playHub">
{setup?<><div className="setupTitle"><button aria-label="Torna alla Home" onClick={()=>navigate('Gioca')}>←</button><h2>{practice?"Allenamento":"Nuova stanza"}</h2></div>
<RoomSaves value={{choice,max,open,theme,cloth,options,multi,two,four,auto,fixed,difficulty}} restore={x=>{
 C(teamChoice(x.choice)?x.choice==='Squadre'?'Classica':'HARD':x.choice);M(x.max);O(x.open);themeSet(x.theme);setCloth(x.cloth);configure(teamChoice(x.choice)?{...x.options,format:x.options.trios?3:2}:x.options);setMulti(x.multi);setTwo(x.two);setFour(x.four);A(x.auto);fixedSet(x.fixed);setDifficulty(x.difficulty);note('Configurazione caricata')
}}/>
{practice?<small className="practiceNote">Solo bot · Nessuna statistica, missione o premio.</small>:<><label>Accesso</label><div className="row">{['Privata','Pubblica'].map((l,i)=><button key={l} aria-pressed={+open===i} className={+open===i?'active':''} onClick={()=>O(!!i)}>{l}</button>)}</div>
<small>{open?'Chiunque può trovarla nelle stanze pubbliche.':'Solo chi ha il codice o il link può entrare.'}</small></>}<label>Modalità</label><div className="grid modeGrid">{modes.map((x,i)=>teamChoice(x)?null:<button aria-pressed={choice===x||x==='HARD'&&hardMode(choice)} className={choice===x||x==='HARD'&&hardMode(choice)?'active':''} key={x} onClick={()=>C(x)}>{['♠','ϟ','♟','♜','🔥','🔥♟','⤨','↩','⚡','🌀'][i]} {x}</button>)}</div><small>{desc[modes.indexOf(choice)]}</small>{choice==='Pandemonio'&&<Guide/>}
<TeamSetup max={max} format={format} manual={options.manual} change={(format,manual,seats)=>{configure({...options,format,manual,knockout:format?false:options.knockout});if(format)M(seats);if(format!==2||manual)fixedSet(false)}}/>
{format>0&&choice==='Sopravvivenza'&&<small>Vince la prima squadra che finisce tutte le carte. Punti individuali per piazzamento.</small>}<label>{practice?'Giocatori · Tu + '+(max-1)+' bot':'Giocatori'}</label><div className="row">{[2,3,4,5,6,7,8].map(x=><button key={x} disabled={format===2?![4,6,8].includes(x):format===3&&x!==6} aria-pressed={max===x} className={max===x?'active':''} onClick={()=>M(x)}>{x}</button>)}</div>
<details className="rulebox tune"><summary>Aspetto del tavolo</summary><label>Ambientazione<select aria-label="Ambientazione" value={theme} onChange={e=>themeSet(+e.target.value)}>{felt.map(([name],i)=><option key={i} value={i}>Tavolo · {name}</option>)}</select></label><TableSetup {...{cloth,setCloth}}/></details>
{<details className="rulebox tune" open={practice||undefined}><summary>Difficoltà bot</summary><TableSetup {...{difficulty,setDifficulty}}/></details>}
<details className="rulebox tune"><summary>Opzioni avanzate</summary>{!practice&&format===2&&!options.manual&&<label><input type="checkbox" checked={fixed} onChange={()=>fixedSet(!fixed)}/> Usa le coppie fisse</label>}
<label><input type="checkbox" checked={multi} onChange={()=>setMulti(!multi)}/> Più carte dello stesso numero</label><div className="checks"><label><input type="checkbox" checked={two} onChange={()=>setTwo(!two)}/> +2 su +2</label><label><input type="checkbox" checked={four} onChange={()=>setFour(!four)}/> +4 su +4</label></div>
 <div className="customRules">{[['seconds','Timer',[0,5,10,15,20,30]],['initial','Carte iniziali',[5,7,9,12]]].map(([key,title,values])=><label key={key}>{title}<select value={options[key]} onChange={e=>configure({...options,[key]:+e.target.value})}>{values.map(v=><option key={v} value={v}>{v?(v+(key==='seconds'?' s':'')):key==='seconds'?'Standard':'Nessuno'}</option>)}</select></label>)}</div>
 <div className="checks"><label><input type="checkbox" checked={auto} onChange={()=>A(!auto)}/> Rivincita automatica</label></div>
 </details>
<div className="summaryLine">{choice} · {max} giocatori · {practice?'Allenamento':open?'Pubblica':'Privata'}</div>
<button className="main" disabled={working} onClick={()=>launch('create')}>{working?'Creazione…':practice?'Inizia allenamento →':'Crea stanza →'}</button>
</>:<>
<nav aria-label="Home">{['Gioca','Hall of Shame','Negozio'].map(k=><button key={k} aria-pressed={hub===k} onClick={()=>{if(k==="Hall of Shame"){D(k);send("career")}else go(k)}}>{k}</button>)}</nav>
{hub==='Gioca'?<>
<h2>Giochiamo?</h2>
<button className="main newRoom" onClick={()=>navigate('Crea')}><span>＋</span>Crea una stanza<b>→</b></button>
<button className="speedJoin" disabled={working} onClick={()=>launch('quick')}>⚡ Partita rapida <small>Pubblica</small></button>
<button className="browseRooms"  onClick={()=>{send('home');D('Stanze pubbliche')}}>Stanze pubbliche <b>{h.rooms?.length||0}</b><span>›</span></button>
<button className="trainingLink" onClick={()=>navigate('Allenamento')}>🤖 Allenamento con bot <span>›</span></button>
<div className="divider">Codice di invito · 8 caratteri</div>
<form className="inviteCode" onSubmit={e=>{e.preventDefault();launch('join')}}>
<input aria-label="Codice stanza" value={id} autoComplete="off" placeholder="Codice stanza" title="8 caratteri" onChange={e=>I(e.target.value.split('#').pop().toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,8))}/>
<button disabled={working||id.length!==8}>Entra</button></form>
<button className="watchRoom" disabled={working||id.length!==8} onClick={()=>launch('watch')}>Entra come spettatore</button>
</>:<><h2>Negozio</h2><Collections open={D}/></>}
<div className="rewardDock"><div className="winterShortcuts"><button className="wheelShortcut" onClick={()=>{D('Ruota giornaliera');send('career')}}><span aria-hidden="true">✷</span> Ruota giornaliera</button><button className="passOpen frostPass"  onClick={()=>{send('home');D('Winter Pass')}}>❄ Winter Pass <b>LV {h.account?.winter?.level||0} / 30</b></button></div></div></>}
</section></main>:
<div className="layout"><section className={'board felt'+(r.theme||0)+(prefs.lite?' liteBoard':prefs.effects?'':' noEffects')} style={{'--cloth':clothColors[r.cloth]||'#'+felt[r.theme||0][1].toString(16).padStart(6,'0')}}>
{r.phase==='teams'?<Teams r={r} send={send}/>:r.phase==='wait'?<div className="panel lobby"><label>{r.open?'Pubblica':'Privata'} · {formatTitle(r)} {r.manual?'· Scelta manuale':''} </label>{r.practice?<h2>Allenamento</h2>:<h2>{r.id} <button onClick={copy}>Copia invito</button></h2>}<small>{[r.multi&&'Numeri multipli',r.two&&'+2 su +2',r.four&&'+4 su +4'].filter(Boolean).join(' · ')}</small><small>{r.initial||7} carte · {r.seconds||(r.choice==='Veloce'?5:15)} s</small><p>Giocatori {n} / {r.max}</p>{r.players.map((x,i)=><div className="line" key={i}>{x.bot?'🤖':<Avatar value={x.avatar}/>} {x.name} {mine===i?' · Tu':''}{kickButton(x,i)}</div>)}{r.host?<><div className="grid">{modes.map(m=>teamChoice(m)||r.knockout&&['Random','Squadre','Sopravvivenza'].includes(m)?null:<button key={m} className={r.choice===m||m==='HARD'&&hardMode(r.choice)?'active':''} onClick={()=>{if(m!=='HARD'||!hardMode(r.choice))send('setMode',{mode:m})}}>{m}</button>)}</div> {!r.knockout&&<TeamSetup max={r.max} format={r.format??(teamGame(r)?r.trios?3:2:0)} manual={r.manual} count={n} change={(format,manual,seats)=>send('teamSetup',{format,manual,seats})}/>}{!r.practice&&<div className="row"><button disabled={n===r.max} onClick={()=>send('bot')}>+ Aggiungi bot</button></div>}<button disabled={n<2||teamGame(r)&&(r.format?n!==r.max:r.trios?n!==6:n<4||n%2!==0)||r.knockout&&![2,4,8].includes(n)} className="main" onClick={()=>send('start')}>{teamGame(r)?r.manual?'Forma le squadre':'Sorteggia squadre':'Inizia partita'}</button></>:<p>In attesa dell'host…</p>}</div>:
<><div className={n>5?'arena packed':'arena'}><Scene key={prefs.lite?1:0} theme={r.theme||0} cloth={clothColors[r.cloth]} lite={prefs.lite} seated={!!me} players={actors} inspect={showPlayer}/>{!prefs.lite&&<Pattern table/>}{!prefs.lite&&prefs.effects&&r.phase==='play'&&<TableFX r={r} mine={mine} colors={colors} seconds={left}/>}
 {hit&&hit.count>=4&&<div className="heavyHit"  key={hit.at}><b>+{hit.count}</b> {hit.name===me?.name?'Tu':hit.name}</div>}{r.players.map((x,i)=>{let j=(i-Math.max(0,mine)+n)%n,a=j*2*Math.PI/n,show=r.shout===i&&time-r.sound<3000&&r.phase==='play'
if(i===mine)return null;return <div role="button" tabIndex={0} aria-label={'Profilo '+x.name} onClick={()=>showPlayer(x)} onKeyDown={e=>{if(e.key==='Enter')showPlayer(x)}} className={'seat '+(!j?'self':'')+(j&&Math.cos(a)<-.58?' highSeat ':'')+(show&&mine!==i?' shouting':'')} key={i} style={{left:j?50-(n>5?42:39)*Math.sin(a)+'%':'10%',top:j?(n>5?38+27*Math.cos(a):52-12+29*Math.cos(a))+'%':'72%'}}>
{!show&&speech(x.name,j&&Math.cos(a)<-.58?'':!j||Math.sin(a)>.65?'leftEdge':Math.sin(a)<-.65?'rightEdge':'')}
<div className={(x.extras?.run>=2?'plate streak frame':'plate frame')+(x.extras?.frame||0)+' '+(r.turn===i?'lit':'')}><strong>{i===mine?'Tu':x.name}{x.extras?.run>=2?' 🔥'+x.extras.run:''}</strong>{!!x.extras?.title&&<small className="nameTitle">{titles[x.extras.title]?.[0]}</small>}<span>{x.idle?'In tribuna':x.out?(r.standings.findIndex(y=>y.name===x.name)+1)+'° · +'+r.standings.find(y=>y.name===x.name)?.points+' pt':x.count+(x.count===1?' carta':' carte')}{teamGame(r)?' · '+(r.teamNames?.[x.team]||'S'+(x.team+1)):''}</span></div>
{show&&i!==mine&&<b className={'yell call'+x.extras?.call} key={r.sound}>ULTIMA!</b>}</div>})}
</div>
{mine>=0&&r.shout===mine&&time-r.sound<3000&&r.phase==='play'&&<b key={r.sound} className={'yell local call'+me?.extras?.call}>ULTIMA!</b>}
 {me&&!me.idle&&r.phase==='play'&&<div className="reactDock" onKeyDown={e=>{if(e.key==='Escape')reveal(false)}} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))reveal(false)}}>
 <button aria-expanded={reactOpen} aria-label="Reazioni rapide" onClick={()=>reveal(!reactOpen)}>😊</button>
 {reactOpen&&<div>{reactions.map(emoji=><button key={emoji} onMouseDown={e=>e.preventDefault()} onClick={()=>{reveal(false);send('react',{emoji})}}>{emoji}</button>)}</div>}</div>}
<div className="matchinfo"><details className="moves" open><summary>💬 Mosse {r.startedAt&&['play','done'].includes(r.phase)&&<time className="matchClock" title="Durata partita" aria-label="Durata partita">⏱ {String(Math.floor(elapsed/60)).padStart(2,'0')}:{String(elapsed%60).padStart(2,'0')}</time>}</summary><div>{[...(r.history||[])].reverse().map((msg,i)=><p key={i}>{msg}</p>)}</div></details>

{r.phase==='play'&&<div className={'turnbar'+(turn?' mine':'')}>
 <div className="turnway"><b>{r.dir===1?'↻':'↺'}</b>{r.dir===1?'Orario':'Antiorario'}</div>
 <div className="turnname"><small>{formatTitle(r)}{r.debt?' · Pesca '+r.debt:''}</small><strong>{turn?'Tocca a te':'Turno di '+r.players[r.turn].name}</strong></div>
 <b className={'seconds'+(left<=3?' urgent':'')} style={{'--remaining':Math.min(100,Math.max(0,(r.end-time)/(r.players[r.turn]?.bot?14.5:r.seconds?r.seconds*10:r.mode==='Veloce'?50:150)))+'%'}}><span>{left}s</span></b>
 {(prefs.colorAid||r.tops[0].c===5)&&<b className="activeHue" style={{'--hue':colors[r.tops[0].color??r.tops[0].c]}}>{names[r.tops[0].color??r.tops[0].c]}</b>}
</div>}
{r.phase==='play'&&r.mode==='Pandemonio'&&<>
{r.frozen>0&&<b className="iceNotice">❄ Solo numeri · {r.frozen} turni</b>}
{r.players.filter(x=>x.shown).map(x=><div key={x.name} className="exposed"><b>👁 {x.name}</b><div>{sortedHand(x.shown).map(c=><Card key={c.index} card={c} aid={aid} disabled/>)}</div></div>)}
</>}
</div><div className="center" style={motion}>
{r.last?.k===0&&r.last.seq===r.seq&&['+4','+7','+10'].includes(r.tops[0].v)&&<div key={r.seq} className={'power p'+r.tops[0].v.slice(1)}>{r.tops[0].v}{Array.from({length:12},(_,i)=><i key={i} style={{'--angle':i*30+'deg'}}>{({'+4':'✦','+7':'ϟ','+10':'◆'})[r.tops[0].v]}</i>)}</div>}
<svg key={r.dir} className="orbitArrows" viewBox="0 0 320 180" aria-hidden="true"><g transform={r.dir===1?'':'translate(320 0) scale(-1 1)'}>{[0,180].map(a=><g key={a} transform={'rotate('+a+' 160 90)'}><path d="M259 38Q318 84 272 134" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round"/><path d="M259 148L269 115L292 135Z" fill="currentColor"/></g>)}</g></svg>
{r.last?.draw&&r.last.seq===r.seq&&<i key={r.seq} className="drawflight" style={{background:backs[0][1],color:backs[0][2]}}>{backs[0][3]}</i>}<Card card={{c:5,v:'✦'}} on={()=>send('draw')} disabled={!turn||!!r.due||r.drawn!=null||!!sel}/><div className="discard">{(r.discard||r.tops).map((c,i,all)=>{
 const d=all.length-1-i
 return <div key={d?r.seq+'-'+d:r.seq} className={!d&&r.last?.k===0&&r.last.seq===r.seq?'fly':''} style={d?{position:'absolute',inset:0,transform:'translate('+(d%2?-1:1)*(9+d*4)+'%,'+d*3+'%) rotate('+(d%2?-1:1)*d*9+'deg)'}:{position:'relative',borderRadius:10,boxShadow:'0 0 0 4px '+colors[c.color??c.c]+(c.c===5?',0 0 24px 8px '+colors[c.color]:'')}}><Card card={c} aid={aid} disabled/></div>
})}</div></div>
{me?.out&&!me.idle&&r.phase==='play'&&<div className="afterdraw">Hai finito · +{r.standings.find(x=>x.name===me.name)?.points} pt · Restano {r.players.filter(x=>!x.out).length}</div>}
{turn&&me?.count===1&&special(r.hand[0]?.v)&&<div className="afterdraw">Non puoi chiudere con una speciale. Pesca.</div>}

 {me&&!me.out&&<><Back avatar={me.avatar}/>{liveEmoji(me)&&<span key={me.reaction.at} className="emojiPop ownPop">{me.reaction.emoji}</span>}{hit?.name===me.name&&<span key={hit.at} className="ouch ownOuch">😵</span>}{speech(me.name,"ownSpeech")}<small className={(me.extras?.run>=2?'mycount streak frame':'mycount frame')+me.extras?.frame}>Tu {me.extras?.run>=2?'🔥'+me.extras.run:''} {me.extras?.title?'· '+titles[me.extras.title][0]:''} · {me.count} {me.count===1?'carta':'carte'} {teamGame(r)?'· '+(r.teamNames?.[me.team]||'S'+(me.team+1)):''} </small>
{turn&&batch.length>0&&<div className="afterdraw groupplay"><button onClick={()=>B([])}>×</button> Scegli in ordine <button onClick={()=>send('play',{k:0,j:batch[0],also:batch.slice(1)})}>Gioca ({batch.length})</button></div>}
<div ref={rack} className={'hand rack '+(aid?'accessibleHand ':'')+(turn?'pulse ':'')+(me.count>=10?'stacked':'')} aria-label="Le tue carte">
{splitHand(sortedHand(r.hand)).map((row,line)=><div className="tier" key={line} style={{'--n':row.length}}>
{row.map((c,i)=>{
 const j=c.index
 const chosen=batch.includes(j)
 return <Card key={j} aid={aid} fresh={r.drawn===j} order={batch.indexOf(j)+1} card={c} style={{translate:chosen?'0 -10%':undefined,outline:chosen?'3px solid gold':undefined,transform:'rotate('+((i-(row.length-1)/2)*(me.count>=10?0:2))+'deg)'}} disabled={!turn||!!r.due||!!sel||(batch.length?!chosen&&!compatible(r,[...batch.map(i=>r.hand[i]),c]):!valid(c,j))} on={()=>select(j)}/>
})}</div>)}</div><div className="handButtons">{turn&&r.mode==='Vendetta'&&r.debt>0&&!r.due&&<button className="passTurn" onClick={()=>send('revenge')}>↩ Restituisci +{r.debt}</button>}{turn&&r.drawn!=null&&!sel&&!batch.length&&!r.due&&<button className="passTurn" onClick={()=>send('pass')}>Passa →</button>}<button className="call"  disabled={!r.due||me.called} onClick={()=>send('call')}>ULTIMA!{r.due>0&&<small> {Math.max(0,Math.ceil((r.due-time)/1000))}s</small>}</button></div></>}
{sel&&turn&&sel.color!=null&&<div className="palette" role="dialog" aria-label="Mani Scoperte"><div><strong>👁 Di chi vuoi mostrare le carte?</strong>{r.players.map((x,i)=>i!==mine&&!x.out&&<button key={x.name} onClick={()=>move(sel.j,0,sel.color,x.name)}>{x.name} · {x.count}</button>)}<button onClick={()=>S(null)}>Annulla</button></div></div>}
{sel&&turn&&sel.color==null&&<div className="palette" role="dialog" aria-label="Scegli il colore"><div><strong>{powers[r.hand[sel.j]?.v]&&<>{r.hand[sel.j].v} · {powers[r.hand[sel.j].v][1]}<br/></>}Scegli il colore</strong>{colors.slice(0,5).map((c,i)=><button key={c} style={{borderColor:c}} onClick={()=>move(sel.j,0,i)}><i style={{background:c}}/>{names[i]}</button>)}<button onClick={()=>S(null)}>Annulla</button></div></div>}
{r.phase==='done'&&<div className="victory"> {prefs.effects&&!prefs.lite&&<Celebration type={r.players.find(x=>r.winners.includes(x.name)&&x.extras?.fx)?.extras.fx}/>}
 <div className="victors">{r.players.map((x,i)=>r.winners.includes(x.name)&&<VictoryPose key={x.name} avatar={x.avatar} index={i} type={x.extras?.fx} still={prefs.lite||!prefs.effects}/>)}</div><label>{r.practice?'Allenamento · Nessun risultato salvato':'Fine mano'}</label> {r.standings?.length?<div className="places"><h2>Sopravvivenza</h2>{teamGame(r)&&<b>Vince {r.teamNames[r.players.find(x=>r.winners.includes(x.name)).team]}</b>}{r.standings.map(({name,points},j)=><div key={j}><b>{j+1}° {name}</b><span>{points?'+'+points+' pt':'Ha perso · 0 pt'}</span></div>)}</div>:<>{teamGame(r)&&<label>{r.teamNames?.[r.players.find(x=>r.winners.includes(x.name))?.team]}</label>}<h2>{r.winners.join(' e ')}</h2><strong data-text={r.winners.length>1?'HANNO VINTO!':'HA VINTO!'}>{r.winners.length>1?'HANNO VINTO!':'HA VINTO!'}</strong></>}<Report r={r}/>{r.reward&&<div className="earn">{r.reward.winterTokens>0&&<b>❄ +{r.reward.winterTokens} token</b>}{r.reward.base>0&&<b>+{r.reward.base} 🪙 Vittoria </b>}{r.reward.bonus>0&&<b>+{r.reward.bonus} 🪙 Sfide · {r.reward.completed.join(' · ')}</b>}</div>}{r.end?<p>Si riparte tra {left}s</p>:r.host&&<button className="main" onClick={()=>send('start')}>Rigioca</button>}{r.host&&<button className="changeMode" onClick={()=>send('newGame')}>Nuova partita · Cambia modalità</button>}</div>}</>}
</section><button className="mobile" aria-label={chat?"Chiudi chat":"Apri chat"} aria-expanded={chat} onMouseDown={e=>{if(chat)e.preventDefault()}} onClick={toggleChat}>💬{!!missed&&<span>{missed>99?"99+":missed}</span>}</button><aside ref={chatPanel} className={chat?'show':''}>{teamChat&&me?<><div className="chatTabs"><button aria-pressed={!globalTab} onClick={()=>switchChat(false)}>🔒 Squadra{unread==='team'?' •':''}</button><button aria-pressed={globalTab} onClick={()=>switchChat(true)}>Globale{unread==='global'?' •':''}</button></div><small>{globalTab?'Tutto il tavolo':r.teamNames?.[me.team]}</small></>:<h3>Chat globale</h3>}<div ref={log} className="log">{rows.map((s,i)=>s.divider?<div className="matchBreak" key={i}>Fine partita {s.divider}</div>:<p key={i} className={me?.name===s.name?'mymsg':''}><time>{s.sent!=null?new Date(s.sent).toLocaleTimeString('it-IT',{timeZone:'Europe/Rome',hour:'2-digit',minute:'2-digit'}):''}</time><strong style={{color:chatColors[s.color]}}>{s.name}</strong><br/>{s.msg}</p>)}</div>{me?<><div className="row">{['👏','😂','🔥','😭','😎'].map(x=><button key={x} onClick={()=>send('chat',{msg:x})}>{x}</button>)}</div><form onSubmit={e=>{e.preventDefault();if(msg.trim())send('chat',{msg});Q('')}}><input value={msg} maxLength={140} onChange={e=>Q(e.target.value)} placeholder={teamChat&&!globalTab?"Alla squadra…":"A tutti…"}/><button>➤</button></form></>:<p>Modalità spettatore</p>}</aside></div>}
{modal&&<div className="veil" onClick={()=>D('')}><section key={modal} className={'panel dialogBody '+(modal==='Hall of Shame'?'miniShame':modal==='Winter Pass'?'widePass':modal==='Guardaroba'?'wideStudio':collections.includes(modal)?'wideShop':'')} onClick={e=>e.stopPropagation()}><div className="dialogHead"><h2>{collections.includes(modal)?'Negozio':modal}</h2>{collections.includes(modal)&&<strong className="marketCoins">🪙 {h.account?.coins}</strong>}<button aria-label="Chiudi" onClick={()=>D('')}>×</button></div>
{modal==='Impostazioni'?<>{r?.host&&n>1&&<><h3>Gestisci giocatori</h3>{r.players.map((x,i)=>i!==mine&&<div className="line" key={x.name}>{x.name}{kickButton(x,i)}</div>)}</>}<Settings prefs={prefs} set={savePrefs}/></>:modal==='Giocatore'?<Opponent player={opponent}/>:modal==='Winter Pass'?h.account&&<WinterPass h={h} open={D}/>:['Hall of Shame','Ruota giornaliera','Profilo','Stili'].includes(modal)?<Career key={modal} section={modal} h={h} send={send} open={D}/>:modal==='Animazioni di vittoria'?<><button className="tryGift" onClick={()=>D('Negozio')}>← Negozio classico</button><Club h={h} send={send} start={4}/></>:modal==='Le mie squadre'?<Club h={h} send={send} start={1}/>:modal==='Guardaroba'?h.account&&<Studio h={h} send={send} open={D}/>:collections.includes(modal)?<Market current={collections.indexOf(modal)} open={D} h={h} send={send}/>:modal==='Sfide'?<Store h={h} send={send} challenges/>:modal==='Regole'?<RuleBook/>:modal==='Classifica'?<>{ranks}{points==='pairs'&&<p>Vittorie a coppie · Solo partite tra persone.</p>}{points===true&&<><h3>I tuoi punti · {h.stats?.points||0} pt</h3><p>Primo posto +3 · Altri classificati +1 · Ultimo 0</p></>}<Rank rows={points==='pairs'?h.teams:points?h.survival:h.rank}/></>: h.rooms?.length?h.rooms.map(x=><div key={x.id}><p>{x.name} · {x.mode} · {x.count}/{x.max}</p>{x.phase==='wait'&&<button onClick={()=>send('join',{id:x.id})}>Entra</button>}<button onClick={()=>send('watch',{id:x.id})}>Osserva</button></div>):'Nessuna stanza aperta.'}</section></div>}
{err&&<div className="toast">{err}</div>}</>}

function RuleBook(){
 const [tab,set]=useState(0)
 const pages=[
 [['🎯','Come si vince','Finisci le carte con un numero. Una carta speciale non può essere l’ultima.'],['🃏','Il tuo turno','Abbina colore, numero o simbolo alla carta sul tavolo. Se la stanza lo consente, seleziona più numeri uguali, anche dello stesso colore.'],['👇','Pesca o gioca','Puoi pescare anche con una mossa disponibile. Gioca la carta pescata se compatibile oppure passa. Puoi unire i numeri uguali se la regola è attiva.'],['⏱','Chiama ULTIMA!','Con una carta, o due numeri uguali giocabili insieme, premi ULTIMA! entro 2 secondi. Se dimentichi la chiamata peschi 3 carte.']],
 [['↺','Cambio giro','Inverte il senso di gioco. Segui le frecce sul tavolo.'],['⊘','Salta turno','Il prossimo giocatore salta il turno.'],['🌈','Cambio colore','Scegli il colore che deve seguire il prossimo giocatore.'],['+2','Penalità','Il prossimo giocatore pesca due carte e perde il turno.'],['+4','Cambio colore e penalità','Giocalo se non hai il colore attivo. Scegli il nuovo colore e fai pescare quattro carte.'],['⚡','Rispondere','Se la stanza consente di accumulare, rispondi con lo stesso valore o pesca il totale. In HARD puoi rispondere a +7 solo con +7 e a +10 solo con +10.']],
 [['🤝','In squadra','Scegli coppie o terzetti nelle impostazioni della stanza. Formale a mano o a sorte. Basta che un compagno finisca le carte. In Sopravvivenza deve finire tutta la squadra.'],...modes.flatMap((m,i)=>[2,5].includes(i)?[]:[[['🎲','⏱','','🏝','🔥','','🎲','↩','🌪','💥'][i],m,desc[i]]])]
 ]
 return <section className="manual"><div className="filters">{['Come si gioca','Carte','Modalità'].map((l,i)=><button key={l} className={tab===i?'active':''} onClick={()=>set(i)}>{l}</button>)}</div>{pages[tab].map(([icon,title,body],i)=><article key={title} style={{'--h':(205+i*59)%360}}><i>{icon}</i><div><b>{title}</b><p>{body}</p></div></article>)}{tab===2&&<Guide/>}</section>
}
