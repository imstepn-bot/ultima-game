import r0 from './race0.js'
import r1 from './race1.js'
import r2 from './race2.js'
import r3 from './race3.js'
import r4 from './race4.js'
import r5 from './race5.js'
import r6 from './race6.js'
import r7 from './race7.js'
import r8 from './race8.js'
import r9 from './race9.js'
import r10 from './race10.js'
import {useId} from 'react'
const sprites=[r0,r1,r2,r3,r4,r5,r6,r7,r8,r9,r10]
export function Racer({item,playing}){
 return <image aria-label={item.name} href={sprites[item.index]} x="-18" y={playing?-9:0} width="256" height="220"/>
}
export function Rear({item,preview}){
 const id=useId().replace(/:/g,''),{color,trim,index}=item
 return <svg className={preview?'toon':'backview'} viewBox="0 0 220 166" aria-label={item.name}>
 <defs><linearGradient id={id} x2=".24" y2="1"><stop stopColor="white"/><stop offset=".17" stopColor={color}/><stop offset=".68" stopColor={color}/><stop offset="1" stopColor="#171633"/></linearGradient>
 <clipPath id={id+'crest'}><ellipse cx="110" cy="61" rx={index===0?18:38} ry={index===0?20:14}/></clipPath></defs>
 <g stroke="#150f26" strokeWidth="3" strokeLinejoin="round">
 <path d="M4 168Q9 131 68 122H152Q211 131 216 168" fill={color}/>
 <path d="M14 161L59 136L80 146M206 161L161 136L140 146" stroke={trim} strokeWidth="11" fill="none"/>
 <path d="M110 3Q184 3 184 73L171 114Q160 139 110 139T49 114L36 73Q36 3 110 3Z" fill={'url(#'+id+')'}/>
 <path d="M39 79L107 111L181 79L174 96L110 124L46 96Z" fill={trim}/>
 <path d="M44 98L109 129L176 98M54 43Q71 9 121 13" fill="none" stroke="#fff9" strokeWidth="5"/>
 <g clipPath={'url(#'+id+'crest)'}><image href={sprites[index]} width="310" height="265" x="-45" y={index===0?21:25}/></g>
 <path d="M86 134H134L141 147H79Z" fill={color}/>
 </g></svg>
}
