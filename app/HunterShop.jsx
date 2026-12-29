import {useState} from 'react'
import {hunterParts,hunters,dress,putOn} from './shop'
import {sprite} from './HunterArt'
import Player from './Player'
import Back from './Back'
import {wear} from './creatures'
export default function HunterShop({h,send}){
 const [part,P]=useState(0),[busy,B]=useState(false),[side,S]=useState(0),[full,F]=useState(false)
 const w=h.account,g=h.avatar?.[4]||0
 if(!w)return <p>Caricamento…</p>
 return <div className="store hxShop">
 <div className="funds">🪙 {w.coins}</div>
 <div className="filters">{hunterParts.map((partName,i)=><button key={i} aria-pressed={i===part} onClick={()=>P(i)}>{partName}</button>)}</div>
 <div className="filters">{['Fronte','Retro','Tavolo'].map((l,i)=><button key={i} aria-pressed={side===i} onClick={()=>S(i)}>{l}</button>)}</div>
 <label><input type="checkbox" checked={full} onChange={()=>F(!full)}/> Anteprima completo</label>
 <div className="goods">{hunters.filter(x=>x.piece===part).map(x=>{
 const has=w.owned.includes(x.id),on=w.gear[g+'-'+x.slot]===x.id&&!w.gear[g+'-4']
 const gear=(full?hunters.filter(y=>y.hero===x.hero):[x]).reduce((o,y)=>putOn(o,g,y,false),wear(w.gear,g,null))
 const a=dress(h.avatar,gear)
 return <div key={x.id} data-tier="Raro" style={{'--tint':['#85e568','#92dfff','#ffda4b','#ff69bb'][x.hero]}}>
 <div className="hxPortrait">{side===1?<Back preview avatar={a}/>:<Player portrait={!side} avatar={a}/>}{part!==3&&<img src={sprite(x)} alt={x.name}/>}</div>
 <b>{x.name.split(' · ')[0]}</b>{part===3&&<small style={{color:'var(--tint)'}}>{x.name.split(' · ')[1]}</small>}
 <button disabled={busy||(!has&&w.coins<x.price)} onClick={async()=>{B(true);try{await send(on?'remove':has?'equip':'buy',{item:x.id})}finally{B(false)}}}>{on?'Rimuovi':has?'Indossa':x.price+' 🪙 · Compra'}</button>
 </div>
 })}</div>
 </div>
}
