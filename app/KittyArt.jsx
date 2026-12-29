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
 if(p===3)return <Sparkles i={i} back={back}/>
 if(back&&!p)return <g stroke="#371823" strokeWidth="3" fill="#fffafa">
 <path d="M35 53Q22 1 44 8Q55 9 79 21Q110 16 141 21Q165 9 176 8Q198 1 185 53C217 104 169 130 110 130S3 104 35 53Z"/>
 <path d="M42 76L14 72M42 86L15 91M46 96L24 106M178 76L206 72M178 86L205 91M174 96L196 106"/></g>
 const [x,y,w,h]=[[9,20,202,137],i===2?[29,0,162,94]:[115,3,86,68],back?[9,102,202,86]:[15,134,190,92]][p]
 return <image transform={back&&p===1?'translate(220 0) scale(-1 .86)':undefined} href={sprite(item)} x={x} y={y} width={w} height={h} preserveAspectRatio="none"/>
}
