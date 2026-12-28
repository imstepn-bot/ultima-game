import {useState} from 'react'
import hostile from './hostile'
import sheet from './atlas'
import {creatures} from './shop'
export default function Creature({item,back=false,playing=false}){
 const {index:i,width:w,height:h}=item
 const size=(i===2?.76:1)*(playing?151:back?161:200)/Math.max(w,h)
 const second=item.group===3,cols=second?8:6,n=second?i-36:i
 const x=n%cols*164+Math.floor((164-w)/2),y=Math.floor(n/cols)*164+Math.floor((164-h)/2)
 const bottom=playing?151:back?166:110+size*h/2
 return <svg x={110-size*w/2} y={bottom-size*h} width={size*w} height={size*h} viewBox={[x,y,w,h].join(' ')} overflow="hidden" aria-label={item.name}><image width={cols*164} height={second?656:984} href={second?hostile:sheet} style={{imageRendering:'pixelated'}}/></svg>
}
export function CreatureShop({w,send,gender,busy,B,owned,O,group,W}){
 const equipped=w.gear[gender+'-4']
 const [search,Q]=useState('')
 const query=search.trim().toLowerCase()
 const shown=creatures.filter(x=>(query?x.name.toLowerCase().includes(query):x.group===group)&&(!owned||w.owned.includes(x.id)))
 return <div className="bestiary">
 <div className="filters">{['Animali','Mostri','Boss','Mob ostili'].map((l,i)=><button key={i} aria-pressed={!query&&i===group} onClick={()=>{Q('');W(i)}}>{l}</button>)}</div>
 <input type="search" aria-label="Cerca skin" placeholder="Cerca tra le 68 skin…" value={search} onChange={e=>Q(e.target.value)}/>
 <label><input type="checkbox" checked={owned} onChange={()=>O(!owned)}/> Solo skin possedute</label>
 <small>Una skin completa vale per entrambi i personaggi. Rimuovila per tornare al tuo look.</small>
 {!shown.length&&<p>Nessuna skin trovata.</p>}
 <div className="goods">{shown.map(x=>{
 const has=w.owned.includes(x.id),on=equipped===x.id
 return <div key={x.id} style={{'--tint':['#66d47c','#946aff','#fd8b41','#db535b'][x.group]}}>
 <svg className="toon" viewBox="0 0 220 222"><Creature item={x}/></svg><b>{x.name}</b>{query&&<small>{['Animali','Mostri','Boss','Mob ostili'][x.group]}</small>}
 <button disabled={busy||(!has&&w.coins<x.price)} onClick={async()=>{B(true);try{await send(on?'remove':has?'equip':'buy',{item:x.id})}finally{B(false)}}}>{on?'✓ Rimuovi':has?'Indossa':(w.coins<x.price?'🔒 ':'Compra ')+x.price+' 🪙'}</button></div>
 })}</div></div>
}
