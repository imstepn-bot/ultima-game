import {CreatureShop} from './Blocks'
import Back from './Back'
import {useState} from 'react'
import {catalog,dress,slots,previewHair,equipment,ornaments,racingTeams} from './shop'
import {wardrobe,styles} from './look'
import Player from './Player'
export default function Store({h,send,challenges,closet,open,skins=false,racing=false}){
 const [preview,P]=useState(false)
 const [mobs,M]=useState(racing?'gp':skins),[group,W]=useState(0),[kit,K]=useState(false)
 const [cut,C]=useState(''),[dye,D]=useState(''),[hide,H]=useState(true)
 const [tab,T]=useState(0),[gender,G]=useState(h.avatar?.[4]||0),[owned,O]=useState(!!closet),[back,flip]=useState(false),[busy,B]=useState(false)
 const w=h.account
 if(!w)return <p>Caricamento…</p>
 const both=wardrobe(h.avatars),base=both[4]===gender?both:both.slice(10)
 const classic={...w.gear,[gender+'-4']:null}
 if(tab!==2){delete classic[gender+'-8'];delete classic[gender+'-11']}
 if(tab===2)delete classic[gender+'-9']
 const look=dress(base,classic)
 return <div className="store"><div className="funds"><b>🪙 {w.coins}</b> +50 per vittoria</div>
 {challenges?<><p>Premi automatici a fine partita. Rinnovo a mezzanotte, ora italiana.</p>{w.challenges.map((list,i)=><div key={i}><h3>{['Giornaliere','Settimanali · da lunedì','Mensili · dal primo'][i]}</h3>{list.map(x=><div className="quest" key={x.title}><b>{x.title}</b><span>{x.value===x.target?'✓ +': '+'}{x.price} 🪙</span><progress max={x.target} value={x.value}/><small>{x.value} / {x.target}</small></div>)}</div>)}</>:<>
 {!mobs&&!preview&&<div className="shopTools"><button onClick={()=>open('Animazioni di vittoria')}>✦ Animazioni di vittoria</button><button onClick={()=>{open('Stili');send('career')}}>Cornici e stili</button></div>}
 <button className="tryGift" onClick={()=>{if(!preview)send('recipients');P(!preview)}}>{preview?'← Torna al catalogo':'🎁 Anteprima e regali'}</button>
 {preview?<Boutique h={h} send={send} base={both} start={mobs==='gp'?3:mobs?2:gender}/>:<>
 <div className="filters skinTabs"><button aria-pressed={!mobs} onClick={()=>{M(false);O(false)}}>Classici</button><button aria-pressed={mobs===true} onClick={()=>{M(true);O(false)}}>Minecraft</button><button aria-pressed={mobs==='gp'} onClick={()=>M('gp')}>Formula 1</button></div>
 {mobs==='gp'?<Paddock base={both} w={w} send={send}/>:mobs?<><div className="filters skinTabs"><button aria-pressed={!kit} onClick={()=>K(false)}>Skin · 68</button><button aria-pressed={kit} onClick={()=>K(true)}>Equipaggiamento</button></div>
 {kit?<Kit w={w} base={both} send={send} busy={busy} B={B}/>:<CreatureShop customize={()=>K(true)} w={w} send={send} gender={both[4]} busy={busy} B={B} owned={owned} O={O} group={group} W={W}/>}</>:<>
 <div className="filters">{['Ragazzo','Ragazza'].map((l,i)=><button key={i} className={gender===i?'active':''} onClick={()=>{G(i);C('');D('')}}>{l}</button>)}{closet?<button onClick={()=>open('Negozio')}>Negozio</button>:<button className={owned?'active':''} onClick={()=>O(!owned)}>I miei</button>}</div>
 {closet&&<><div className="fitting"><button className="mirror" onClick={()=>flip(!back)}>{back?<Back avatar={look}/>:<Player portrait avatar={look}/>}↻ {back?'Di fronte':'Di spalle'}</button>
 <div>{slots.slice(0,4).map((l,i)=>{
 const item=catalog.find(x=>x.id===look[10+i])
 return <div key={i}><button className={i===tab?'active':''} onClick={()=>T(i)}><small>{l}</small>{item?.name||'Base'}</button>{item&&<button disabled={busy} aria-label={'Rimuovi '+item.name} onClick={async()=>{B(true);try{await send('remove',{item:item.id})}finally{B(false)}}}>×</button>}</div>})}</div></div>
 <button className="baseEdit" onClick={()=>location.href='/profilo'}>Modifica nome utente e avatar →</button></>}
 <div className="filters categories">{slots.slice(0,4).map((l,i)=><button key={i} className={tab===i?'active':''} onClick={()=>T(i)}>{l}</button>)}</div>
 {closet?<p>{gender===h.avatar?.[4]?'Personaggio attivo':'Anteprima del secondo personaggio'} · Le modifiche si salvano subito. Rimuovi un articolo per vedere lo stile base.</p>:<p>Ogni acquisto viene indossato subito. Puoi rimuoverlo senza perderlo. Cambia personaggio dal Guardaroba.</p>}
 {(tab===1||tab===3)&&<div className="tryHair">
 <label>{tab===1?'Prova le tinte sul taglio':'Prova i tagli con la tinta'}
 <select value={tab===1?cut:dye} onChange={e=>tab===1?C(e.target.value):D(e.target.value)}>
 <option value="">Come indossato</option>
 <optgroup label="Base">{(tab===1?styles[gender][6]:['Nero','Castano','Biondo','Ramato','Viola','Rosa','Argento','Blu']).map((name,i)=><option key={i} value={'base-'+i}>{name}</option>)}</optgroup>
 <optgroup label="Negozio">{catalog.filter(x=>!x.level&&!x.wheel&&x.g===gender&&x.slot===(tab===1?3:1)).map(x=><option key={x.id} value={x.id}>{x.name}{w.owned.includes(x.id)?' ✓':''}</option>)}</optgroup>
 </select></label>
 <label><input type="checkbox" checked={hide} onChange={()=>H(!hide)}/> Nascondi accessori in anteprima</label>
 <small>Prova gratis. Una tinta vale per tutti i tagli del personaggio. Il prezzo si riferisce solo all’articolo nella scheda.</small></div>}
 {owned&&!catalog.some(x=>!x.level&&!x.wheel&&x.g===gender&&x.slot===tab&&w.owned.includes(x.id))&&<p>Ancora nessun acquisto in questa categoria.</p>}
 {slots.slice(0,4).map((label,i)=>{
 if(tab!==i)return null
 const items=catalog.filter(x=>!x.level&&!x.wheel&&x.g===gender&&x.slot===i&&(!owned||w.owned.includes(x.id))).sort((a,b)=>a.price-b.price)
 return items.length?<div key={i}><h3>{label}</h3><div className="goods">{items.map(x=>{
 const mob=i===0&&gender===both[4]&&w.gear[gender+'-4']?.startsWith('mob-'),key=gender+'-'+(mob?12:i),on=w.gear[key]===x.id,has=w.owned.includes(x.id)
 return <div key={x.id} data-tier={x.price>=500?"Epico":x.price>=250?"Raro":"Comune"} style={{'--tint':x.color}}><Player portrait avatar={i===1||i===3?previewHair(base,classic,i===1?cut:x.id,i===1?x.id:dye,hide):dress(base,{...(mob?w.gear:classic),[key]:x.id})}/><b>{x.name}</b>{i===1&&<i className="dye" style={{background:'linear-gradient(100deg,'+x.color+','+(x.accent||x.color)+')'}}/>}
 <button disabled={busy||(!has&&w.coins<x.price)} onClick={async()=>{B(true);try{await send(on?'remove':has?'equip':'buy',{item:x.id,mob})}finally{B(false)}}}>{on?'✓ Rimuovi':has?'Indossa':(w.coins<x.price?'🔒 ':'Compra ')+x.price+' 🪙'}</button></div>
 })}</div></div>:null})}</>}</>}</>}
 </div>
}

function Kit({w,base,send,busy,B}){
 const [normal,N]=useState(false)
 const g=base[4],skin=w.gear[g+'-4']?.startsWith('mob-')&&w.gear[g+'-4'],mob=!!skin&&!normal
 const display=mob?w.gear:{...w.gear,[g+'-4']:null}
 const [rear,R]=useState(false)
 const items=mob?ornaments(g,w):equipment
 async function apply(a,item){
  B(true)
  try{await send(a,{item,mob:mob&&item!==skin})}finally{B(false)}
 }
 return <div className="bestiary">
 {skin&&<div className="filters"><button className={mob?'active':''} onClick={()=>N(false)}>Testa della skin</button><button className={!mob?'active':''} onClick={()=>N(true)}>Avatar normale</button></div>}
 <div className="mobMaker">
 {rear?<Back preview avatar={dress(base,display)}/>:<Player portrait avatar={dress(base,display)}/>}
 <div><b>{mob?'Accessorio testa':'Equipaggiamento avatar'}</b>
 <p>{mob?'Scegli un solo accessorio. Gli accessori classici di base sono gratuiti.':'Combina casco, corazza e occhiali. Gli acquisti valgono per entrambi i personaggi.'}</p>
 <button onClick={()=>R(!rear)}>{rear?'Fronte':'Retro'}</button>
 {mob&&<button disabled={busy} onClick={()=>apply('remove',skin)}>Rimuovi skin</button>}
 </div></div>
 {skin&&!mob&&<p>Se indossi un oggetto qui, torni al personaggio normale.</p>}
 <div className="goods">{items.map(x=>{
 const key=g+'-'+(mob?12:x.slot),has=x.classic||w.owned.includes(x.id),on=w.gear[key]===x.id
 const avatar=dress(base,{...display,[key]:x.id})
 return <div key={x.id} data-tier={x.price>=500?"Epico":x.price>=250?"Raro":"Comune"} style={{'--tint':x.kind?.startsWith('gold')?'#ffd455':'#36eccb'}}>
 <Player portrait avatar={avatar}/><b>{x.name}</b><small>{x.classic?'Classico · Gratis':slots[mob?12:x.slot]}</small>
 <button disabled={busy||(!has&&w.coins<x.price)} onClick={()=>apply(on?'remove':has?'equip':'buy',x.id)}>{on?'✓ Rimuovi':has?'Indossa':(w.coins<x.price?'🔒 ':'Compra ')+x.price+' 🪙'}</button></div>
 })}</div></div>
}

function Paddock({base,w,send}){
 const [side,S]=useState(0),[busy,B]=useState(false),[owned,O]=useState(false)
 const key=base[4]+'-4'
 return <div className="bestiary">
 <h3>🏁 Formula 1 · Collezione 2026</h3>
 <small>Casco e tuta in una skin intera. Un acquisto per entrambi i personaggi.</small>
 <div className="filters">{['Fronte','Al tavolo','Retro'].map((l,i)=><button key={l} aria-pressed={side===i} onClick={()=>S(i)}>{l}</button>)}<button aria-pressed={owned} onClick={()=>O(!owned)}>Le mie</button></div>
 {owned&&!racingTeams.some(x=>w.owned.includes(x.id))&&<p>Non hai ancora acquistato skin Formula 1.</p>}
 <div className="goods">{racingTeams.filter(x=>!owned||w.owned.includes(x.id)).map(x=>{
 const has=w.owned.includes(x.id),on=w.gear[key]===x.id,a=dress(base,{[key]:x.id})
 return <div key={x.id} data-tier={x.price>=500?"Epico":x.price>=250?"Raro":"Comune"} style={{'--tint':x.trim}}>
 {side===2?<Back preview avatar={a}/>:<Player portrait={!side} avatar={a}/>}
 <b>{x.name}</b>
 <button disabled={busy||(!has&&w.coins<x.price)} onClick={async()=>{B(true);try{await send(on?'remove':has?'equip':'buy',{item:x.id})}finally{B(false)}}}>{on?'✓ Rimuovi':has?'Indossa':(w.coins<x.price?'🔒 ':'Compra ')+x.price+' 🪙'}</button>
 </div>
 })}</div></div>
}

import {wear} from './creatures'
import {putOn} from './shop'
export function Boutique({h,send,base,start}){
 const [group,G]=useState(start),[id,I]=useState(''),[to,T]=useState(''),[busy,B]=useState(false)
 const w=h.account,items=catalog.filter(x=>x.price>0&&!x.level&&!x.winter&&!x.wheel&&!x.classic&&(x.racing?3:x.creature||x.mc?2:x.g)===group)
 const x=items.find(y=>y.id===id)||items[0],g=x.g??base[4],model=g===base[4]?base:base.slice(10)
 const a=dress(model,x.creature?wear(w.gear,g,x.id):putOn(wear(w.gear,g,null),g,x,false))
 const friend=h.recipients?.find(y=>y.id===to),mine=w.owned.includes(x.id)
 async function act(give){
 if(give&&!window.confirm('Regalare '+x.name+' a '+friend.display+' per '+x.price+' monete?'))return
 B(true);try{await send(give?'gift':'buy',{item:x.id,to})}finally{B(false)}
 }
 return <div className="boutique">
 <select aria-label="Catalogo" value={group} onChange={e=>{G(+e.target.value);I('')}}>{['Ragazzo','Ragazza','Minecraft','Formula 1'].map((l,i)=><option value={i} key={i}>{l}</option>)}</select>
 <select aria-label="Articolo" value={x.id} onChange={e=>I(e.target.value)}>{items.map(y=><option key={y.id} value={y.id}>{slots[y.slot]} · {y.name} · {y.price} 🪙</option>)}</select>
 <div className="mirrors" data-tier={x.price>=500?'Epico':x.price>=250?'Raro':'Comune'}><div><Player portrait avatar={a}/>Fronte</div><div><Back preview avatar={a}/>Retro</div><div><Player count={5} avatar={a}/>Tavolo</div></div>
 <button disabled={busy||mine||w.coins<x.price} onClick={()=>act(false)}>{mine?'Già tuo':'Compra · '+x.price+' 🪙'}</button>
 <select aria-label="Amico" value={to} onChange={e=>T(e.target.value)}><option value="">{h.recipients?.length?'Scegli un amico':h.recipients?'Nessun amico confermato':'Caricamento…'}</option>{h.recipients?.map(y=><option value={y.id} key={y.id}>{y.display}</option>)}</select>
 <button disabled={!friend||busy||w.coins<x.price} onClick={()=>act(true)}>Regala · {x.price} 🪙</button></div>
}
