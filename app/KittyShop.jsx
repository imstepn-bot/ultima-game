import {useState} from 'react'
import {heroSets,heroes,kittyParts,kittySets,kitties,dress,putOn} from './shop'
import {heroSprite} from './Eternia'
import {sprite} from './KittyArt'
import Player from './Player'
import Back from './Back'
import {wear} from './creatures'
export default function KittyShop({h,send,eternia=false}){
 const list=eternia?heroes:kitties
 const [part,P]=useState(0),[busy,B]=useState(false),[side,S]=useState(0),[full,F]=useState(false)
 const w=h.account,g=h.avatar?.[4]||0
 if(!w)return <p>Caricamento…</p>
 return <div className="store hxShop">
 <div className="funds">🪙 {w.coins}</div>
 <div className="filters">{(eternia?heroSets:kittySets).map((partName,i)=><button key={i} aria-pressed={i===part} onClick={()=>P(i)}>{partName}</button>)}</div>
 <div className="filters">{['Fronte','Retro','Tavolo'].map((l,i)=><button key={i} aria-pressed={side===i} onClick={()=>S(i)}>{l}</button>)}</div>
 <label><input type="checkbox" checked={full} onChange={()=>F(!full)}/> Anteprima completo</label>
 <div className="goods">{list.filter(x=>x.hero===part).map(x=>{
 const has=w.owned.includes(x.id),on=w.gear[g+'-'+x.slot]===x.id&&!w.gear[g+'-4']
 const gear=(full?list.filter(y=>y.hero===x.hero):[x]).reduce((o,y)=>putOn(o,g,y,false),wear(w.gear,g,null))
 const a=dress(h.avatar,gear)
 return <div key={x.id} data-tier="Raro" style={{'--tint':eternia?['#61daff','#65ff83','#ffd669'][x.hero]:['#ff729c','#ffadd3','#d5aaff','#ff69bb'][x.hero]}}>
 <div className="hxPortrait">{side===1?<Back preview avatar={a}/>:<Player portrait={!side} avatar={a}/>}{x.piece!==3&&<img src={eternia?heroSprite(x):sprite(x)} alt={x.name}/>}</div>
 <b>{kittyParts[x.piece]}</b>
 <button disabled={busy||(!has&&w.coins<x.price)} onClick={async()=>{B(true);try{await send(on?'remove':has?'equip':'buy',{item:x.id})}finally{B(false)}}}>{on?'Rimuovi':has?'Indossa':x.price+' 🪙 · Compra'}</button>
 </div>
 })}</div>
 </div>
}
