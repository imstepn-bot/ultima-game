import {wear} from './creatures.js'
import {useState} from 'react'
import {closetGroup,styles,wardrobe,edit,hairs,fabricNames,shirts,tones,eyes,backgrounds,eyeShapes,eyeShape,eyeColor,eyeValue} from './look'
import {dress,catalog,relics,slots,putOn,fits,ornaments} from './shop'
import {missions} from './game/season'
import Player from './Player'
import Back from './Back'
const sections=[
 ['Testa',[[6,'Tagli capelli',3],[1,'Tinte capelli',1,hairs],[3,'Accessori testa',0]]],
 ['Viso',[[5,'Tipi di viso'],[0,'Pelle',null,tones],[9,'Occhi',null,eyes]]],
 ['Busto',[[7,'Abiti',2],[2,'Tessuti',2,shirts],[8,'Sfondi',null,backgrounds]]]
]
const eyeNames=['Castani','Azzurri','Verdi','Viola','Ambra']
function Choices({labels,current,choose,group}){
 return <div className="closetTabs" role="group" aria-label={group}>{labels.map((label,i)=>
 <button key={label} aria-pressed={i===current} className={i===current?'active':''} onClick={()=>choose(i)}>{label}</button>)}</div>
}
const rarity=l=>l===30?'Celestiale':[8,15,20,25,28,29].includes(l)?'Mitico':l>=6?'Leggendario':l>=3?'Epico':'Raro'
export function Pass({w,open}){
 const s=w.eclipse,[g,G]=useState(0),[tab,T]=useState(0),[band,B]=useState(Math.min(2,Math.floor(w.eclipse.level/10)))
 return <div className="track"><div className="sky">
 <small>STAGIONE 01 · FINO AL 28 FEBBRAIO 2027</small>
 <h2>Eclissi astrale</h2><b>{s.ended?'Terminata':'Livello '+s.level+' / 30'} · ✦ {s.tokens} token</b>
 <progress max={3000} value={s.tokens}/><div>{s.level===30?'Collezione completa':s.ended?'Ricompense ottenute nel guardaroba':(s.level+1)*100-s.tokens+' token al prossimo livello'}</div></div>
 <div className="filters">{['Premi','Missioni'].map((l,i)=><button key={l} className={tab===i?'active':''} onClick={()=>T(i)}>{l}</button>)}<button onClick={()=>open('Premi del Pass')}>✦ Premi nel guardaroba</button></div>
 {tab===1?<><p>Missioni stagionali ripetibili. I token vengono accreditati a fine mano, separatamente dalle monete.</p>
 {missions.map(([key,n,price,title])=><div className="quest" key={key}><b>{title}</b><span>+{price} ✦</span><progress value={s.counts[key]||0} max={n}/><small>{s.counts[key]||0} / {n}</small></div>)}</>:<>
 <p>Ogni 100 token sblocchi entrambe le versioni per sempre. Al livello 30 ottieni anche 1.000 monete e la cornice Eclissi a fine mano.</p>
 <div className="filters">{['Ragazzo','Ragazza'].map((l,i)=><button key={l} onClick={()=>G(i)} className={g===i?'active':''}>{l}</button>)}</div>
 <div className="filters">{[0,1,2].map(i=><button key={i} className={band===i?'active':''} onClick={()=>B(i)}>LV {i*10+1}–{i*10+10}</button>)}</div>
 <div className="collection">{relics.filter(x=>x.g===g&&Math.floor((x.level-1)/10)===band).map(x=><div className="prize" key={x.id} style={{'--ink':x.accent}}><small>{rarity(x.level)} · LV {x.level}</small><Player portrait avatar={dress([1,0,4,0,g,0,g?2:0,1,1,1],{[g+'-'+x.slot]:x.id})}/><b>{x.name}</b><span>{w.owned.includes(x.id)?'✓ Sbloccato':'🔒 '+100*x.level+' ✦'}</span></div>)}</div></>}
 </div>
}
export function Studio({h,send,open,pass=false}){
 const [heads,H]=useState(false)
 const w=h.account
 const [v,V]=useState(()=>wardrobe(h.avatars)),[gear,U]=useState(w.gear),[tab,T]=useState(0),[side,S]=useState(0),[filter,F]=useState(pass?'Pass':'Base'),[busy,B]=useState(false)
 const [section,selectSection]=useState(0)
 const [sectionName,fields]=sections[section]
 const g=v[4],look=dress(v,gear),[field,title,slot,palette]=fields[tab]
 const selected=field===9?eyeColor(v[9]):v[field]
 const base=(palette||styles[g][field]).map((name,i)=>({name,i,base:true,slot}))
 const mine=catalog.filter(x=>(x.mc||x.creature||x.g===g)&&closetGroup(x,w.owned)==='Acquistati')
 const prizes=relics.filter(x=>x.g===g)
 const unlocked=prizes.filter(x=>w.owned.includes(x.id))
 const lists={Base:base,Acquistati:mine.filter(x=>!x.creature),Pass:unlocked,Skin:mine.filter(x=>x.creature)}
 const skin=gear[g+'-4']
 const items=filter==='Skin'&&heads&&skin?ornaments(g,w).filter(x=>x.classic||w.owned.includes(x.id)):lists[filter]
 const baseHead=x=>x.base&&skin&&field===3
 function tryOn(x){
  if(baseHead(x))return {avatar:v,next:{...gear,[g+'-12']:x.i?'classic-'+g+'-'+x.i:null}}
  const mob=gear[g+'-4']&&!x.base&&fits(x,g,12)
  const next=x.creature?wear(gear,g,x.id):putOn(mob?gear:wear(gear,g,null),g,x,mob)
  return {avatar:x.base?edit(v,field,field===9?eyeValue(eyeShape(v[9]),x.i):x.i):v,next}
 }
 const active=x=>x.creature?skin===x.id:baseHead(x)?(x.i?gear[g+'-12']==='classic-'+g+'-'+x.i:!gear[g+'-12']):x.base?(!gear[g+'-'+slot]||slot==null)&&selected===x.i:gear[g+'-'+(gear[g+'-4']&&fits(x,g,12)?12:x.slot)]===x.id
 return <div className="studioGrid"><div className="doll">
 <div className="filters">{['Ragazzo','Ragazza'].map((l,i)=><button key={i} className={g===i?'active':''} onClick={()=>V(edit(v,4,i))}>{l}</button>)}</div>
 <div className="stage" style={{'--bg':backgrounds[v[8]]}}>{side===1?<Back avatar={look}/>:<Player portrait={side===0} count={5} avatar={look}/>}</div>
 {(gear[g+'-4']?[12]:[8,9,11]).map(k=>gear[g+'-'+k]&&<button key={k} onClick={()=>{const next={...gear};delete next[g+'-'+k];U(next)}}>× {slots[k]}</button>)}
 {gear[g+'-4']&&<button onClick={()=>{U(wear(gear,g,null));H(false)}}>Rimuovi skin</button>}<div className="filters">{['Fronte','Retro','Tavolo'].map((l,i)=><button key={i} className={side===i?'active':''} onClick={()=>S(i)}>{l}</button>)}</div>
 <div className="filters"><button onClick={()=>{V(wardrobe(h.avatars));U(w.gear)}}>Ripristina</button><button className="saveLook" disabled={busy} onClick={async()=>{B(true);try{await send('style',{look:v,gear})}finally{B(false)}}}>Salva look</button></div>
 <details className="rulebox"><summary>Completi salvati</summary>{[0,1,2].map(i=>{
 const preset=w.presets?.[g+'-'+i]
 return <div key={i} className="filters"><b>{i+1}</b><button disabled={!preset} onClick={()=>{V([...preset.look,...v.slice(10)]);const next={...gear}
  for(let k=0;k<slots.length;k++)delete next[g+'-'+k];U({...next,...preset.gear})}}>Prova</button><button onClick={()=>send('preset',{index:i,look:v,gear})}>{preset?'Aggiorna':'Memorizza'}</button></div>
 })}</details>
 <button className="link" onClick={()=>location.href='/profilo'}>Modifica nome utente e profilo →</button>
 </div><div className="inventory">
 <div className="closetSources">{Object.keys(lists).map(label=><button key={label} aria-pressed={filter===label} onClick={()=>{F(label);H(false)}}>{label==='Pass'?'✦ Pass':label}{label!=='Base'&&<small> {lists[label].length}{label==='Pass'?'/'+prizes.length:''}</small>}</button>)}</div>
 {filter==='Skin'?<>{skin&&<div className="filters"><button className={!heads?'active':''} onClick={()=>H(false)}>Skin</button><button className={heads?'active':''} onClick={()=>H(true)}>Accessori testa</button></div>}<button className="link" onClick={()=>open('Skin Minecraft')}>Apri negozio skin →</button></>:filter==='Base'?<>
 <div className="closetSources" role="group" aria-label="Zona del personaggio">{sections.map(([name],i)=><button key={name} aria-pressed={section===i} onClick={()=>{if(section!==i){selectSection(i);T(0)}}}>{name}</button>)}</div>
 <Choices group={sectionName} labels={fields.map(x=>x[1])} current={tab} choose={T}/>
 {field===9&&<><b>Forma degli occhi</b>
 <Choices group="Forma degli occhi" labels={eyeShapes} current={eyeShape(v[9])} choose={i=>{U(wear(gear,g,null));V(edit(v,9,eyeValue(i,selected)))}}/>
 <b>Colore degli occhi</b></>}
 </>:<div className="filters"><b>{filter==='Pass'?'Premi sbloccati':'I tuoi acquisti'}</b><button className="link" onClick={()=>open(filter==='Pass'?'Season Pass':'Negozio')}>{filter==='Pass'?'Tutti i livelli →':'Negozio →'}</button></div>}
 {filter==='Base'&&field===2&&gear[g+'-2']&&<small>Se scegli una tinta torni al tuo abito base.</small>}
 <div className="collection" key={sectionName+tab+filter+g}>
 {!items.length&&<p className="emptyLooks">{filter==='Pass'?'Non hai ancora sbloccato premi. Completa le missioni del Season Pass per ottenere il primo premio a 100 token.':'Non hai ancora acquistato cosmetici per questo personaggio.'}</p>}
 {items.map(x=>{
 const {avatar,next}=tryOn(x)
 const a=dress(avatar,next)
 if(x.base?[6,1,5,9].includes(field):[1,3].includes(x.slot)){a[3]=0;a[10]=null}
 const label=x.base&&palette?(field===9?eyeNames[x.i]:field===2?fabricNames[x.i]:'Tono '+(x.i+1)):x.name
 return <button key={x.id||x.i} aria-pressed={active(x)} onClick={()=>{V(avatar);U(next)}}>
 {palette&&x.base?<div className="swatchDisc" style={{background:x.name}}/>:<Player portrait garment={x.base?field===7:x.slot===2} avatar={a}/>}
 <b>{label}</b><small>{x.classic?'Base · ':x.level?rarity(x.level)+' · LV '+x.level+' · ':x.creature?(x.group===3?'Ostili · ':'Skin · '):!x.base?(x.price>=500?'Epico · ':x.price>=250?'Raro · ':'Comune · '):''}{active(x)?'✓ Selezionato':x.base?'':x.creature?'Skin intera':slots[x.slot]}</small></button>
 })}</div>
 <small>Seleziona un articolo sul manichino e premi Salva look.</small>
 </div></div>
}
