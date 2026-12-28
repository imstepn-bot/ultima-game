import {useState} from 'react'
import {closetGroup,styles,wardrobe,edit,hairs,fabricNames,shirts,tones,eyes,backgrounds} from './look'
import {dress,catalog,relics} from './shop'
import {missions} from './game/season'
import Player from './Player'
import Back from './Back'
const fields=[[6,'Tagli',3],[1,'Tinte',1,hairs],[5,'Visi'],[7,'Abiti',2],[2,'Tessuti',2,shirts],[3,'Accessori',0],[0,'Pelle',null,tones],[9,'Occhi',null,eyes],[8,'Sfondi',null,backgrounds]]
const rarity=l=>l===30?'Celestiale':[8,15,20,25,28,29].includes(l)?'Mitico':l>=6?'Leggendario':l>=3?'Epico':'Raro'
export function Pass({w,open}){
 const s=w.eclipse,[g,G]=useState(0),[tab,T]=useState(0),[band,B]=useState(Math.min(2,Math.floor(w.eclipse.level/10)))
 return <div className="track"><div className="sky">
 <small>STAGIONE 01 · FINO AL 28 FEBBRAIO 2027</small>
 <h2>Eclissi astrale</h2><b>{s.ended?'Terminata':'Livello '+s.level+' / 30'} · ✦ {s.tokens} token</b>
 <progress max={3000} value={s.tokens}/><div>{s.level===30?'Collezione completa':s.ended?'Ricompense ottenute nel guardaroba':(s.level+1)*100-s.tokens+' token al prossimo livello'}</div></div>
 <div className="filters">{['Premi','Missioni'].map((l,i)=><button key={l} className={tab===i?'active':''} onClick={()=>T(i)}>{l}</button>)}<button onClick={()=>open('Guardaroba')}>Guardaroba</button></div>
 {tab===1?<><p>Missioni stagionali ripetibili. I token vengono accreditati a fine mano, separatamente dalle monete.</p>
 {missions.map(([key,n,price,title])=><div className="quest" key={key}><b>{title}</b><span>+{price} ✦</span><progress value={s.counts[key]||0} max={n}/><small>{s.counts[key]||0} / {n}</small></div>)}</>:<>
 <p>Ogni 100 token sblocchi entrambe le versioni per sempre. Le esclusive non si acquistano con monete.</p>
 <div className="filters">{['Ragazzo','Ragazza'].map((l,i)=><button key={l} onClick={()=>G(i)} className={g===i?'active':''}>{l}</button>)}</div>
 <div className="filters">{[0,1,2].map(i=><button key={i} className={band===i?'active':''} onClick={()=>B(i)}>LV {i*10+1}–{i*10+10}</button>)}</div>
 <div className="collection">{relics.filter(x=>x.g===g&&Math.floor((x.level-1)/10)===band).map(x=><div className="prize" key={x.id} style={{'--ink':x.accent}}><small>{rarity(x.level)} · LV {x.level}</small><Player portrait avatar={dress([1,0,4,0,g,0,g?2:0,1,1,1],{[g+'-'+x.slot]:x.id})}/><b>{x.name}</b><span>{w.owned.includes(x.id)?'✓ Sbloccato':'🔒 '+100*x.level+' ✦'}</span></div>)}</div></>}
 </div>
}
export function Studio({h,send,open}){
 const w=h.account
 const [v,V]=useState(()=>wardrobe(h.avatars)),[gear,U]=useState(w.gear),[tab,T]=useState(0),[side,S]=useState(0),[filter,F]=useState('Tutti'),[busy,B]=useState(false)
 const g=v[4],look=dress(v,gear),[field,title,slot,palette]=fields[tab],key=g+'-'+slot
 const base=(palette||styles[g][field]).map((name,i)=>({name,i,base:true}))
 const items=base.concat(catalog.filter(x=>x.g===g&&x.slot===slot&&field!==2))
 const groups=['Base','Acquistati','Pass sbloccato','Negozio','Pass da sbloccare'].map(label=>({
  label,list:items.filter(x=>closetGroup(x,w.owned)===label)
 })).filter(section=>section.list.length)
 const selected=groups.some(x=>x.label===filter)?filter:'Tutti'
 const locked=Object.values(gear).filter(id=>id&&!w.owned.includes(id))
 function tryOn(x){
  const next={...gear}
  if(slot!=null)next[key]=x.id||null
  const avatar=x.base?edit(v,field,x.i):v
  return {avatar,next}
 }
 const active=x=>x.base?(!gear[key]||slot==null)&&v[field]===x.i:gear[key]===x.id
 return <div className="studioGrid"><div className="doll">
 <div className="filters">{['Ragazzo','Ragazza'].map((l,i)=><button key={i} className={g===i?'active':''} onClick={()=>V(edit(v,4,i))}>{l}</button>)}</div>
 <div className="stage" style={{'--bg':backgrounds[v[8]]}}>{side===1?<Back avatar={look}/>:<Player portrait={side===0} count={5} avatar={look}/>}</div>
 <div className="filters">{['Fronte','Retro','Tavolo'].map((l,i)=><button key={i} className={side===i?'active':''} onClick={()=>S(i)}>{l}</button>)}</div>
 {locked.length>0&&<small>Solo anteprima · {locked.map(id=>catalog.find(x=>x.id===id)?.name).join(', ')}</small>}
 <div className="filters"><button onClick={()=>{V(wardrobe(h.avatars));U(w.gear)}}>Ripristina</button><button className="saveLook" disabled={busy||!!locked.length} onClick={async()=>{B(true);try{await send('style',{look:v,gear})}finally{B(false)}}}>Salva look</button></div>
 <button className="link" onClick={()=>location.href='/profilo'}>Modifica nome utente e profilo →</button>
 </div><div className="inventory">
 <div className="closetTabs">{fields.map(([,label],i)=><button key={label} className={tab===i?'active':''} onClick={()=>{T(i)}}>{label}</button>)}</div>
 <div className="sources" aria-label="Origine degli articoli">{[{label:'Tutti',list:items},...groups].map(({label,list})=><button key={label} aria-pressed={selected===label} onClick={()=>F(label)}>{label} <span>{list.length}</span></button>)}</div>
 {field===2&&gear[key]&&<small>Le tinte si applicano agli abiti base. Scegliendo un colore torni al tuo abito base.</small>}
 <div className="collection" key={tab+selected+g}>{groups.filter(x=>selected==='Tutti'||selected===x.label).map(({label,list})=><section className="rack" key={label}><h4>{label} · {list.length}</h4>{list.map(x=>{
 const {avatar,next}=tryOn(x)
 const a=dress(avatar,next)
 if([6,1,5,9].includes(field)){a[3]=0;a[10]=null}
 return <button key={x.id||x.i} aria-pressed={active(x)} onClick={()=>{V(avatar);U(next)}}>
 {palette&&x.base?<div className="swatchDisc" style={{background:x.name}}/>:<Player portrait garment={field===7} avatar={a}/>}
 <b>{field===2?fabricNames[x.i]:palette&&x.base?'Tono '+(x.i+1):x.name}</b><small>{active(x)?'✓ In prova':x.base?'Base':w.owned.includes(x.id)?(x.level?'Sbloccato':'Acquistato'):x.level?'🔒 Pass '+x.level:'🪙 '+x.price}</small></button>
 })}</section>)}</div>
 <div className="filters"><button onClick={()=>open('Negozio')}>Negozio</button><button onClick={()=>open('Season Pass')}>✦ Season Pass</button></div>
 </div></div>
}
