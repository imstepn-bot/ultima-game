import {useId} from 'react'
import Accessories from './Accessories'
import {equipped} from './shop'
import {hairs,shirts,tones,full} from './look'
export default function Back({avatar}){
let [s,h,c,a,g,,cut,o]=full(avatar),hat=equipped(avatar,0),suit=equipped(avatar,2),hair=equipped(avatar,1)?.color||hairs[h],coat=suit?.color||shirts[c],skin=tones[s]
const id=useId(),accent=equipped(avatar,1)?.accent
return <svg className="backview" viewBox="0 0 220 166" aria-label="Tu, di spalle"><defs><linearGradient id={id} x2="0" y2="1"><stop offset="55%" stopColor={hair}/><stop offset="100%" stopColor={accent||hair}/></linearGradient></defs><g stroke="#1b0e2b" strokeWidth="3" strokeLinejoin="round">
<path d="M7 170Q8 124 55 115L80 108H140L165 115Q212 124 213 170Z" fill={coat}/>
<path d="M51 116Q110 178 169 116L145 100H75Z" fill={coat}/>
<path d="M25 151L53 165M195 151L167 165" stroke={o===1?'white':'#21102c44'} strokeWidth="9"/>
<rect x="83" y="86" width="54" height="45" rx="18" fill={skin}/>
<rect x="46" y="67" width="128" height="32" rx="16" fill={skin}/>
{g===1&&cut===4&&[53,167].map(x=><circle key={x} cx={x} cy="38" r="29" fill={hair}/>)}
<path fill={accent?'url(#'+id+')':hair} d={g?(cut===4?'M110 10Q198 10 163 99Q110 142 57 99Q22 10 110 10Z':'M110 7Q48 6 49 72L32 '+(cut===0?122:171)+' Q110 '+(cut===0?140:148)+' 188 '+(cut===0?122:171)+' L171 72Q172 6 110 7Z'):['M57 92L38 64 48 62 32 27 66 34 68 8 103 20 141 4 136 23 182 18 174 49 187 42 160 98 133 119 110 112 86 119Z','M55 92Q31 49 64 26Q124 -13 169 35Q177 63 161 100Q113 139 55 92Z','M55 91C23 -12 197 -12 165 91L140 114H80Z','M54 90Q25 77 45 53Q31 24 65 25Q75 1 101 14Q119 0 144 15Q175 9 172 38Q202 49 164 93Q110 145 54 90Z','M55 92Q25 40 77 31L89 5 112 15 139 4 145 36Q188 41 163 98L110 124Z'][cut]}/>
<path d="M64 49Q100 23 154 44M78 61Q102 46 122 50" fill="none" stroke="#fff2" strokeWidth="9" strokeLinecap="round"/>
{a===3&&<path d="M73 33L66 3 95 19 110 2 126 19 154 3 147 33Z" fill="#ffcc47"/>}
{!hat&&a===4&&!g&&<path d="M48 91C25 -17 195 -17 172 91" stroke="#1f193c" strokeWidth="14" fill="none"/>}
{!hat&&a===5&&!g&&<path d="M47 58Q110 47 173 58V74H47Z" fill="#f54257"/>}
{!hat&&g===1&&a>=4&&<path d="M110 57L77 38V75L110 62 143 75V38Z" fill={!hat&&a===4?'#ff5588':'#fff1c9'}/>}
<Accessories item={hat} back/></g></svg>}
