import {useState,useEffect} from 'react'
import {clothColors,names} from './hand'
import {titles} from './perks'
import Player from './Player'

export function useDevice(key,initial){
 const [value,set]=useState(()=>{try{return JSON.parse(localStorage.getItem('ultima.'+key))??initial}catch{return initial}})
 useEffect(()=>{try{localStorage.setItem('ultima.'+key,JSON.stringify(value))}catch{}},[value,key])
 return [value,set]
}
const accessible=['#df5500','#45baff','#ffe338','#005447','#d784bd']
export function cardPalette(prefs){
 return accessible.map((fallback,i)=>/^#[0-9a-f]{6}$/i.test(prefs.cardTints?.[i])?prefs.cardTints[i]:fallback)
}
export function Settings({prefs,set}){
 const tones=cardPalette(prefs)
 const toggle=(k,label)=><label className="prefToggle"><span>{label}</span><input type="checkbox" checked={!!prefs[k]} onChange={()=>set({...prefs,[k]:!prefs[k]})}/></label>
 return <div className="prefs">
 <h3>Accessibilità</h3>{toggle('colorAid','Modalità daltonici')}
 {prefs.colorAid&&<><small>Tocca un colore per personalizzarlo.</small>
 <div className="colorGuide">{names.map((name,i)=><label key={name}><input type="color" aria-label={'Colore carte · '+name} value={tones[i]} onChange={e=>set({...prefs,cardTints:tones.map((v,j)=>j===i?e.target.value:v)})}/>{name}</label>)}</div>
 <button className="link" onClick={()=>set({...prefs,cardTints:null})}>Ripristina colori accessibili</button></>}
 <h3>Notifiche</h3>{typeof navigator.vibrate==='function'?toggle('buzz','Vibra al mio turno'):<small>Vibrazione non supportata da questo browser.</small>}
 <h3>Audio</h3>{toggle('mute','Silenzia effetti sonori')}
 <h3>Grafica</h3>{toggle('night','🌙 Modalità notturna')}{toggle('lite','Modalità leggera')}{!prefs.lite&&toggle('effects','Animazioni del tavolo ed espressioni')}
 </div>
}
export function RoomSaves({value,restore}){
 const [list,save]=useDevice('roomPresets',[]),[label,L]=useState('')
 return <details className="rulebox quickSaves"><summary>Configurazioni salvate · {list.length}</summary>
 <small>Su questo dispositivo</small>
 {list.map((x,i)=><div className="row" key={i}><button onClick={()=>restore(x)}>{x.label} · {x.max} posti</button><button aria-label={'Elimina '+x.label} onClick={()=>save(list.filter((_,j)=>i!==j))}>×</button></div>)}
 <div className="row"><input aria-label="Nome configurazione" maxLength={24} placeholder="Nome configurazione" value={label} onChange={e=>L(e.target.value)}/><button disabled={!label.trim()} onClick={()=>{save([{...value,label:label.trim()},...list.filter(x=>x.label!==label.trim())]);L('')}}>{list.some(x=>x.label===label.trim())?'Aggiorna':'Salva'}</button></div>
 </details>
}
export function TableSetup({cloth,setCloth,difficulty,setDifficulty}){
 return !difficulty?<><label>Colore del tavolo</label><div className="feltPalette">{clothColors.map((color,i)=><button key={i} style={{background:color||'linear-gradient(45deg,#28a7f9,#872be8,#f2b232)'}} aria-label={['Tema','Smeraldo','Oceano','Bordeaux','Viola','Grafite','Rame'][i]} aria-pressed={i===cloth} onClick={()=>setCloth(i)}>{i===cloth?'✓':''}</button>)}</div></>:<><div className="row">{['easy','normal','hard'].map((k,i)=><button key={k} className={difficulty===k?'active':''} onClick={()=>setDifficulty(k)}>{['Facile','Normale','Difficile'][i]}</button>)}</div></>
}
export function Opponent({player:x}){
 if(!x)return <p>Caricamento…</p>
 return <div className="opponent"><Player avatar={x.avatar} index={x.index} portrait/><h2>{x.name}</h2><b>{x.title?titles[x.title]?.[0]:''}</b>
 {x.bot?<p>Bot · {x.level}</p>:<div className="numbers">{[[x.games,'Partite'],[x.wins,'Vittorie'],[x.games?Math.round(100*x.wins/x.games)+'%':'—','Vittorie %'],[x.run,'Serie attuale'],...(x.streak!=null?[[x.streak,'Miglior serie'],[x.mvp,'MVP']]:[])].map(([v,k])=><div key={k}><b>{v}</b>{k}</div>)}</div>}</div>
}
