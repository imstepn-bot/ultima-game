import {wear} from './creatures.js'
import {useState} from 'react'
import {closetGroup,styles,wardrobe,edit,hairs,fabricNames,shirts,tones,eyes,backgrounds,eyeShapes,eyeShape,eyeColor,eyeValue} from './look'
import {dress,catalog,slots,putOn,fits,ornaments} from './shop'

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
export function Studio({h,send,open}){
 const [heads,H]=useState(false)
 const w=h.account
 const [v,V]=useState(()=>wardrobe(h.avatars)),[gear,U]=useState(w.gear),[tab,T]=useState(0),[side,S]=useState(0),[filter,F]=useState('Base'),[busy,B]=useState(false)
 const [section,selectSection]=useState(0)
 const [sectionName,fields]=sections[section]
 const g=v[4],look=dress(v,gear),[field,title,slot,palette]=fields[tab]
 const selected=field===9?eyeColor(v[9]):v[field]
 const base=(palette||styles[g][field]).map((name,i)=>({name,i,base:true,slot}))
 const mine=catalog.filter(x=>(x.mc||x.creature||x.g===g)&&closetGroup(x,w.owned)==='Acquistati')
 const lists={Base:base,Acquistati:mine.filter(x=>!x.creature),Skin:mine.filter(x=>x.creature)}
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
 <div className="closetSources">{Object.keys(lists).map(label=><button key={label} aria-pressed={filter===label} onClick={()=>{F(label);H(false)}}>{label}{label!=='Base'&&<small> {lists[label].length}</small>}</button>)}</div>
 {filter==='Skin'?<>{skin&&<div className="filters"><button className={!heads?'active':''} onClick={()=>H(false)}>Skin</button><button className={heads?'active':''} onClick={()=>H(true)}>Accessori testa</button></div>}<button className="link" onClick={()=>open('Skin Minecraft')}>Apri negozio skin →</button></>:filter==='Base'?<>
 <div className="closetSources" role="group" aria-label="Zona del personaggio">{sections.map(([name],i)=><button key={name} aria-pressed={section===i} onClick={()=>{if(section!==i){selectSection(i);T(0)}}}>{name}</button>)}</div>
 <Choices group={sectionName} labels={fields.map(x=>x[1])} current={tab} choose={T}/>
 {field===9&&<><b>Forma degli occhi</b>
 <Choices group="Forma degli occhi" labels={eyeShapes} current={eyeShape(v[9])} choose={i=>{U(wear(gear,g,null));V(edit(v,9,eyeValue(i,selected)))}}/>
 <b>Colore degli occhi</b></>}
 </>:<div className="filters"><b>{'I tuoi acquisti'}</b><button className="link" onClick={()=>open('Negozio')}>{'Negozio →'}</button></div>}
 {filter==='Base'&&field===2&&gear[g+'-2']&&<small>Se scegli una tinta torni al tuo abito base.</small>}
 <div className="collection" key={sectionName+tab+filter+g}>
 {!items.length&&<p className="emptyLooks">{'Non hai ancora acquistato cosmetici per questo personaggio.'}</p>}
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
