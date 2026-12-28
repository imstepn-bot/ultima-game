import Username from './Username'
import {catalog,dress} from '../shop'
import {chatColors} from '../look'
'use client'
import {useState,useEffect} from 'react'
import Avatar from '../Avatar'
import Player from '../Player'
import {tones,hairs,shirts,eyes,eyeColor,eyeShape,eyeValue,backgrounds,wardrobe,edit,styles} from '../look'
const fields=[
['Carnagione',tones],['Colore capelli',hairs],['Colore maglia',shirts],['Accessori',null],['Personaggio',['Ragazzo','Ragazza']],['Viso',null],['Taglio',null],['Abbigliamento',null],['Sfondo profilo',backgrounds],['Occhi',eyes]]
const tabs=[['Viso',5,0,9],['Capelli',6,1],['Vestiti',7,2],['Extra',3,8]]
const labels={0:['Porcellana','Pesca','Miele','Ambra','Bronzo','Ebano'],1:['Nero','Castano','Biondo','Ramato','Viola','Rosa','Argento','Blu'],2:['Rosso','Blu','Giallo','Verde','Viola','Bianco','Antracite','Rosa'],8:['Viola','Blu','Rosa','Verde','Notte','Arancio'],9:['Castani','Azzurri','Verdi','Viola','Ambra']}
function Editor({avatar,A,gear}){
const haircut=catalog.find(x=>x.id===gear[avatar[4]+'-3'])
const dye=catalog.find(x=>x.id===gear[avatar[4]+'-1'])
const [preview,toggle]=useState(false)
const look=preview?dress(avatar,gear):avatar
let [tab,select]=useState(0),[table,view]=useState(false)
function field(i){
let [label,base]=fields[i],choices=styles[avatar[4]][i]||base
return <div key={i} className="choice"><label>{label}</label><div className={labels[i]?'swatches':'cuts'}>{choices.map((v,j)=>{
let title=labels[i]?.[j]||v
return <button key={j} type="button" aria-label={label+' '+title} title={title} aria-pressed={(i===9?eyeColor(avatar[i]):avatar[i])===j} style={labels[i]?{backgroundColor:v}:undefined} onClick={()=>A(edit(avatar,i,i===9?eyeValue(eyeShape(avatar[i]),j):j))}>{labels[i]?(i===9?eyeColor(avatar[i]):avatar[i])===j?'✓':'':v}</button>})}</div></div>}
return <div className="studio"><div className="look">{table?<Player avatar={look}/>:<Avatar value={look}/>}<button type="button" onClick={()=>view(!table)}>{table?'Vedi profilo':'Vedi al tavolo'}</button>{Object.keys(gear).length>0&&<button type="button" onClick={()=>toggle(!preview)}>{preview?'Vedi base':'Con cosmetici'}</button>}</div>
<div className="tools">{field(4)}<div className="sections">{tabs.map(([name],j)=><button type="button" key={j} className={tab===j?'on':''} onClick={()=>select(j)}>{name}</button>)}</div>
{tabs[tab].slice(1).map(field)}{tab===1&&haircut&&<small>Taglio indossato · {haircut.name}. Rimuovilo nel Guardaroba per mostrare il taglio base.</small>}{tab===1&&dye&&<small>La tinta {dye.name} copre il colore base. Rimuovila nel Guardaroba per mostrare il colore scelto.</small>}<small>Ogni personaggio conserva il suo look. Salva per usare quello in anteprima.</small></div></div>}

import Scene from '../Scene'
export default function Profile(){
let [gear,setGear]=useState({})
let [chatcolor,setChat]=useState(0)
let [mode,M]=useState(''),[avatar,A]=useState(wardrobe()),[name,N]=useState(''),[password,P]=useState(''),[error,E]=useState(''),[busy,B]=useState(false)
async function act(action){
B(true);E('')
try{
let r=await fetch('/account',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,avatar,name,password,chatcolor})}).then(x=>x.json())
if(r.error)return E(r.error)
if(action==='me'){if(r.name){N(r.name);setGear(r.gear||{});setChat(r.chatcolor||0);A(wardrobe(r.avatar));M('save')}else M(location.search.includes('login')?'login':'register');return}
if(action!=='save')sessionStorage.removeItem('orbitRoom')
location.href=action==='logout'?'/profilo?login':'/'+location.hash
}catch{E('Connessione non riuscita. Riprova.')}finally{B(false)}}
useEffect(()=>{act('me')},[])
return <main className={mode==="login"?"profile":"profile customize"}><section className="hero"><div className="art"><Scene/></div><h1>ULTIMA</h1><b className="subbrand">CARD GAME</b><p>Il tuo posto al tavolo.</p></section>
<section className="panel">{mode&&<form className="profileform" onSubmit={e=>{e.preventDefault();act(mode)}}>
{mode==='save'?<Username name={name} onChange={N} busy={busy}/>:<div className="row">{['register','login'].map((m,i)=><button type="button" className={m===mode?'active':''} key={m} onClick={()=>{M(m);E('')}}>{i?'Accedi':'Registrati'}</button>)}</div>}
{mode!=='login'&&<><Editor avatar={avatar} A={A} gear={gear}/><label>Colore chat · <b style={{color:chatColors[chatcolor]}}>{name||'Il tuo nome'}</b></label><div className="swatches">{chatColors.map((v,i)=><button type="button" key={v} title={['Bianco','Oro','Ciano','Verde','Rosa','Lilla','Pesca','Blu'][i]} aria-pressed={i===chatcolor} style={{backgroundColor:v}} onClick={()=>setChat(i)}>{chatcolor===i?'✓':''}</button>)}</div></>}
{mode!=='save'&&<><label>Nome utente</label><input required autoComplete="username" value={name} onChange={e=>N(e.target.value)} minLength={3} maxLength={16} placeholder="3–16 caratteri"/><label>Password</label><input type="password" autoComplete={mode==='login'?'current-password':'new-password'} required value={password} onChange={e=>P(e.target.value)} minLength={8} maxLength={128} placeholder="Almeno 8 caratteri"/></>}
<p role="alert">{error}</p><button className="main" disabled={busy}>{mode==='save'?'Salva avatar':mode==='login'?'Entra':'Crea account'} →</button>
{mode==='save'&&<div className="row"><button type="button" onClick={()=>location.href='/'}>Torna al gioco</button><button type="button" onClick={()=>act('logout')}>Disconnetti</button></div>}</form>}{!mode&&(error||'Caricamento…')}</section></main>}
