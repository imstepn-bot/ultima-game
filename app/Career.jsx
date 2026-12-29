import {remainingSpin} from './countdown'
import {useClock} from './useClock'
import Avatar from './Avatar'
import {Club} from './Club'
import Player from './Player'
import {dress} from './shop'
import {useState,useEffect} from 'react'
import {grinchChance,spinReady,milestones,flair,labels,rotation,prizes,shame} from './career.js'
const tabs=['Statistiche','Ruota','Stili','Storico','Rivalità','Mensile','Hall of Shame','Trimestrale']
export default function Career({h,send,section,open}){
 const [tab,set]=useState(section==='Ruota giornaliera'?1:section==='Stili'?2:section==='Classifiche'?5:0),[busy,B]=useState(false),[roll,R]=useState(false)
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
 {['Profilo','Classifiche'].includes(section)&&<div className="clubTabs">{(section==='Profilo'?[0,3,4]:[5,7,6]).map(i=><button key={i} className={tab===i?'active':''} onClick={()=>set(i)}>{tabs[i]}</button>)}</div>}
 {tab===0&&<><Club h={h} send={send} start={0}/><details className="rulebox"><summary>🏆 Tornei privati · {w.cups||0}</summary>{!w.cups&&<p>Vinci un torneo privato per ottenere un trofeo permanente.</p>}{w.cupLog?.map(x=><p key={x.time}>🏆 {x.mode} · {new Date(x.time).toLocaleDateString('it-IT')}</p>)}</details>
 {!!w.gifts?.length&&<details className="rulebox"><summary>🎁 Regali ricevuti</summary>{w.gifts.map(x=><p key={x.time}>{x.name} · da {x.from}</p>)}</details>}<details className="rulebox"><summary>Obiettivi permanenti</summary>
 {milestones.map(([k,n,coins,title],i)=><div className="clubRow" key={i}><div><b>{title}</b><small>{Math.min(n,c[k]||0)} / {n} · {({games:'mani',wins:'vittorie',mvp:'MVP',played:'carte giocate'})[k]}</small></div><b>{w.badges?.includes(i)?'✓ ':''}{coins} 🪙</b></div>)}
 </details></>}
 {tab===1&&<div className="wheelRoom solstice">
 <SnowWheel spin={used?w.spin:null} rolling={used&&roll} />
 {used?<time role="timer" className="wheelTimer">{remainingSpin(left)}</time>:<button className="main" disabled={busy} onClick={()=>{R(true);run('spin')}}>Gira gratis</button>}
 {used&&<div className="lastWin" role="status">{w.spin.label}</div>}
 <div className="winterJackpot"><Player portrait avatar={dress([1,1,1,0,h.avatar?.[4]||0,0,1,1,0,0],{[(h.avatar?.[4]||0)+'-2']:'lime-knit-'+(h.avatar?.[4]||0),[(h.avatar?.[4]||0)+'-0']:'grinch-mask-'+(h.avatar?.[4]||0)})}/><div><b>🎁 Grinch + Natale alpino · {grinchChance*100}%</b><small>✦ Polvere di stelle · 10%</small></div></div>
 </div>}
 {tab===2&&<><h3>Vetrina del giorno</h3><small>Rinnovo a mezzanotte.</small>
 {[...new Set([...today,...(w.flair||[]),9,11,12,13])].filter(i=>flair[i]).map(i=>{
 const [key,name,price]=flair[i],mine=w.flair?.includes(i),active=w.extras?.[key]===i+1
 return <div className="clubRow" key={i}><div><b className={'sample '+key+(i+1)}>{name}</b><small>{labels[key]} · {mine?'Posseduto':price?'Esclusiva di oggi':['Top 3 mensile',null,'Ruota','Winter Pass · LV 30','Top 3 stagionale'][i-9]}</small></div>
 {(mine||price>0)&&<button disabled={busy||(!mine&&price>w.coins)} onClick={()=>run('flair',{option:i,price,reset:active})}>{mine?active?'Rimuovi':'Attiva':price+' 🪙'}</button>}</div>
 })}</>}
 {tab===3&&<><h3>Ultime 20 mani</h3>{!w.recent?.length&&<p>Completa una mano per iniziare.</p>}
 {w.recent?.map((x,i)=><div key={i} className="clubRow"><div><b>{x.mode} · {x.win?'Vittoria':'Sconfitta'} {x.mvp?'★ MVP':''}</b><small>{new Date(x.time).toLocaleString('it-IT',{timeZone:'Europe/Rome'})} · {x.versus?.join(', ')}</small><small>{x.played||0} giocate · {x.draws||0} pescate</small></div></div>)}</>}
 {tab===4&&<><h3>Scontri con gli amici</h3>{!data.friends.length&&<p>Aggiungi un amico per confrontare i risultati.</p>}
 {data.friends.map(x=><details key={x.name} className="rulebox"><summary>{x.name} · <span>{x.wins||0} vinte · {(x.games||0)-(x.wins||0)} perse</span></summary>{!x.history?.length&&<small>Nessuna mano recente</small>}{x.history?.map(y=><p key={y.time}>{new Date(y.time).toLocaleString('it-IT')} · {y.mode} · {y.win?'Vinta':'Persa'}</p>)}</details>)}</>}
 {[5,7].includes(tab)&&<SeasonBoard quarterly={tab===7} h={h}/>}
 {tab===6&&Object.entries(shame).map(([k,title],i)=><details key={k} className="rulebox"><summary>{title}</summary><small>{['Carte pescate','Penalità ricevute','Carte fatte pescare','ULTIMA dimenticati','Sconfitte con una carta','Secondi medi per azione'][i]}</small>{data.shame[k].map((x,j)=><div key={j} className="clubRow"><b>{j+1}. {x.name}</b>{x.value}</div>)}{!data.shame[k].length&&<small>Ancora nessun record</small>}</details>)}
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
export function Cup({cup}){
 return cup?<details className="cup"><summary>🏆 Tabellone · {cup.index+1}/{cup.matches.length}</summary>{cup.matches.map((x,i)=><p key={i}><b>{({8:'Quarti',4:'Semifinale',2:'Finale'})[x.size]}</b> · {x.names.map(y=>y||'…').join(' / ')} {x.winner?'→ '+x.winner:i===cup.index?'●':''}</p>)}</details>:null
}

function SeasonBoard({quarterly,h}){
 const {careerData:d,account:w}=h
 const id=quarterly?13:9, rows=(quarterly?d.leaders:d.current)||[]
 return <>
 <div className={'rankPrize '+(quarterly?'astral':'monthly')}>
 <div className={'badgePreview frame'+(id+1)}><Avatar value={h.avatar}/></div>
 <div><small>🏆 TOP 3 · {quarterly?'TRIMESTRE':'MESE'}</small><b>Cornice {quarterly?'Corona astrale':'Podio'}</b>
 <small>{w.flair?.includes(id)?'✓ Sbloccata · Stili':'Si sblocca nel periodo successivo'}</small></div>
 </div>
 <div className="periodHead"><b>{quarterly?d.season:d.month}</b><span>Vinte / Giocate</span></div>
 {rows.length===0&&<p>Ancora nessuna vittoria.</p>}
 {rows.map((x,i)=><div className={'seasonLine '+(x.name===h.name?'personal':'')} key={i}><strong>{['🥇','🥈','🥉'][i]||i+1}</strong><b>{x.name}</b><span>{x.wins} / {x.games}</span></div>)}
 <small>Solo classificate · A parità vince chi ha giocato meno.</small></>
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
