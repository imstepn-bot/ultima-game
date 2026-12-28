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
 const id=useId().replace(/:/g,'')
 const pose=playing&&[3,5,7,8].includes(item.index)
 return <g><defs><clipPath id={id}><path d="M0 0H220V118H190Q174 151 149 159V221H71V159Q46 151 30 118H0Z"/></clipPath></defs>
 {pose&&<path d="M5 219Q6 174 76 169H144Q214 174 215 219" fill={item.color}/>}
 <image clipPath={pose?'url(#'+id+')':undefined} aria-label={item.name} href={sprites[item.index]} x="-18" y={playing?-9:0} width="256" height="220"/></g>
}
export function Rear({item,preview}){
 const id=useId().replace(/:/g,''),{color,trim,index}=item
 return <svg className={preview?'toon':'backview'} viewBox="0 0 220 166" aria-label={item.name}>
 <defs><linearGradient id={id} x2=".24" y2="1"><stop stopColor="white"/><stop offset=".17" stopColor={color}/><stop offset=".68" stopColor={color}/><stop offset="1" stopColor="#171633"/></linearGradient>
</defs>
 <g stroke="#150f26" strokeWidth="3" strokeLinejoin="round">
 <path d="M4 168Q9 131 68 122H152Q211 131 216 168" fill={color}/>
 <path d="M14 161L59 136L80 146M206 161L161 136L140 146" stroke={trim} strokeWidth="11" fill="none"/>
 <path d="M110 3Q184 3 184 73L171 114Q160 139 110 139T49 114L36 73Q36 3 110 3Z" fill={'url(#'+id+')'}/>
 <path d="M39 79L107 111L181 79L174 96L110 124L46 96Z" fill={trim}/>
 <path d="M44 98L109 129L176 98M54 43Q71 9 121 13" fill="none" stroke="#fff9" strokeWidth="5"/>
 <Badge index={index}/>
 <path d="M86 134H134L141 147H79Z" fill={color}/>
 </g><Gloves item={item} back/></svg>
}
function Badge({index}){
 const key=useId().replace(/:/g,'')
 const dark='#121525',white='#fff'
 const marks=[null,
 <g fill={white}><circle cx="55" cy="25" r="22" stroke={white} strokeWidth="3" fill="none"/><path d="M55 3L59 23L74 36L55 29L36 36L51 23Z"/></g>,
 <path fill={dark} d="M5 30Q77 -8 99 10Q110 23 54 46Q94 11 5 30"/>,
 null,
 <g stroke={dark} strokeWidth="2"><path fill={white} d="M1 12H48L55 7L62 12H109L96 26L65 40L55 35L45 40L14 26Z"/><path fill="none" d="M9 19L38 23L26 30M101 19L72 23L84 30M31 19L45 38M79 19L65 38"/><rect x="28" y="13" width="54" height="15" fill={dark}/><text x="55" y="24" fontSize="8" textAnchor="middle" fill={white} stroke="none" fontWeight="bold">ASTON MARTIN</text></g>,
 <path fill={white} d="M8 32L34 16L30 26H47L78 3H92L83 26H105L95 33H80L75 46H62L67 33H50L33 46H20L37 33ZM59 26H70L75 13Z" fillRule="evenodd"/>,
 <path fill="#66eaff" d="M10 5H31L41 24L55 4L69 24L79 5H100L72 46L55 26L38 46Z"/>,
 null,
 <g stroke="#dc1234" strokeWidth="5" fill="none"><circle cx="55" cy="25" r="22"/><path d="M37 39L60 10M52 39L75 10M26 29H59"/></g>,
 <g fill="none" stroke={dark} strokeWidth="4">{[25,45,65,85].map(x=><circle key={x} cx={x} cy="25" r="16"/>)}</g>,
 <g fill={white}><path d="M4 8H106L94 35L55 45L16 35Z"/><path fill={dark} d="M11 12H99L89 31L55 40L21 31Z"/><path stroke={white} strokeWidth="3" d="M16 17H94M20 24H90M25 31H85M44 11V36M66 11V36M55 21V39"/></g>
 ]
 if([0,3,7].includes(index)){
 const [x,y,w,h,d]=index===0?[134,4,50,45,54]:index===3?[113,16,101,37,96]:[122,13,67,45,75]
 const outline=index===0?'M134 9Q159 0 184 9Q185 40 159 50Q132 38 134 9Z':index===3?'M114 22L130 24L148 18L159 15L172 18L193 24L212 22L208 36L214 52L180 46L162 54L139 46L114 52L117 35Z':'M128 14H183V43L191 57H121L131 41Z'
 return <svg x={110-d/2} y={61-d*h/w/2} width={d} height={d*h/w} viewBox={[x,y,w,h].join(' ')} overflow="hidden"><defs><clipPath id={key}><path d={outline}/></clipPath></defs><image clipPath={'url(#'+key+')'} href={sprites[index]} width="310" height="265"/></svg>
 }
 return <g transform="translate(55 36)" stroke="none">{marks[index]}</g>
}
export function Gloves({item,count,back=false}){
 const {color,trim}=item
 const shift=back?-23:count===1?5:count===2?3:0
 return <g stroke="#100f22" strokeLinejoin="round" strokeLinecap="round" strokeWidth="3">
 {[0,1].map(i=><g key={i} transform={i?'translate(220 0) scale(-1 1)':''}>
 <g transform={back?'translate(3 87) scale(.62) translate(-35 -95) rotate(-35 60 179)':'translate('+shift+' 0)'}>
 <path fill={color} d={'M'+(1-shift)+' 222Q8 193 42 178L71 204L60 222Z'}/>
 <path d="M39 184L45 166Q48 155 61 153L86 146Q99 146 94 156Q106 157 98 169Q107 174 96 181Q100 190 87 195L69 205Z" fill={color}/>
 <path fill="none" d="M94 156L72 163M98 169L76 175M96 181L77 187"/>
 <path d="M45 178L54 162L68 160L74 190L64 197Z" fill="#171c30" strokeWidth="2"/>
 <path d="M51 177L60 165L68 184L60 177L55 186Z" stroke="none" fill={trim}/>
 <path d="M34 174L76 202L65 214L24 187Z" fill={trim}/>
 <path d="M35 185L62 203M80 152L88 150" stroke="#fff" strokeWidth="3"/>
 </g></g>)}</g>
}
