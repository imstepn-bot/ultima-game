import {remainingWinter} from './countdown'
import {useClock} from './useClock'
import {Club} from './Club'
import {wear} from './creatures.js'
import {winter} from './winter.js'
import {useState} from 'react'
import {closetGroup,styles,wardrobe,edit,hairs,fabricNames,shirts,tones,eyes,backgrounds,eyeShapes,eyeShape,eyeColor,eyeValue} from './look'
import {visibleMobs,dress,catalog,slots,putOn,fits,ornaments,purchasedDyes} from './shop'

import Player from './Player'
import Back from './Back'
const standardSections=[
 ['Testa',[[6,'Tagli capelli',3],[1,'Tinte capelli',1,hairs],[17,'Sfumature',17],[18,'Mèches',18]]],
 ['Viso',[[5,'Tipi di viso'],[0,'Pelle',null,tones],[9,'Occhi',null,eyes],[21,'Barbe',21],[22,'Cicatrici',22],[19,'Tatuaggi',19]]],
 ['Busto',[[7,'Abiti',2],[2,'Tessuti',2,shirts],[8,'Sfondi',null,backgrounds]]],
 ['Accessori',[[3,'Accessori testa',0],[20,'Piercing',20]]],
 ['Effetti',[[10,'Effetti',14,[]]]]
]
const subcategories={
 1:
 ['Trucco',[[23,'Rossetti',23],[24,'Ombretti',24],[25,'Eyeliner',25],[26,'Blush',26]]],
 3:['Gioielli',[[27,'Orecchini',27],[28,'Collanine',28]]]
}
const eyeNames=['Castani','Azzurri','Verdi','Viola','Ambra','Onice','Grigio','Ghiaccio','Petrolio','Oceano','Oliva','Rosa','Rubino','Miele']
function Choices({labels,current,choose,group}){
 return <div className="closetTabs" role="group" aria-label={group}>{labels.map((label,i)=>
 <button key={label} aria-pressed={i===current} className={i===current?'active':''} onClick={()=>choose(i)}>{label}</button>)}</div>
}
const rarity=l=>l===30?'Celestiale':[8,15,20,25,28,29].includes(l)?'Mitico':l>=6?'Leggendario':l>=3?'Epico':'Raro'
export function Studio({h,send,open}){
 const [names,setNames]=useState({})
 const [heads,H]=useState(false)
 const w=h.account
 const [v,V]=useState(()=>wardrobe(h.avatars)),[gear,U]=useState(w.gear),[tab,T]=useState(0),[side,S]=useState(0),[filter,F]=useState('Base'),[busy,B]=useState(false)
 const [section,selectSection]=useState(0)
 const [expanded,expand]=useState(false)
 const sections=standardSections
 const child=v[4]===1&&subcategories[section]
 const [sectionName,rawFields]=child&&expanded?child:sections[section]
 const fields=rawFields.filter(x=>v[4]!==1||x[0]!==21)
 const g=v[4],look=dress(v,gear),[field,title,slot,palette]=fields[tab]||fields[0]
 const driver=gear[g+'-4']?.startsWith('gp26-')&&gear[g+'-4']
 const selected=field===9?eyeColor(v[9]):v[field]
 const basics=field>=17?[{id:null,slot,name:"Nessuno",detail:true},...catalog.filter(x=>x.detail&&x.slot===slot)]:(driver&&field===5?styles[g][5].slice(0,3):palette||styles[g][field]).map((name,i)=>({name,i,base:true,slot}))
 const earned=catalog.filter(x=>x.g===g&&(x.winter||x.wheel)&&w.owned.includes(x.id))
 const extras=catalog.filter(x=>w.owned.includes(x.id)&&(x.anime||x.ebrelin||x.eternia||x.kitty||x.g===g||x.mc||x.slot===32)&&
  (field===3?([0,8,11,16,33].includes(x.slot)||x.ebrelin&&x.slot===30)&&(!gear[g+'-4']||fits(x,g,12)):[14,32].includes(x.slot)))
 const dyes=purchasedDyes(w.owned,g)
 const specialEyes=earned.filter(x=>x.slot===13)
 const base=field===3||field===10?[...basics,...extras]:[...(field===1?dyes:[]),...catalog.filter(x=>(x.anime||x.hunter)&&w.owned.includes(x.id)&&x.slot===({5:29,6:30,7:31})[field]),...earned.filter(x=>field!==9&&field!==2&&slot!=null&&slot===x.slot),...basics]
 const visible=visibleMobs(w.owned,gear[g+'-4'])
 const mine=catalog.filter(x=>(!x.id.startsWith('mob-')||visible.includes(x))&&(x.anime||x.ebrelin||x.eternia||x.kitty||x.hunter||x.mc||x.creature||x.g===g)&&closetGroup(x,w.owned)==='Acquistati')
 const lists={Base:base,Acquistati:mine.filter(x=>!x.creature&&!x.wheel),'Winter Pass':earned.filter(x=>x.winter),Skin:mine.filter(x=>x.creature)}
 const skin=gear[g+'-4']?.startsWith('mob-')&&gear[g+'-4']
 const items=filter==='Skin'&&heads&&skin?ornaments(g,w).filter(x=>x.classic||w.owned.includes(x.id)):lists[filter]
 const baseHead=x=>x.base&&skin&&field===3
 function tryOn(x){
  if(driver&&x.base&&[0,5,9].includes(field)){
   const next={...gear}
   
   return {avatar:edit(v,field,field===9?eyeValue(eyeShape(v[9]),x.i):x.i),next}
  }
  if(baseHead(x))return {avatar:v,next:{...gear,[g+'-12']:x.i?'classic-'+g+'-'+x.i:null}}
  const mob=gear[g+'-4']&&!x.base&&fits(x,g,12)
  const next=x.creature?wear(gear,g,x.id):putOn(mob?gear:wear(gear,g,null),g,x,mob)
  if(x.base&&[5,6,7].includes(field))delete next[g+'-'+(24+field)]
  
  if(x.slot===13)delete next[g+'-11']
  return {avatar:x.base?edit(v,field,field===9?eyeValue(eyeShape(v[9]),x.i):x.i):v,next}
 }
 const active=x=>x.detail?(gear[g+'-'+slot]||null)===x.id:x.creature?gear[g+'-4']===x.id:baseHead(x)?(x.i?gear[g+'-12']==='classic-'+g+'-'+x.i:!gear[g+'-12']):x.base?!([5,6,7].includes(field)&&gear[g+'-'+(24+field)])&&(!gear[g+'-'+slot]||slot==null)&&selected===x.i:gear[g+'-'+(gear[g+'-4']&&fits(x,g,12)?12:x.slot)]===x.id
 const [pane,P]=useState(0)
 const nav=<div className="styleLinks wardrobeNav">{[[0,'Avatar'],[2,'★ Titoli'],[4,'✦ Animazioni di vittoria']].map(([id,label])=><button key={id} aria-pressed={pane===id} onClick={()=>P(id)}>{label}</button>)}</div>
 if(pane)return <>{nav}{pane===4&&<button className="tryGift" onClick={()=>open('Animazioni di vittoria')}>Scopri le animazioni in negozio →</button>}<Club key={pane} ownedOnly start={pane} h={h} send={send}/></>
 return <>{nav}<div className="studioGrid"><div className="doll">
 <div className="filters">{['Ragazzo','Ragazza'].map((l,i)=><button key={i} className={g===i?'active':''} onClick={()=>{if(i!==g){expand(false);T(0);H(false)}if(driver&&i!==g)U(wear(gear,i,driver));V(edit(v,4,i))}}>{l}</button>)}</div>
 <div className="stage" style={{'--bg':backgrounds[v[8]]}}>{side===1?<Back avatar={look}/>:<Player portrait={side===0} count={5} avatar={look}/>}</div>
 {(driver||filter==="Skin")&&<><small>{driver?"Viso pilota":"Viso pilota"}</small><div className="filters">{styles[g][5].slice(0,3).map((label,i)=><button disabled={!driver} key={i} className={v[5]%3===i?'active':''} onClick={()=>{V(edit(v,5,i));S(0)}}>{label}</button>)}</div></>}

 {(gear[g+'-4']?[12]:[8,9,11,13,14,16,29,30,31,32,33]).map(k=>gear[g+'-'+k]&&<button key={k} onClick={()=>{const next={...gear};delete next[g+'-'+k];U(next)}}>× {slots[k]}</button>)}
 {gear[g+'-4']&&<button onClick={()=>{U(wear(gear,g,null));H(false)}}>Rimuovi skin</button>}<div className="filters">{['Fronte','Retro','Tavolo'].map((l,i)=><button key={i} className={side===i?'active':''} onClick={()=>S(i)}>{l}</button>)}</div>
 <div className="filters"><button onClick={()=>{V(wardrobe(h.avatars));U(w.gear)}}>Ripristina</button><button className="saveLook" disabled={busy} onClick={async()=>{B(true);try{await send('style',{look:v,gear})}finally{B(false)}}}>Salva look</button></div>
 <details className="rulebox"><summary>Completi salvati</summary>{[0,1,2].map(i=>{
 const preset=w.presets?.[g+'-'+i]
 const k=g+'-'+i,label=names[k]??preset?.label??''
 return <div key={k} className="filters"><input aria-label={'Nome completo '+(i+1)} style={{width:0,minWidth:50,flex:1}} placeholder={'Look '+(i+1)} maxLength={24} value={label} onChange={e=>setNames({...names,[k]:e.target.value})}/><button disabled={!preset} onClick={()=>{V([...preset.look,...v.slice(10)]);const next={...gear}
  for(let k=0;k<slots.length;k++)delete next[g+'-'+k];U({...next,...preset.gear})}}>Prova</button><button onClick={()=>send('preset',{index:i,label,look:v,gear})}>{preset?'Aggiorna':'Memorizza'}</button></div>
 })}</details>
 <button className="link" onClick={()=>location.href='/profilo'}>Modifica nome utente e profilo →</button>
 </div><div className="inventory">
 <div className="closetSources">{Object.keys(lists).map(label=><button key={label} aria-pressed={filter===label} onClick={()=>{F(label);H(false)}}>{label}{label!=='Base'&&<small> {lists[label].length}</small>}</button>)}</div>
 <div className="closetSources wardrobeZones" role="group" aria-label="Categorie del guardaroba">{sections.map(([name],i)=><button key={name} aria-pressed={filter==='Base'&&section===i} onClick={()=>{F('Base');H(false);if(section!==i||expanded){expand(false);selectSection(i);T(0)}}}>{name}</button>)}</div>
 {filter==='Skin'?<>{<div className="filters"><button className={!heads?'active':''} onClick={()=>H(false)}>Skin</button><button disabled={!skin} className={heads?'active':''} onClick={()=>H(true)}>Accessori testa</button></div>}<button className="link" onClick={()=>open('Skin Minecraft')}>Minecraft →</button><button className="link" onClick={()=>open('Formula 1')}>Formula 1 →</button></>:filter==='Winter Pass'?<button className="link" onClick={()=>open('Winter Pass')}>Premi e missioni →</button>:filter==='Base'?<>
 {child&&<Choices group={sections[section][0]} labels={[section===1?'Lineamenti':'Testa e piercing',child[0]]} current={Number(expanded)} choose={i=>{expand(!!i);T(0)}}/>}
 {fields.length>1&&<Choices group={sectionName} labels={fields.map(x=>x[1])} current={tab} choose={T}/>}
 {field===9&&<><b>Forma degli occhi</b>
 <Choices group="Forma degli occhi" labels={[...eyeShapes,...specialEyes.map(x=>x.name+' · ❄ Pass '+x.level)]} current={gear[g+'-13']?3+specialEyes.findIndex(x=>x.id===gear[g+'-13']):eyeShape(v[9])} choose={i=>{
 const next=wear(gear,g,null)
 if(i>=3){delete next[g+'-11'];U(putOn(next,g,specialEyes[i-3],false))}
 else{delete next[g+'-13'];U(next);V(edit(v,9,eyeValue(i,selected)))}
 }}/>
 <b>Colore degli occhi</b></>}
 </>:<div className="filters"><b>I tuoi acquisti</b>{dyes.length>0&&<button onClick={()=>{F('Base');expand(false);selectSection(0);T(1);H(false)}}>Tinte capelli · {dyes.length}</button>}<button className="link" onClick={()=>open('Negozio')}>{'Negozio →'}</button></div>}
 {filter==='Base'&&field===2&&gear[g+'-2']&&<small>Se scegli una tinta torni al tuo abito base.</small>}
 <div className="collection" data-source={filter} key={sectionName+tab+filter+g}>
 {!items.length&&<p className="emptyLooks">{filter==='Base'&&field===10?'Trovi gli effetti nel Winter Pass e nella sezione Anime.':filter==='Winter Pass'?'Completa le missioni per sbloccare il primo premio.':'Non hai ancora acquistato cosmetici per questo personaggio.'}</p>}
 {items.map(x=>{
 const {avatar,next}=tryOn(x)
 const a=dress(avatar,next)
 if(x.detail&&slot>=23){a[3]=0;a[10]=a[18]=a[21]=null}
 if(x.detail&&[17,18].includes(slot)){a[3]=0;a[10]=a[18]=a[21]=null}
 if(x.base?[6,1,5,9].includes(field):[1,3,13].includes(x.slot)){a[3]=0;a[10]=a[18]=a[21]=null}
 const label=x.base&&palette?(field===9?eyeNames[x.i]:field===1?['Nero','Castano','Biondo','Ramato','Viola','Rosa','Argento','Blu'][x.i]:field===2?fabricNames[x.i]:'Tono '+(x.i+1)):x.name
 return <button key={x.id||x.i||'none'} data-tier={x.winter?rarity(x.level):x.wheel?"Mitico":x.price>=500?"Epico":x.price>=250?"Raro":"Comune"} aria-pressed={active(x)} onClick={()=>{V(avatar);U(next)}}>
 {palette&&x.base?<div className="swatchDisc" style={{background:x.name}}/>:x.slot===1?<div className="swatchDisc" style={{background:x.accent?'linear-gradient(145deg,'+x.color+' 42%,'+x.accent+')':x.color}}/>:x.slot===13?null:<Player portrait avatar={a}/>}
 <b>{label}</b><small>{x.anime||x.hunter?"Anime":x.winter?'❄ Winter Pass · LV '+x.level:x.wheel?'Ruota':x.base||x.detail||x.classic?'Base':x.racing?'Formula 1':x.creature?'Minecraft':'Negozio'}{active(x)?' ✓':''}</small></button>
 })}</div>
 <small>Conferma con Salva look.</small>
 </div></div></>
}

export function WinterPass({h,open}){
 const w=h.account,s=w.winter
 const clock=useClock(w.clockOffset)
 const [g,G]=useState(h.avatar?.[4]||0),[band,B]=useState(Math.min(2,Math.floor((s?.level||0)/10))),[quests,Q]=useState(false)
 if(!s)return <p>Caricamento…</p>
 return <div className="track">
 <div className="sky frostPass"><time className="winterTimer" role="timer">{remainingWinter(clock)}</time>
 <h2>{s.ended?'Stagione conclusa':'Livello '+s.level+' / 30'}</h2>
 <progress max={3000} value={s.tokens}/><b>{s.tokens} / 3000 token</b>
 <p>100 token per livello · Entrambi i look inclusi</p></div>
 <div className="filters">{(s.ended?['Premi']:['Premi','Missioni']).map((l,i)=><button key={l} className={+quests===i?'active':''} onClick={()=>Q(!!i)}>{l}</button>)}<button onClick={()=>open('Guardaroba')}>Guardaroba →</button></div>
 {quests&&!s.ended?<><small>Accredito a fine partita.</small>
 {w.winterMissions.map((list,i)=><div key={i}><h3>{['Giornaliere','Settimanali','Mensili'][i]}</h3>
 {list.map(m=><div key={m.k} className="quest"><b>{m.title}</b><span>{m.value===m.target?'✓ ':''}❄ +{m.price}</span><progress max={m.target} value={m.value}/><small>{m.value} / {m.target}</small></div>)}</div>)}</>:<>
 <div className="filters">{['Ragazzo','Ragazza'].map((l,i)=><button key={l} className={g===i?'active':''} onClick={()=>G(i)}>{l}</button>)}{['1–10','11–20','21–30'].map((l,i)=><button key={l} className={band===i?'active':''} onClick={()=>B(i)}>{l}</button>)}</div>
 <div className="collection" key={g+'-'+band}>{winter.filter(x=>x.g===g&&Math.floor((x.level-1)/10)===band&&(x.level!==30||x.slot===0)).map(x=>{
 const a=dress([1,1,1,0,g,0,g?1:0,1,0,0],{[g+'-'+x.slot]:x.id,[g+'-2']:x.level===30?'winter27-'+g+'-30':x.slot===2?x.id:null})
 return <div key={x.id} className="prize" style={{'--ink':x.level%15?'#86eaff':'#ffce61'}}><b>{s.level>=x.level?'✓':'❄'} LV {x.level}</b><Player portrait avatar={a}/><strong>{x.name}</strong>{x.level===30&&<><small>+ completo snowboard</small><b className="call13">ULTIMA!</b><small>Bufera di Natale</small></>}<small>{slots[x.slot]} · {s.level>=x.level?'Sbloccato':x.level*100+' token'}</small></div>
 })}</div></>}
 </div>
}
