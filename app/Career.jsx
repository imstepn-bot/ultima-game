import {remainingSpin} from './countdown'
import {useClock} from './useClock'
import Avatar from './Avatar'
import {Club} from './Club'
import Player from './Player'
import {dress} from './shop'
import {useState,useEffect} from 'react'
import {grinchChance,spinReady,flair,labels,rotation,prizes,shame} from './career.js'
const tabs=['Statistiche','Ruota','Stili','Storico','Rivalità',null,'Hall of Shame']
export default function Career({h,send,section,open}){
 const [tab,set]=useState(section==='Ruota giornaliera'?1:section==='Stili'?2:section==='Hall of Shame'?6:0),[busy,B]=useState(false),[roll,R]=useState(false)
 const w=h.account,data=h.careerData
 const now=useClock(w?.clockOffset)
 useEffect(()=>{
  if(!roll||busy)return
  const stop=setTimeout(()=>R(false),w?.spin?.at?4700:0)
  return()=>clearTimeout(stop)
 },[roll,busy,w?.spin?.at])
 if(!w||!data)return <p>Caricamento…</p>
 const day=w.periods[0].id,c=w.career||{},left=Math.ceil((spinReady(w.spin,day,now)-now)/1000),used=left>0
 async function run(a,body){if(busy)return;B(true);try{await send(a,body)}finally{B(false)}}
 const today=rotation(day)
 return <div className="career">
  {section==='Profilo'&&<button className="profileBadge" onClick={()=>open('Guardaroba')}><Avatar value={h.avatar}/><span><b>{h.name}</b><small>Personalizza nel guardaroba</small></span>›</button>}
 {section==='Stili'&&<button className="tryGift" onClick={()=>open('Negozio')}>← Negozio classico · 🪙 {w.coins}</button>}
 {section==='Profilo'&&<div className="clubTabs">{[0,3,4].map(i=><button key={i} className={tab===i?'active':''} onClick={()=>set(i)}>{tabs[i]}</button>)}</div>}
 {tab===0&&<><Club h={h} send={send} start={0}/>{!!w.gifts?.length&&<details className="rulebox"><summary>🎁 Regali ricevuti</summary>{w.gifts.map(x=><p key={x.time}>{x.name} · da {x.from}</p>)}</details>}</>}
 {tab===1&&<div className="wheelRoom solstice">
 <SnowWheel spin={used?w.spin:null} rolling={used&&roll} />
 {used?<time role="timer" className="wheelTimer">{remainingSpin(left)}</time>:<button className="main" disabled={busy} onClick={()=>{R(true);run('spin')}}>Gira gratis</button>}
 {used&&<div className="lastWin" role="status">{w.spin.label}</div>}
 <div className="winterJackpot"><Player portrait avatar={dress([1,1,1,0,h.avatar?.[4]||0,0,1,1,0,0],{[(h.avatar?.[4]||0)+'-2']:'lime-knit-'+(h.avatar?.[4]||0),[(h.avatar?.[4]||0)+'-0']:'grinch-mask-'+(h.avatar?.[4]||0)})}/><div><b>🎁 Grinch + Natale alpino · {grinchChance*100}%</b><small>✦ Polvere di stelle · 10%</small></div></div>
 </div>}
 {tab===2&&<><h3>Vetrina del giorno</h3><small>Rinnovo a mezzanotte.</small>
 {[...new Set([...today,...(w.flair||[]),11,12])].filter(i=>flair[i]).map(i=>{
 const [key,name,price]=flair[i],mine=w.flair?.includes(i),active=w.extras?.[key]===i+1
 return <div className="clubRow" key={i}><div><b className={'sample '+key+(i+1)}>{name}</b><small>{labels[key]} · {mine?'Posseduto':price?'Esclusiva di oggi':['Archivio',null,'Ruota','Winter Pass · LV 30','Archivio'][i-9]}</small></div>
 {(mine||price>0)&&<button disabled={busy||(!mine&&price>w.coins)} onClick={()=>run('flair',{option:i,price,reset:active})}>{mine?active?'Rimuovi':'Attiva':price+' 🪙'}</button>}</div>
 })}</>}
 {tab===3&&<><h3>Ultime 20 mani</h3>{!w.recent?.length&&<p>Completa una mano per iniziare.</p>}
 {w.recent?.map((x,i)=><div key={i} className="clubRow"><div><b>{x.mode} · {x.win?'Vittoria':'Sconfitta'} {x.mvp?'★ MVP':''}</b><small>{new Date(x.time).toLocaleString('it-IT',{timeZone:'Europe/Rome'})} · {x.versus?.join(', ')}</small><small>{x.played||0} giocate · {x.draws||0} pescate</small></div></div>)}</>}
 {tab===4&&<><h3>Scontri con gli amici</h3>{!data.friends.length&&<p>Aggiungi un amico per confrontare i risultati.</p>}
 {data.friends.map(x=><Rival key={x.name} x={x}/>)}</>}
 {tab===6&&<Shame rows={data.shame}/>}
 </div>
}
export function Report({r}){
 if(!r.report?.length)return null
 return <details className="roundStats"><summary>★ MVP · {r.report[0].name} · Statistiche ▾</summary>
 {Object.entries({hits:'🎯 Più bersagliato',revenge:'🔥 Più vendicativo',counter:'⚡ Più contrattacchi',sent:'🌪 Più carte inflitte'}).map(([k,title])=>{const n=Math.max(...r.report.map(x=>x[k]||0));return n>0?<p key={k}>{title} · {r.report.filter(x=>x[k]===n).map(x=>x.name).join(', ')} ({n})</p>:null})}
 <table><thead><tr>{['Nome','Giocate','Pescate','Penalità','Dimenticanze','Punti'].map(x=><th key={x}>{x}</th>)}</tr></thead><tbody>
 {r.report.map(x=><tr key={x.name}><td>{x.name}</td>{['played','draws','hits','misses','score'].map(k=><td key={k}>{x[k]||0}</td>)}</tr>)}</tbody></table>
 <small>1 punto per carta giocata o fatta pescare, 2 per risposta o ULTIMA, −3 per dimenticanza.</small></details>
}
function SnowWheel({spin,rolling}){
 const gift=spin?.i===7&&(spin.label?.includes('Grinch')||spin.label==='250 monete')
 const angle=spin&&!gift?54+36*spin.i:0
 return <div className="snowDial" style={{'--stop':-angle+'deg'}}>
  <div className="snowPin" aria-hidden="true"/>
  <div className={'snowDisk'+(rolling?' turning':'')}>
   {[...prizes,'Grinch'].map((value,i)=>{
    const a=i===8?0:54+i*36
    return <div className="snowSlice" key={i} style={{'--a':a+'deg'}}>
     <div className="snowPrize"><span aria-hidden="true">{i===8?'🎁':i===7?'🌠':'🪙'}</span><b>{i===8?'Grinch':i===7?'Stelle':value}</b></div>
    </div>
   })}
  </div>
  <div className="snowHub" aria-hidden="true">❄</div>
  {Array.from({length:24},(_,i)=><i key={i} style={{'--angle':15*i+'deg'}} aria-hidden="true"/>)}
 </div>
}
function Rival({x}){
 const recent=x.history||[],n=x.games||0,w=x.wins||0
 let streak=0,best=0
 for(const m of recent){streak=m.win?streak+1:0;best=Math.max(best,streak)}
 return <article className="rivalStats"><h3>⚔️ {x.name}</h3>{!n?'Ancora nessuno scontro':<><div className="numbers">{[[n,'Sfide'],[w,'Mie vittorie'],[Math.round(w/n*100)+'%','Vittorie %'],[recent.filter(m=>m.win).length+'/'+recent.length,'Vittorie recenti'],[best,'Miglior serie recente']].map(([value,label])=><div key={label}><b>{value}</b><small>{label}</small></div>)}</div><small>Forma recente · ultime {recent.length} sfide</small></>}</article>
}
function Shame({rows}){
 const [selected,pick]=useState("peak")
 const captions={draws:'Carte pescate',hits:'Penalità subite',sent:'Carte fatte pescare',misses:'ULTIMA dimenticate',near:'Sconfitte a un passo dalla vittoria',slow:'Secondi medi per turno',peak:'Più carte in mano nello stesso momento'}
 const list=rows?.[selected]||[]
 return <div className="shameCompact">
 <div role="group" aria-label="Record">{['peak',...Object.keys(shame).filter(k=>k!=='peak')].map(k=><button key={k} aria-pressed={selected===k} onClick={()=>pick(k)}>{shame[k]}</button>)}</div>
 <h3>{captions[selected]}</h3>
 {list.length?list.map(({name,value},i)=><div className="shameRow" key={name}><span>{['👑','🥈','🥉'][i]||i+1}</span><b>{name}</b><strong>{value}{selected==='slow'?' s':''}</strong></div>):<p>Nessun record per ora</p>}
 </div>
}
