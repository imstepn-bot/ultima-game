import {memo} from 'react'

export const SnowHome=memo(function SnowHome(){
 return <div className="snowVista" aria-hidden="true">
 <svg viewBox="0 0 1440 340" preserveAspectRatio="none">
 <path fill="#776ad63b" d="M0 62L171 158L296 87L511 211L755 79L939 170L1200 42L1440 147V340H0Z"/>
 <path fill="#ccdfff33" d="M219 131L296 87L381 136L310 119L292 131L271 115ZM627 149L755 79L860 130L777 112L766 137L726 119ZM1090 101L1200 42L1351 110L1216 77L1190 97L1167 80Z"/>
 <path fill="#6254be" d="M0 177Q220 303 503 234T1063 245Q1238 297 1440 165V340H0Z"/>
 {Array.from({length:36},(_,i)=><g key={i} transform={'translate('+i*42+' '+(200+75*Math.sin(i*.09))+') scale('+(.33+(i*37%13)/22)+')'}>
 <path fill="#242055" d="M0 -155L-31 -81L-20 -85L-48 -32L-32 -36L-60 10H60L32 -36L48 -32L20 -85L31 -81Z"/>
 <path fill="#abc7ff" d="M0 -155L-28 -90L-9 -105L1 -93L10 -111L26 -95ZM-19 -85L-44 -39L-20 -53L-8 -47Z"/>
 </g>)}
 <path d="M0 197Q198 294 577 277T1128 303Q1324 295 1440 187V340H0Z" fill="#9397ef" stroke="#dcfaff" strokeWidth="8"/>
 <path fill="#505ab7" d="M0 281Q178 240 464 331L1000 340Q1304 244 1440 288V340H0Z"/>
 </svg>
 {[0,1,2].map(n=><div key={n} className="powderLayer" style={{animationDuration:[33,21,14][n]}}>{Array.from({length:42},(_,i)=><i key={i} style={{left:(i*37+n*11)%101+'%',top:((i*61+n*27)%100)/2+'%',fontSize:(n+1)*1.5+2}}/>)}</div>)}
 </div>
})
export function Garland(){
 return <svg className="snowLights" viewBox="0 0 420 55" aria-hidden="true">
 <path d="M0 1Q210 55 420 1" stroke="#251549" strokeWidth="3" fill="none"/>
 {Array.from({length:13},(_,i)=>{
 const t=(i+.5)/13
 return <g key={i} transform={'translate('+420*t+' '+(1+108*t*(1-t))+') rotate('+(t*44-22)+')'}>
 <path stroke="#301951" strokeWidth="5" d="M0 0v7"/>
 <ellipse cy="12" rx="4" ry="6" fill={['#ffc760','#ff758e','#8afbdc','#b6cbff'][i%4]}/>
 </g>})}</svg>
}
export function Snowman({blue=false}){
 const c=blue?'#1f9bbb':'#ed375c',edge=blue?'#17558c':'#a51e50'
 return <svg aria-hidden="true" className={'snowPal '+(blue?'icePal':'berryPal')} viewBox="0 0 120 148">
 <ellipse cx="60" cy="139" rx="55" ry="8" fill="#b9ddff"/>
 <g stroke="#281748" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
 <path d="M36 103L9 77M18 86L6 86M84 105L107 82M104 85L115 86" stroke="#512940" strokeWidth="5"/>
 <path d="M60 72C10 72 3 143 60 141C117 143 110 72 60 72" fill="#c6e7ff"/>
 <ellipse cx="56" cy="104" rx="30" ry="28" fill="white" stroke="none"/>
 <path fill={edge} d="M73 80L99 112L82 119L68 88Z"/>
 <rect x="28" y="74" width="65" height="17" rx="8" fill={c}/>
 <path d="M44 76V89M53 76V89M77 76V89" stroke="white"/>
 <g transform={blue?'rotate(9 60 59)':'rotate(-9 60 59)'}>
 <ellipse cx="60" cy="57" rx="36" ry="29" fill="#ecfaff"/>
 <path d="M30 43Q29 5 66 13Q94 11 94 44Z" fill={c}/>
 <circle cx="69" cy="12" r="10" fill="white"/>
 <path d="M37 33L46 24L56 32L67 23L78 31L85 26" stroke="#ffedb1" fill="none"/>
 <rect x="22" y="34" width="76" height="14" rx="7" fill={blue?edge:'white'}/>
 <g fill="#301d4d"><ellipse cx="49" cy="59" rx="2" ry="3"/><ellipse cx="77" cy="59" rx="2" ry="3"/></g>
 <path fill="#ff923a" stroke="#c45a21" strokeWidth="2" d="M61 60Q55 65 62 68L76 65Z"/>
 <path d="M53 72Q61 79 70 72" fill="none"/>
 <path d="M36 67h5M82 67h5" stroke="#ff94ac" strokeWidth="5"/>
 </g>
 {blue?<g transform="rotate(13 64 110)"><rect x="49" y="94" width="26" height="36" rx="4" fill="#7845db" stroke="white"/><text transform="translate(124 0) scale(-1 1)" x="62" y="118" textAnchor="middle" fill="white" stroke="none" fontWeight="900" fontSize="18">7</text></g>:<path strokeWidth="7" d="M60 102v.1M60 118v.1"/>}
 </g></svg>
}
