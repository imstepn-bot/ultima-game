import {memo} from 'react'
import {powers} from './hand'

const themes={
 Classica:['#ffdf89','✦'],Veloce:['#5cfcff','ϟ'],Squadre:['#79ffdc','◆'],
 Sopravvivenza:['#adff88','✧'],HARD:['#ff835f','✸'],'HARD a coppie':['#ffac51','◆'],
 Vendetta:['#ff749e','↩'],'HARD Extreme':['#d99aff','ϟ'],Pandemonio:['#ff92ea','✦']
}
const center=[500,500]
function position(i,n,mine){
 const j=(i-Math.max(0,mine)+n)%n,a=j*2*Math.PI/n
 if(!j)return mine<0?[100,840]:[500,815]
 return [500-(n>5?420:390)*Math.sin(a),(n>5?490:520)+(n>5?270:290)*Math.cos(a)]
}
function Flight({from,to,delay=0,card=false,bend=90}){
 const [x,y]=from,[u,v]=to
 const len=Math.max(1,Math.hypot(u-x,v-y))
 const path='M'+x+' '+y+' Q'+((x+u)/2+(v-y)*bend/len)+' '+((y+v)/2-(u-x)*bend/len)+' '+u+' '+v
 return <g>
  <path d={path} fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" pathLength="100" className="fxTrace" style={{animationDelay:delay+'s'}}/>
  <g opacity="0">
   <animateMotion path={path} begin={delay+'s'} dur=".69s" fill="freeze"/>
   <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.8;1" begin={delay+'s'} dur=".69s"/>
   {card?<g><animateTransform attributeName="transform" type="rotate" from="-22" to="198" dur=".69s" begin={delay+'s'}/><rect x="-18" y="-25" width="36" height="50" rx="6" fill="#34186b" stroke="white" strokeWidth="3"/><ellipse rx="11" ry="17" transform="rotate(32)" stroke="currentColor" strokeWidth="4" fill="none"/></g>:<path fill="white" d="M0 -19L5 -5L18 0L5 5L0 19L-5 5L-18 0L-5 -5Z"/>}
  </g>
 </g>
}
function Action({r,at,active,mark}){
 const e=r.last,from=at(e.from),v=e.k===0?r.tops[0].v:''
 const dest=e.target!=null?at(e.target):center
 const swapping=['Terremoto','⟳','⇆'].includes(v)
 const group=v==='⇆'?[e.from,e.target]:active
 const title=e.revenge?'↩ Vendetta':e.place?'★ '+e.place+'° posto':e.combo>1?'×'+e.combo+' Combo':powers[v]?powers[v][0]+' '+v:({S:'⊘ Salta',R:'⇄ Inverti','★':'✦ Cambio colore','⇆':'Scambio','⟳':'Rotazione'})[v]
 const symbol=({Gelo:'❄',Jolly:'⬡',Bomba:'✸',R:r.dir===1?'↻':'↺',S:'⊘','★':'✦'})[v]||mark
 return <>
 <svg viewBox="0 0 1000 1000" preserveAspectRatio="none">
 {swapping?group.map((i,j)=><Flight key={i} from={at(i)} to={at(group[(j+r.dir+group.length)%group.length])} card bend={120}/>):
 v==='Furto'?Array.from({length:e.stolen},(_,j)=><Flight key={j} from={dest} to={from} delay={j*.13} card/>):
 e.revenge?<Flight from={from} to={dest} bend={180}/>:
 e.draw?null:<><Flight from={from} to={center} bend={36}/>{e.target!=null&&<Flight from={center} to={dest} delay={.2} card={v.startsWith('+')}/>}</>}
 {e.target!=null&&<circle cx={dest[0]} cy={dest[1]} r="82" stroke="currentColor" strokeWidth="5" fill="none" className="fxTarget"/>}
 </svg>
 {!e.draw&& !['+4','+7','+10'].includes(v)&&<div className="fxFlare">{Array.from({length:title?12:6},(_,j)=><i key={j} style={{'--ray':(j*360/(title?12:6))+'deg','--reach':(j%2?16:21)+'cqw'}}>{symbol}</i>)}</div>}
 {title&&<strong className="fxTag">{title}</strong>}
 </>
}
export default memo(function TableFX({r,mine,colors,seconds}){
 const at=i=>position(i,r.players.length,mine)
 const active=r.players.flatMap((p,i)=>p.out?[]:[i])
 const mode=r.choice==='HARD a coppie'?r.choice:r.mode
 const [accent,mark]=themes[mode]||themes.Classica
 const [x,y]=at(r.turn),top=r.tops[0]
 const tone=colors[top.color??top.c]
 const e=r.last
 const show=e?.seq===r.seq&&e.at&&r.now-e.at<1550
 const team=r.mode==='Squadre'&&r.players.findIndex((p,i)=>i!==r.turn&&p.team===r.players[r.turn].team)
 return <div aria-hidden="true" className={'tableFX'+(r.frozen?' icy':'')+(seconds<=2?' hurry':'')} style={{'--accent':r.frozen?'#86efff':accent,'--play':powers[top.v]?.[2]||tone}}>
 <svg viewBox="0 0 1000 1000" preserveAspectRatio="none">
 <ellipse cx="500" cy="505" rx="310" ry="199" stroke="var(--accent)" strokeWidth="3" strokeDasharray={mode==='Veloce'?'54 18':mode.startsWith('HARD')?'4 9 23 9':'2 14'} strokeLinecap="round" fill="none" className="fxOrbit" style={{animationDirection:r.dir===1?'normal':'reverse',animationDuration:mode==='Veloce'?'3s':'12s'}}/>
 {team>=0&&team!==false&&[r.turn,team].map(i=><path key={i} transform={'translate('+at(i).join(' ')+')'} d="M-68 46L-40 68H40L68 46" stroke="var(--accent)" opacity=".8" fill="none" strokeWidth="6"/>)}
 <g key={r.turn} transform={'translate('+x+' '+y+')'}><ellipse className="fxFocus" rx="88" ry="77" fill="none" strokeWidth="5" strokeDasharray="93 37"/></g>
 </svg>
 {r.frozen>0&&[0,1,2,3,4,5].map(j=><i key={j} className="fxSnow" style={{left:10+j*16+'%',animationDelay:-j*.7+'s'}}>❄</i>)}
 {show&&<Action key={r.round+'-'+r.seq} {...{r,at,active,mark}}/>}
 </div>
})
