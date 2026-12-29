import {useId} from 'react'
import classic from './kitty0'
import berry from './kitty1'
import moon from './kitty2'
const art=[classic,berry,moon]
export const sprite=x=>art[x.hero][x.piece]
function Sparkles({i,back}){
 return <g className="nen nen3" strokeWidth="2" transform={back?'scale(1 .78)':undefined}>
 {[[21,36],[201,132],[28,158],[197,76],[15,111],[185,30],[36,12],[209,164]].map(([x,y],j)=>
 <g key={j} transform={'translate('+x+' '+y+')'}>
 <g className="nenMote" style={{animationDelay:-j*.36+'s'}}>
 {j>2?<path fill="#fff3a7" stroke="none" d="M0 -10L2 -2L8 0L2 2L0 10L-2 2L-8 0L-2 -2Z"/>:
 !i?<g stroke="#640d31"><path fill="#ff174d" d="M0 -7C-18 -14 -12 16 0 11C12 16 18 -14 0 -7Z"/><path fill="#88ed45" d="M0 -7Q0 -17 10 -14Q9 -7 0 -7"/><circle cx="-6" cy="-2" r="2" stroke="none" fill="white"/></g>:
 i===1?<path style={{filter:'drop-shadow(0 0 4px #ff5ba7)'}} stroke="white" fill="#ff64aa" d="M0 10C-25 -5 -7 -16 0 -6C7 -16 25 -5 0 10Z"/>:
 <path fill="#fff2b1" stroke="#fff9ef" d="M4 -12A12 12 0 1 0 12 4Q-7 9 4 -12"/>}
 </g></g>)}</g>
}
export default function Kitty({item,back}){
 const {hero:i,piece:p}=item
 if(back&&p===2)return <DressBack variant={i}/>
 if(p===3)return <Sparkles i={i} back={back}/>
 if(back&&!p)return <g stroke="#371823" strokeWidth="3" fill="#fffafa">
 <path d="M35 53Q22 1 44 8Q55 9 79 21Q110 16 141 21Q165 9 176 8Q198 1 185 53C217 104 169 130 110 130S3 104 35 53Z"/>
 <path d="M42 76L14 72M42 86L15 91M46 96L24 106M178 76L206 72M178 86L205 91M174 96L196 106"/></g>
 const [x,y,w,h]=[[9,20,202,137],i===2?[29,0,162,94]:[115,3,86,68],[15,134,190,92]][p]
 return <image transform={back&&p===1?'translate(220 0) scale(-1 .86)':undefined} href={sprite(item)} x={x} y={y} width={w} height={h} preserveAspectRatio="none"/>
}

function DressBack({variant}){
 const id=useId().replace(/:/g,'')
 const check='url(#'+id+')'
 return <g stroke="#391529" strokeWidth="3" strokeLinejoin="round">
 <defs><pattern id={id} width="18" height="18" patternUnits="userSpaceOnUse" stroke="none">
 <rect width="18" height="18" fill="#fff3f6"/>
 <path fill="#fa397a" opacity=".45" d="M0 0H9V18H0Z"/>
 <path fill="#fa397a" opacity=".45" d="M0 0H18V9H0Z"/>
 </pattern></defs>
 {variant===1?<g fill={check}>
 {[0,1].map(side=><g key={side} transform={side?'translate(220 0) scale(-1 1)':undefined}>
 <path fill="#fff2ed" d="M19 150Q10 163 25 162Q32 176 43 165L56 151Z"/>
 <path d="M68 113C40 101 3 132 17 151Q36 164 58 157Z"/>
 <path d="M22 146Q20 135 34 125" fill="none" stroke="#fff9" strokeWidth="5"/>
 </g>)}
 <path d="M58 112Q68 130 47 176H173Q152 130 162 112Q110 99 58 112Z"/>
 <path d="M57 115Q110 156 163 115L149 105H71Z" fill="#fff7ed"/>
 <path d="M64 145L60 169M156 145L160 169" stroke="#97235355"/>
 </g>:variant===0?<g>
 <path fill="#fff6ef" d="M10 158Q35 108 68 108H152Q185 108 210 158L184 178H36Z"/>
 <path stroke="#e52646" strokeWidth="9" d="M28 135L63 156M18 150L50 170M192 135L157 156M202 150L170 170"/>
 <path fill="#36509d" d="M44 174L66 104H84L81 137H139L136 104H154L176 174Z"/>
 <path stroke="#a9c5ff" fill="none" d="M55 170L73 111M147 111L165 170M80 144H140"/>
 </g>:<g>
 <path fill="#583486" d="M9 168Q33 115 73 107H147Q187 115 211 168Z"/>
 <path fill="#fff1ee" d="M43 114Q37 134 64 132Q83 147 110 136Q137 147 156 132Q183 134 177 114Z"/>
 <path stroke="#ffe896" fill="none" strokeWidth="1.5" d="M39 158L70 145L97 161L136 146L180 159M136 138L138 144L145 146L138 148L136 155L134 148L127 146L134 144Z"/>
 </g>}
 </g>
}
