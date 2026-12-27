import Back from './Back'
import {useState} from 'react'
import {catalog,dress,slots} from './shop'
import {wardrobe} from './look'
import Player from './Player'
export default function Store({h,send,challenges,closet,open}){
 const [tab,T]=useState(0),[gender,G]=useState(h.avatar?.[4]||0),[owned,O]=useState(!!closet),[back,flip]=useState(false),[busy,B]=useState(false)
 const w=h.account
 if(!w)return <p>Caricamento…</p>
 const both=wardrobe(h.avatars),base=both[4]===gender?both:both.slice(10)
 const look=dress(base,w.gear)
 return <div className="store"><div className="funds"><b>🪙 {w.coins}</b> +50 per vittoria</div>
 {challenges?<><p>Premi automatici a fine partita. Rinnovo a mezzanotte, ora italiana.</p>{w.challenges.map((list,i)=><div key={i}><h3>{['Giornaliere','Settimanali · da lunedì','Mensili · dal primo'][i]}</h3>{list.map(x=><div className="quest" key={x.title}><b>{x.title}</b><span>{x.value===x.target?'✓ +': '+'}{x.price} 🪙</span><progress max={x.target} value={x.value}/><small>{x.value} / {x.target}</small></div>)}</div>)}</>:<>
 <div className="filters">{['Ragazzo','Ragazza'].map((l,i)=><button key={i} className={gender===i?'active':''} onClick={()=>G(i)}>{l}</button>)}{closet?<button onClick={()=>open('Negozio')}>Negozio</button>:<button className={owned?'active':''} onClick={()=>O(!owned)}>I miei</button>}</div>
 {closet&&<><div className="fitting"><button className="mirror" onClick={()=>flip(!back)}>{back?<Back avatar={look}/>:<Player portrait avatar={look}/>}↻ {back?'Di fronte':'Di spalle'}</button>
 <div>{slots.map((l,i)=>{
 const item=catalog.find(x=>x.id===look[10+i])
 return <div key={i}><button className={i===tab?'active':''} onClick={()=>T(i)}><small>{l}</small>{item?.name||'Base'}</button>{item&&<button disabled={busy} aria-label={'Rimuovi '+item.name} onClick={async()=>{B(true);try{await send('remove',{item:item.id})}finally{B(false)}}}>×</button>}</div>})}</div></div>
 <button className="baseEdit" onClick={()=>location.href='/profilo'}>Modifica viso, taglio e personaggio →</button></>}
 <div className="filters categories">{slots.map((l,i)=><button key={i} className={tab===i?'active':''} onClick={()=>T(i)}>{l}</button>)}</div>
 {closet?<p>{gender===h.avatar?.[4]?'Personaggio attivo':'Anteprima del secondo personaggio'} · Le modifiche si salvano subito. Rimuovi un articolo per vedere lo stile base.</p>:<p>Ogni acquisto viene indossato subito. Puoi rimuoverlo senza perderlo. Cambia personaggio dal Guardaroba.</p>}
 {owned&&!catalog.some(x=>x.g===gender&&x.slot===tab&&w.owned.includes(x.id))&&<p>Ancora nessun acquisto in questa categoria.</p>}
 {slots.map((label,i)=>{
 if(tab!==i)return null
 const items=catalog.filter(x=>x.g===gender&&x.slot===i&&(!owned||w.owned.includes(x.id))).sort((a,b)=>a.price-b.price)
 return items.length?<div key={i}><h3>{label}</h3><div className="goods">{items.map(x=>{
 const key=gender+'-'+i,on=w.gear[key]===x.id,has=w.owned.includes(x.id)
 return <div key={x.id} style={{'--tint':x.color}}><Player portrait avatar={dress(base,{...w.gear,[key]:x.id})}/><b>{x.name}</b>{i===1&&<i className="dye" style={{background:'linear-gradient(100deg,'+x.color+','+(x.accent||x.color)+')'}}/>}
 <button disabled={busy||(!has&&w.coins<x.price)} onClick={async()=>{B(true);try{await send(on?'remove':has?'equip':'buy',{item:x.id})}finally{B(false)}}}>{on?'✓ Rimuovi':has?'Indossa':(w.coins<x.price?'🔒 ':'Compra ')+x.price+' 🪙'}</button></div>
 })}</div></div>:null})}</>}
 </div>
}
