import adam from './eternia0'
import skull from './eternia1'
import teela from './eternia2'
const art=[adam,skull,teela]
export const heroSprite=x=>art[x.hero][x.piece]
function Power({i,back}){
 const tint=['#36caff','#44ff68','#ffbb28'][i]
 return <g className="nen nen3" transform={back?'scale(1 .76)':undefined}>
 {Array.from({length:16},(_,n)=>{
 const t=n*Math.PI/8
 return <g key={n} transform={'translate('+(110+96*Math.cos(t))+' '+(108+95*Math.sin(t))+') rotate('+n*22.5+')'}>
 <g className="nenMote" style={{animationDelay:-n*.21+'s',filter:'drop-shadow(0 0 3px '+tint+')'}}>
 <path stroke={tint} strokeWidth="2" fill={i?'#ffffcb':'none'} d={['M-2 -18L5 -6L-3 -3L8 4L-1 6L-2 19M5 -6L12 -11','M-5 10Q-9 -5 10 -10Q0 0 7 3Q9 12 -5 10','M-11 0L-2 -2L0 -8L2 -2L11 0L2 2L0 8L-2 2Z'][i]}/>
 </g></g>})}</g>
}
export default function Eternia({item,back}){
 const {hero:i,piece:p}=item
 if(p===3)return <Power i={i} back={back}/>
 if(back&&p===2)return <g stroke="#191027" strokeWidth="3" strokeLinejoin="round">
 <path fill={['#f39758','#679af7','#fff2e9'][i]} d="M8 172Q9 126 75 110H145Q211 126 212 172Z"/>
 <path fill={['#879ac8','#592895','#fdbc2e'][i]} d={i===2?'M26 124L68 103H152L194 124L169 130L159 168L154 127Q110 147 66 127L61 168L51 130Z':'M33 115L60 108L110 132L160 108L187 115L136 143L169 173H140L110 153L80 173H51L84 143Z'}/>
 </g>
 if(back&&p===1)return <g stroke="#1b1022" strokeWidth="3">
 {i===2&&<ellipse cx="110" cy="28" rx="39" ry="26" fill="#b43a17"/>}
 <g transform={i===2?"translate(0 26) scale(1 .8)":undefined}><path fill={["#ffb008",'#692598','#982710'][i]} d={i===1?'M110 6Q160 13 178 76L202 118L110 145L18 118L42 76Q60 13 110 6Z':'M110 15Q170 13 181 79Q196 116 162 122L166 113Q110 142 54 113L58 122Q24 116 39 79Q50 13 110 15Z'}/>
 <path fill="none" stroke="#fff4" strokeWidth="6" d="M55 71Q70 30 110 27M135 32Q159 45 164 61"/>
 <path fill="none" stroke="#17082555" d="M66 79Q58 98 68 114M154 79Q162 98 152 114M82 103Q110 119 138 103"/>
 </g></g>
 const [x,y,w,h]=[i===1?[53,32,114,112]:[38,28,144,122],[[17,0,186,134],[15,5,190,166],[24,0,172,158]][i],[7,125,206,106]][p]
 return <image href={heroSprite(item)} x={x} y={y} width={w} height={h} preserveAspectRatio="none"/>
}
