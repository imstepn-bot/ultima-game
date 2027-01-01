import Pirate from "./Pirates"
import {animeIcon} from './Anime'
import {anime,animeNames,animeParts} from './shop'
import {ebIcon} from './Ebrelin'
import {useState} from 'react'
import {visibleMobs,catalog,dress,previewHair,equipment,ornaments,racingTeams,putOn,ebrelin,heroes,hunters,kitties,kittySets,heroSets} from './shop'
import {wear} from './creatures'
import {wardrobe,styles} from './look'
import Player from './Player'
import Back from './Back'
import {sprite as hunterIcon} from './HunterArt'
import {sprite as kittyIcon} from './KittyArt'
import {heroSprite} from './Eternia'

export const collections=['Negozio','Skin Minecraft','Formula 1','Anime','Hello Kitty','He-Man','Ebrelin']
const hunterNames=['Gon','Killua','Kurapika','Hisoka']
const series=['Tutte','Hunter × Hunter','Gintama','Bleach','Edgerunners','One Piece']
const seriesFor=x=>x.hunter?1:x.onePiece?5:[2,3,3,4][x.hero]
const character=x=>(x.hunter?hunterNames:animeNames)[x.hero]
const allAnime=[...anime,...hunters]
const labels=['Classici','Minecraft',...collections.slice(2)]
export function Collections({open,current}){
 return <div className="collectionGrid">{labels.map((name,i)=><button key={name} aria-pressed={current===i} onClick={()=>open(collections[i])}>{name}</button>)}</div>
}
function Tabs({names,value,set,label}){
 return <div className="marketTabs" role="group" aria-label={label}>{names.map((name,i)=><button key={name} aria-pressed={i===value} onClick={()=>set(i)}>{name}</button>)}</div>
}
const basic=(x,g)=>x.g===g&&x.slot<4&&!x.level&&!x.wheel&&!x.winter&&x.price>0
const pieces=['Viso','Testa','Busto','Effetto']
export default function Market({h,send,open,current}){
 const isAnime=current===3
 const [seriesIndex,setSeries]=useState(0)
 const pool=allAnime.filter(x=>!seriesIndex||seriesFor(x)===seriesIndex)
 const [part,choosePart]=useState(0)
 const w=h.account,both=wardrobe(h.avatars||h.avatar?.slice(0,10))
 const [gender,G]=useState(both[4]),[tab,T]=useState(0),[side,S]=useState(0),[filter,F]=useState(''),[query,Q]=useState(''),[sort,O]=useState(''),[busy,B]=useState(false),[gift,I]=useState(null),[to,R]=useState(''),[sample,C]=useState(''),[hide,H]=useState(true),[limit,L]=useState(16)
 if(!w)return <p>Caricamento…</p>
 const g=current?both[4]:gender,base=both[4]===g?both:both.slice(10)
 const active=w.gear[g+'-4'],skin=active?.startsWith('mob-'),mod=current>=3
 const groups=[['Accessori','Tinte','Abiti','Tagli'],['Tutte','Animali','Mostri','Boss','Mob ostili','Equipaggiamento',...(skin?['Testa skin']:[])],['Scuderie'],['Tutti',...new Set(pool.map(character))],kittySets,heroSets,['Tutti','Cappello','Viso','Busto']][current]
 const t=tab<groups.length?tab:0
 const sets=[allAnime,kitties,heroes,ebrelin][current-3]
 const items=isAnime?pool.filter(x=>(!t||character(x)===groups[t])&&(!part||x.piece===part-1)):current===6?sets.filter(x=>!t||x.piece===[null,1,0,2][t]):mod?sets.filter(x=>x.hero===t):current===2?racingTeams:current===1?
 t===6?ornaments(g,w):t===5?equipment:visibleMobs(w.owned,active).filter(x=>!t||x.group===t-1):
 catalog.filter(x=>basic(x,g)&&x.slot===t)
 const owned=x=>x.classic||w.owned.includes(x.id)
 const title=x=>isAnime?character(x)+" · "+(x.onePiece&&x.piece===1?"Testa":animeParts[x.piece]):x.ebrelin?x.name.split(' · ')[1]:mod?pieces[x.piece]:x.name
 const shown=items.filter(x=>(title(x)+' '+x.name+(isAnime?' '+series[seriesFor(x)]:'')).toLowerCase().includes(query.trim().toLowerCase())&&
 (!filter||(filter==='mine'?owned(x):!owned(x)&&(filter==='new'||x.price<=w.coins))))
 if(sort)shown.sort((a,b)=>sort==='az'?title(a).localeCompare(title(b),'it'):sort==='up'?a.price-b.price:b.price-a.price)
 function reset(){choosePart(0);Q('');F('');L(16);O('')}
 function select(i){T(i);Q('');C('');L(16)}
 async function apply(a,data){B(true);try{await send(a,data)}finally{B(false)}}
 const hair=!current&&(t===1||t===3)
 function preview(x,mob,personal=false){
  if(mod&&!personal){
   const parts=(isAnime?(x.hunter?hunters:anime):sets).filter(y=>y.hero===x.hero)
   return dress([1,0,1,0,g,0,0,0,0,1],parts.reduce((gear,y)=>putOn(gear,g,y,false),{}))
  }
  let gear=mob?w.gear:wear(w.gear,g,null)
  if(x.creature)return dress(base,wear(w.gear,g,x.id))
  gear=putOn(gear,g,x,mob)
  if(hair){
   for(const k of [29,30,33,8,11])delete gear[g+'-'+k]
   return previewHair(base,gear,t===1?sample:x.id,t===1?x.id:sample,hide)
  }
  return dress(base,gear)
 }
 const mirror=(a,s)=>s===1?<Back preview avatar={a}/>:<Player portrait={!s} avatar={a} count={5}/>
 return <div className="market">
 <Collections current={current} open={open}/>
 {!current&&<Tabs names={['Ragazzo','Ragazza']} value={g} set={i=>{G(i);C('');Q('')}} label="Avatar"/>}
 {isAnime&&<Tabs names={series} value={seriesIndex} set={i=>{setSeries(i);select(0)}} label="Serie"/>}
 {isAnime&&groups.length>6?<select className="animePicker" aria-label="Personaggio" value={t} onChange={e=>select(+e.target.value)}>{groups.map((name,i)=><option key={name} value={i}>{i?name:'Tutti i personaggi'}</option>)}</select>:groups.length>1&&<Tabs names={groups} value={t} set={select} label="Sottocategoria"/>}
 {isAnime&&<Tabs names={['Tutti i pezzi','Viso','Testa / Capelli','Busto','Effetto']} value={part} set={i=>{choosePart(i);Q('');L(16)}} label="Pezzo"/>}
 <div className="marketTools">
 <input type="search" aria-label="Cerca nella selezione" placeholder={'Cerca in '+groups[t]} value={query} onChange={e=>{Q(e.target.value);L(16)}}/>
 <select aria-label="Disponibilità" value={filter} onChange={e=>{F(e.target.value);L(16)}}><option value="">Tutti</option><option value="mine">Posseduti</option><option value="new">Da comprare</option><option value="budget">Nel budget</option></select>
 <select aria-label="Ordina" value={sort} onChange={e=>O(e.target.value)}><option value="">Ordina</option><option value="up">Prezzo ↑</option><option value="down">Prezzo ↓</option><option value="az">A–Z</option></select>
 </div>
 <Tabs names={['Fronte','Retro','Tavolo']} value={side} set={S} label="Anteprima"/>
 {hair&&<div className="marketHair"><select aria-label="Combinazione capelli" value={sample} onChange={e=>C(e.target.value)}>
 <option value="">{t===1?'Taglio attuale':'Tinta attuale'}</option>
 {(t===1?styles[g][6]:['Nero','Castano','Biondo','Ramato','Viola','Rosa','Argento','Blu']).map((name,i)=><option key={i} value={'base-'+i}>{name}</option>)}
 {catalog.filter(x=>basic(x,g)&&x.slot===4-t).map(x=><option key={x.id} value={x.id}>{x.name}</option>)}</select>
 <label><input type="checkbox" checked={hide} onChange={()=>H(!hide)}/> Nascondi accessori</label></div>}
 <div className="marketInfo"><span aria-live="polite">{shown.length} {shown.length===1?'articolo':'articoli'}</span>
 {mod&&<small>Tocca la skin per provare il singolo pezzo</small>}
 {!current&&<><button onClick={()=>open('Animazioni di vittoria')}>Animazioni vittoria</button><button onClick={()=>{open('Stili');send('career')}}>Cornici e stili</button></>}
 </div>
 {!shown.length&&<div className="emptyMarket">Nessun articolo trovato. <button onClick={reset}>Azzera filtri</button></div>}
 <div className="marketCards">{shown.slice(0,limit).map(x=>{
 const mob=!!(skin&&(current===1&&t===6||!current&&t===0))
 const has=owned(x),on=w.gear[g+'-'+(mob?12:x.slot)]===x.id&&(!active||mob||x.creature)
 const a=preview(x,mob)
 return <article key={x.id}>
 <button className="marketPic" aria-label={'Dettagli '+x.name} onClick={()=>{I({x,a,mob});R('');if(!x.classic)send('recipients')}}>
 {x.slot===1?<span className="dyeChip" style={{background:x.accent?"linear-gradient(145deg,"+x.color+" 42%,"+x.accent+")":x.color}}/>:x.slot===13?null:mirror(a,side)}
 {mod&&(x.anime||x.piece<3)&&(x.onePiece?<svg color={x.hero===11?"#e69b4c":"#ffc6a5"} className="pirateItem" aria-hidden="true" viewBox={["32 31 156 129","0 0 220 194","4 117 212 110","0 0 220 220"][x.piece]}><Pirate item={x} icon/></svg>:<img alt="" src={x.anime?animeIcon(x):[hunterIcon,kittyIcon,heroSprite,ebIcon][current-3](x)}/>)}
 <span aria-hidden="true">⤢</span></button>
 <b>{title(x)}</b>
 <small>{on?'✓ Indossato':has?'✓ Posseduto':x.legendary?'✦ Leggendario':x.price>=500?'Epico':x.price>=250||mod?'Raro':'Comune'}</small>
 <button className="marketBuy" disabled={busy||(!has&&w.coins<x.price)} onClick={()=>apply(on?'remove':has?'equip':'buy',{item:x.id,mob})}>{on?'Rimuovi':has?'Indossa':'Compra · '+x.price+' 🪙'}</button>
 {!x.classic&&<button className="giveItem" onClick={()=>{I({x,a,mob});R('');send('recipients')}}>Regala</button>}
 </article>})}</div>
 {shown.length>limit&&<button className="moreMarket" onClick={()=>L(limit+16)}>Mostra altri ({shown.length-limit})</button>}
 {gift&&<div className="marketVeil" onKeyDown={e=>{if(e.key==="Escape")I(null)}} onClick={()=>I(null)}><div role="dialog" aria-modal="true" aria-label={gift.x.name} onClick={e=>e.stopPropagation()}>
 <div className="marketInfo"><strong>{gift.x.name}</strong><button autoFocus aria-label="Chiudi dettagli" onClick={()=>I(null)}>×</button></div>
 {mod&&<Tabs label="Prova skin" names={['Completo','Prova sul mio avatar']} value={gift.personal?1:0} set={i=>I({...gift,personal:i===1})}/>}
 <div className="marketViews">{['Fronte','Retro','Tavolo'].map((l,i)=><div key={l}>{mirror(gift.personal?preview(gift.x,gift.mob,true):gift.a,i)}{l}</div>)}</div>
 {!gift.x.classic&&<><select aria-label="Amico" value={to} onChange={e=>R(e.target.value)}><option value="">{h.recipients?.length?'Scegli un amico':h.recipients?'Nessun amico confermato':'Caricamento…'}</option>{h.recipients?.map(y=><option key={y.id} value={y.id}>{y.display}</option>)}</select>
 <button className="marketBuy" disabled={busy||!to||gift.x.price>w.coins} onClick={async()=>{if(confirm('Regalare '+gift.x.name+' a '+h.recipients.find(y=>y.id===to)?.display+' per '+gift.x.price+' monete?')){await apply('gift',{item:gift.x.id,to});I(null)}}}>Regala · {gift.x.price} 🪙</button></>}
 </div></div>}
 </div>
}
