import Pirate from "./Pirates"
export {HairUnderlay} from "./Pirates"
import silver from './anime0'
import orange from './anime1'
import bells from './anime2'
import neon from './anime3'
const sets=[silver,orange,bells,neon]
export const animeIcon=x=>sets[x.hero][x.piece]
export default function Anime({item,back}){
 const {hero:i,piece:p}=item
 if(item.onePiece)return <Pirate item={item} back={back}/>
 const [x,y,w,h]=[[36,32,148,125],[[18,0,184,121],[17,0,186,115],[1,2,218,129],[23,1,174,113]][i],[5,125,210,104],[0,back?-8:1,220,back?176:216]][p]
 const img=<image href={animeIcon(item)} x={x} y={y} width={w} height={h} preserveAspectRatio="none"/>
 if(p===3)return <g className={'animeGlow aura'+i}>{img}</g>
 if(!back)return img
 if(p===2)return <g stroke="#191527" strokeWidth="3" strokeLinejoin="round">
 <path d="M5 171Q10 125 46 118L80 106H140L174 118Q210 125 215 171" fill={['#242031','#292533','#201b2a','#ffce21'][i]}/>
 {i===0?<><path fill="#f3f5ff" d="M5 170Q9 120 62 114L141 171"/><path d="M16 157Q27 130 44 150T82 151M29 166Q42 150 54 164" fill="none" stroke="#387cc4" strokeWidth="6"/></>:i===1?<path d="M143 108L64 169H99L166 116Z" fill="#eee7e2"/>:i===2?<><path d="M19 157L29 124L21 126L54 109L45 118L80 108Q110 135 140 108L175 118L166 109L199 126L191 124L201 157L183 143L181 166H39L37 143Z" fill="#fffbff"/><path d="M94 141L110 129L126 141L110 156Z" fill="#211c26"/></>:<><path d="M48 106Q110 131 172 106L162 138Q110 153 58 138Z" fill="#fff"/><path d="M51 112Q110 135 169 112M14 147L41 155M179 155L206 147" stroke="#68e7ff" strokeWidth="7" fill="none"/><path d="M99 151H120L106 163H123" stroke="#252239" strokeWidth="4" fill="none"/></>}
 </g>
 const color=['#cec9ee','#f58216','#191626','#43262d'][i]
 return <g><path fill={color} d="M49 63Q110 14 171 63Q175 130 110 126Q45 130 49 63Z"/>
 {img}
 <path d="M53 72Q110 96 167 72L158 112L142 108L126 130L111 122L92 133L79 112L60 118Z" fill={color} stroke="none"/>
 {[0,1,2,3,4].map(n=><path key={n} transform={"translate("+(n*19)+" "+(n%2*4)+")"} d="M64 74Q57 96 76 112L71 98L82 107Q70 91 77 76" fill="#180d3224" stroke="none"/>)}
 {i===3&&<path d="M61 95L76 100L83 96L95 101M125 101L137 96L144 100L159 95" stroke="#96ff83" strokeWidth="5" fill="none"/>}</g>
}
