import {useState} from 'react'
import {backs,bursts,titles,allowedTitle,metrics,logos,grades,grade,division,goods} from './perks'
export function Celebration({type=0}){
 if(!type||!bursts[type])return null
 return <div aria-hidden className={'celebrate fx'+type}>{Array.from({length:42},(_,i)=><i key={i} style={{'--x':(i*37%100)+'%','--angle':i*137+'deg','--hue':(i*61)%360,'--delay':(i%13)*.11+'s'}}>{['','▰','☄','◆','✦','❀','ϟ','☽','♛',null,'✧'][type]}</i>)}</div>
}
export function Club({h,send,start,embedded=false}){
 const [tab,T]=useState(start||0),[confirm,C]=useState(0),[logo,L]=useState(logos[0]),[preview,V]=useState(0),[busy,B]=useState(false)
 const [shop,setShop]=useState(false)
 const w=h.account
 if(!w)return <p>Caricamento…</p>
 const z=w.records||{},active=w.extras||{},stats=h.stats
 async function run(a,b){if(busy)return;B(true);try{await send(a,b)}finally{B(false);C(0)}}
 return <div className="club">
 <div className="clubHead"><b>{division(z.rating)} · {z.rating||0} pt</b><span>🪙 {w.coins}</span></div>
 {!embedded&&<div className="clubTabs">{['Statistiche','Squadre','Titoli','Dorsi','Animazioni'].map((l,i)=><button key={i} className={tab===i?'active':''} onClick={()=>{T(i);V(0)}}>{l}</button>)}</div>}
 {tab===0?<><div className="daily"><b>Bonus di accesso · +{w.login?.bonus||0} 🪙</b><small>{w.login?.streak||1} giorni consecutivi · Accredito automatico</small><div>{[15,20,25,30,40,50,100].map((n,i)=><b key={i} className={i===((w.login?.streak||1)-1)%7?'today':''}>{n}</b>)}</div></div>
 <div className="numbers">{[[stats.games,'Partite'],[stats.wins,'Vittorie'],[stats.games?Math.round(stats.wins/stats.games*100)+'%':'—','Vittorie %'],[z.run,'Serie attuale'],[z.streak,'Miglior serie'],[z.sent,'Carte fatte pescare'],[z.hard,'Vittorie HARD'],[z.ranked,'Classificate']].map(([n,label])=><div key={label}><b>{n||0}</b>{label}</div>)}</div>
 <small>Serie, penalità e titoli partono da questo aggiornamento. Le penalità accumulate contano per chi ha giocato l’ultima carta.</small>
 <h3>Rank competitivi</h3><p>+25 per vittoria, −10 per sconfitta o abbandono. Divisioni III, II e I a 0, 34 e 67 punti di ogni rank. Leggenda a 400 punti.</p>
 {grades.map((l,i)=><div className="clubRow" key={l}><b>{grade(z.rating)===l?'★ ':''}{l}</b>{i*100} pt</div>)}</>:tab===1?<><h3>Squadre permanenti</h3><p>Invita un compagno con il suo nome utente. Attiva Coppie fisse alla creazione della stanza. Se più coppie si sovrappongono ha priorità la più recente.</p>
 <form onSubmit={e=>{e.preventDefault();const f=e.currentTarget;run('club',{op:'create',partner:f.elements.namedItem("partner").value,label:f.elements.namedItem("label").value,logo})}}>
 <input required name="partner" maxLength={16} placeholder="Nome del compagno"/><input required name="label" maxLength={18} placeholder="Nome squadra"/>
 <select value={logo} onChange={e=>L(e.target.value)} aria-label="Logo">{logos.map(x=><option key={x}>{x}</option>)}</select><button disabled={busy}>Invita</button></form>
 {h.clubs?.map(x=><div key={x.id} className="clubRow"><div><b>{x.logo} {x.label}</b><small>{x.mate} · {x.accepted?x.wins+' vittorie su '+x.games:x.incoming?'Invito ricevuto':'In attesa'}</small>{x.accepted&&x.history?.length>0&&<details><summary>Ultime mani</summary>{x.history.map((m,i)=><small key={i}>{new Date(m.played).toLocaleDateString('it-IT')} · {m.win?'Vittoria':'Sconfitta'}</small>)}</details>}</div>
 {!x.accepted&&x.incoming&&<button disabled={busy} onClick={()=>run('club',{op:'accept',id:x.id})}>Accetta</button>}
 <button disabled={busy} onClick={()=>confirm===x.id?run('club',{op:'leave',id:x.id}):C(x.id)}>{confirm===x.id?'Conferma':x.accepted?'Sciogli':x.incoming?'Rifiuta':'Annulla'}</button></div>)}</>:tab===2?<><div className="titleSources">
 <button aria-pressed={!shop} onClick={()=>setShop(false)}>🏆 Missioni</button>
 <button aria-pressed={shop} onClick={()=>setShop(true)}>🪙 Acquistabili</button>
 </div>
 <div className="clubRow"><div><small>Titolo attivo</small><b>{titles[active.title||0][0]}</b></div>
 {!!active.title&&<button disabled={busy} onClick={()=>run('extra',{slot:'title',index:0})}>Rimuovi</button>}</div>
 {titles.map(([name,k,n],i)=>{
 if(!i||(k==='shop')!==shop)return null
 const progress=k==='owned'?w.owned.length:z[k]||0
 const buy=k==='shop'&&!allowedTitle(w,i)
 return <div className="clubRow" key={name}><div><b>{name}</b><small>{k==='shop'?(buy?'Titolo esclusivo':'Acquistato'):Math.min(progress,n)+' / '+n+' '+metrics[k]}</small></div><button disabled={busy||(buy?w.coins<n:!allowedTitle(w,i))} onClick={()=>run('extra',buy?{item:'title'+i,price:n}:{slot:'title',index:i})}>{buy?'Compra '+n+' 🪙':!allowedTitle(w,i)?'🔒':(active.title||0)===i?'✓ Attivo':'Usa'}</button></div>})}</>:<>
 <button onClick={()=>run('extra',{slot:tab===3?'deck':'fx',index:0})}>Ripristina stile base</button>
 {preview!==0&&<div className="showFx"><Celebration key={preview} type={preview}/><b>{bursts[preview]}</b></div>}
 {goods.filter(x=>x.slot===(tab===3?'deck':'fx')).map(x=>{
 const price=x.price,owned=w.owned.includes(x.id),back=x.slot==='deck'?backs[x.index]:null
 return <div className="clubRow" key={x.id}>{back?<i className="deckMini" style={{background:back[1],color:back[2]}}>{back[3]}</i>:<button onClick={()=>V(preview===x.index?0:x.index)}>{preview===x.index?'Ferma':'▶ Prova'}</button>}<div><b>{x.name}</b><small>{back?'Dorso':'Vittoria'}</small></div><button disabled={busy||(!owned&&w.coins<price)||active[x.slot]===x.index} onClick={()=>run('extra',{item:x.id,price})}>{active[x.slot]===x.index?'✓ Attivo':owned?'Attiva':'Compra '+price+' 🪙'}</button></div>})}</>}
 </div>
}
