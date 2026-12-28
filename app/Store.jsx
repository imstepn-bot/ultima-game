import Back from './Back'
import {useState} from 'react'
import {catalog,dress,slots,previewHair,blocks,biomes} from './shop'
import {wardrobe,styles} from './look'
import Player from './Player'
export default function Store({h,send,challenges,closet,open}){
 const [voxel,setVoxel]=useState(false),[world,W]=useState(0),[piece,P]=useState(null)
 const [cut,C]=useState(''),[dye,D]=useState(''),[hide,H]=useState(true)
 const [tab,T]=useState(0),[gender,G]=useState(h.avatar?.[4]||0),[owned,O]=useState(!!closet),[back,flip]=useState(false),[busy,B]=useState(false)
 const w=h.account
 if(!w)return <p>Caricamento…</p>
 const both=wardrobe(h.avatars),base=both[4]===gender?both:both.slice(10)
 const look=dress(base,w.gear)
 const selection=blocks.filter(x=>x.g===gender&&x.biome===world)
 const gear={...w.gear}
 for(const x of selection)if(piece===null||piece===x.slot)gear[gender+'-'+x.slot]=x.id
 const model=dress(base,gear)
 return <div className="store"><div className="funds"><b>🪙 {w.coins}</b> +50 per vittoria</div>
 {challenges?<><p>Premi automatici a fine partita. Rinnovo a mezzanotte, ora italiana.</p>{w.challenges.map((list,i)=><div key={i}><h3>{['Giornaliere','Settimanali · da lunedì','Mensili · dal primo'][i]}</h3>{list.map(x=><div className="quest" key={x.title}><b>{x.title}</b><span>{x.value===x.target?'✓ +': '+'}{x.price} 🪙</span><progress max={x.target} value={x.value}/><small>{x.value} / {x.target}</small></div>)}</div>)}</>:<>
 <div className="filters marketTabs"><button className={!voxel?'active':''} onClick={()=>setVoxel(false)}>Classici</button><button className={voxel?'active':''} onClick={()=>setVoxel(true)}>▦ Mondi voxel</button></div>
 <div className="filters">{['Ragazzo','Ragazza'].map((l,i)=><button key={i} className={gender===i?'active':''} onClick={()=>{G(i);C('');D('')}}>{l}</button>)}{closet?<button onClick={()=>open('Negozio')}>Negozio</button>:<button className={owned?'active':''} onClick={()=>O(!owned)}>I miei</button>}</div>
 {closet&&<><div className="fitting"><button className="mirror" onClick={()=>flip(!back)}>{back?<Back avatar={look}/>:<Player portrait avatar={look}/>}↻ {back?'Di fronte':'Di spalle'}</button>
 <div>{slots.map((l,i)=>{
 const item=catalog.find(x=>x.id===look[10+i])
 return <div key={i}><button className={i===tab?'active':''} onClick={()=>T(i)}><small>{l}</small>{item?.name||'Base'}</button>{item&&<button disabled={busy} aria-label={'Rimuovi '+item.name} onClick={async()=>{B(true);try{await send('remove',{item:item.id})}finally{B(false)}}}>×</button>}</div>})}</div></div>
 <button className="baseEdit" onClick={()=>location.href='/profilo'}>Modifica nome utente e avatar →</button></>}
 {voxel?<div className="voxelShop" style={{'--mineral':selection[0].accent,'--rock':selection[0].color}}>
 <div className="filters">{biomes.map((l,i)=><button key={l} aria-pressed={i===world} onClick={()=>{W(i);P(null)}}>{l}</button>)}</div>
 <div className="blockStage">{back?<Back avatar={model}/>:<Player portrait avatar={model}/>}
 <div><small>ANTEPRIMA</small><b>{piece===null?'Set '+biomes[world]:selection.find(x=>x.slot===piece).name}</b>
 <button onClick={()=>flip(!back)}>↻ {back?'Fronte':'Retro'}</button>
 <button disabled={piece===null} onClick={()=>P(null)}>Set completo</button></div></div>
 <p>Prova i singoli pezzi sul tuo avatar. Acquistando un articolo lo indossi subito.</p>
 {owned&&!selection.some(x=>w.owned.includes(x.id))&&<p>Ancora nessun acquisto in questo set.</p>}
 {selection.filter(x=>!owned||w.owned.includes(x.id)).map(x=>{
 const key=gender+'-'+x.slot,on=w.gear[key]===x.id,has=w.owned.includes(x.id)
 return <div key={x.id} className="blockLine">
 <button className="blockTry" aria-pressed={piece===x.slot} onClick={()=>{P(x.slot);flip(false)}}><Player portrait garment={x.slot===2} avatar={dress(base,{...w.gear,[key]:x.id})}/><span><b>{x.name}</b><small>{slots[x.slot]} · {piece===x.slot?'In prova':'Prova'}</small></span></button>
 <button className="blockBuy" disabled={busy||(!has&&w.coins<x.price)} onClick={async()=>{B(true);try{await send(on?'remove':has?'equip':'buy',{item:x.id});P(null)}finally{B(false)}}}>{on?'Rimuovi':has?'Indossa':(w.coins<x.price?'🔒 ':'Compra ')+x.price+' 🪙'}</button></div>
 })}
 </div>:<>
 <div className="filters categories">{slots.slice(0,4).map((l,i)=><button key={i} className={tab===i?'active':''} onClick={()=>T(i)}>{l}</button>)}</div>
 {closet?<p>{gender===h.avatar?.[4]?'Personaggio attivo':'Anteprima del secondo personaggio'} · Le modifiche si salvano subito. Rimuovi un articolo per vedere lo stile base.</p>:<p>Ogni acquisto viene indossato subito. Puoi rimuoverlo senza perderlo. Cambia personaggio dal Guardaroba.</p>}
 {(tab===1||tab===3)&&<div className="tryHair">
 <label>{tab===1?'Prova le tinte sul taglio':'Prova i tagli con la tinta'}
 <select value={tab===1?cut:dye} onChange={e=>tab===1?C(e.target.value):D(e.target.value)}>
 <option value="">Come indossato</option>
 <optgroup label="Base">{(tab===1?styles[gender][6]:['Nero','Castano','Biondo','Ramato','Viola','Rosa','Argento','Blu']).map((name,i)=><option key={i} value={'base-'+i}>{name}</option>)}</optgroup>
 <optgroup label="Negozio">{catalog.filter(x=>!x.level&&!x.voxel&&x.g===gender&&x.slot===(tab===1?3:1)).map(x=><option key={x.id} value={x.id}>{x.name}{w.owned.includes(x.id)?' ✓':''}</option>)}</optgroup>
 </select></label>
 <label><input type="checkbox" checked={hide} onChange={()=>H(!hide)}/> Nascondi accessori in anteprima</label>
 <small>Prova gratis. Una tinta vale per tutti i tagli del personaggio. Il prezzo si riferisce solo all’articolo nella scheda.</small></div>}
 {owned&&!catalog.some(x=>!x.level&&!x.voxel&&x.g===gender&&x.slot===tab&&w.owned.includes(x.id))&&<p>Ancora nessun acquisto in questa categoria.</p>}
 {slots.map((label,i)=>{
 if(tab!==i)return null
 const items=catalog.filter(x=>!x.level&&!x.voxel&&x.g===gender&&x.slot===i&&(!owned||w.owned.includes(x.id))).sort((a,b)=>a.price-b.price)
 return items.length?<div key={i}><h3>{label}</h3><div className="goods">{items.map(x=>{
 const key=gender+'-'+i,on=w.gear[key]===x.id,has=w.owned.includes(x.id)
 return <div key={x.id} style={{'--tint':x.color}}><Player portrait avatar={i===1||i===3?previewHair(base,w.gear,i===1?cut:x.id,i===1?x.id:dye,hide):dress(base,{...w.gear,[key]:x.id})}/><b>{x.name}</b>{i===1&&<i className="dye" style={{background:'linear-gradient(100deg,'+x.color+','+(x.accent||x.color)+')'}}/>}
 <button disabled={busy||(!has&&w.coins<x.price)} onClick={async()=>{B(true);try{await send(on?'remove':has?'equip':'buy',{item:x.id})}finally{B(false)}}}>{on?'✓ Rimuovi':has?'Indossa':(w.coins<x.price?'🔒 ':'Compra ')+x.price+' 🪙'}</button></div>
 })}</div></div>:null})}</>}</>}
 </div>
}
