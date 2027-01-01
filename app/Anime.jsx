import Robin from "./Robin"
import {useId} from "react"
import op0 from './op0'
import op1 from './op1'
import op2 from './op2'
import op3 from './op3'
import op4 from './op4'
import op5 from './op5'
import op6 from './op6'
import op7 from './op7'
import op9 from './op9'
import silver from './anime0'
import orange from './anime1'
import bells from './anime2'
import neon from './anime3'
const sets=[silver,orange,bells,neon,op0,op1,op2,op3,op4,op5,op6,op7,[],op9]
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
const crowns=[[4,3,212,124],[20,1,180,123],[4,3,212,182],[20,0,180,123],[4,3,212,133],[16,1,188,135],[10,3,200,146],[1,2,218,139],[13,1,194,189],[11,5,198,129]]
function Pirate({item,back,under}){
 const n=item.hero-4,p=item.piece
 const [x,y,w,h]=[[2,4,7,9].includes(n)?[42,36,136,119]:[36,35,148,122],crowns[n],n===9?[13,130,194,101]:[7,126,206,100],[0,1,220,back?162:217]][p]
 const img=p===3?<image href={animeIcon(item)} x={x} y={y} width={w} height={h} preserveAspectRatio="none"/>:<PirateTexture href={animeIcon(item)} x={x} y={y} width={w} height={h}/>
 const clip='locks'+useId().replace(/:/g,'')
 if(n===8&&p===3)return <g className="animeGlow pirateAura8" transform={back?"scale(1 .75)":undefined}><Robin part={3}/></g>
 if(n===8&&p<3)return back&&p===0?null:<Robin part={p} back={back}/>
 // Keep only bangs and the brim in front of the face.
 if(!back&&p===1&&layers[n]){
 const {front,rear}=layers[n]
 return <><defs><clipPath id={clip}><path d={under?rear:front}/></clipPath></defs><g clipPath={'url(#'+clip+')'}>{img}</g></>
 }
 if(p===3)return <g className={'animeGlow pirateAura'+n}>{img}{n===9&&<g className="cloudStars" stroke="none" fill="#fff">{[0,60,120,180,240,300].map(a=><path key={a} transform={'rotate('+a+' 110 110)'} d="M110 3L112 13L119 15L112 17L110 25L108 17L101 15L108 13Z"/>)}</g>}</g>
 if(!back)return <>{img}{p===0&&n===3&&<g stroke="#281624" strokeWidth="2"><path d="M64 89L96 95Q74 107 64 89" fill="#fff"/><circle cx="80" cy="95" r="3"/><path d="M65 85L97 91"/></g>}{p===0&&n===1&&<path d="M169 116L171 130M173 115L176 129M177 114L181 127" stroke="#ffc334" strokeWidth="3"/>}</>
 if(p===1){
 const width=[214,154,180,158,208,184,164,206,164,190][n]
 return <>{n===7&&<ellipse cx="110" cy="91" rx="57" ry="43" fill="#db914d" stroke="#44202a"/>}<PirateTexture href={sets[item.hero][4]} x={(220-width)/2} y="1" width={width} height={n===2||n===8?164:132} preserveAspectRatio="none"/></>
 }
 const color=['#c11e2b','#104638','#ffbf93','#232234','#f88419','#ffc60d','#231b2f','#fff5dc','#252c9b','#f4f3ff'][n]
 return <g stroke="#1b1024" strokeWidth="3" strokeLinejoin="round">
 <path d="M6 169Q9 127 55 117L84 103H136L165 117Q211 127 214 169Z" fill={color}/>
 {n===2&&<path d="M49 120L53 154H167L171 120M49 146H171" fill="none" stroke="#2c69bc" strokeWidth="8"/>}
 {n===7&&<path d="M54 120V167M90 110V167M130 110V167M166 120V167" stroke="#faae18" strokeWidth="17"/>}
 {n===5&&<path d="M5 169Q9 120 62 116L55 169M215 169Q211 120 158 116L165 169" fill="#252036"/>}
 <path d={n===6?'M42 126L24 94Q110 50 196 94L178 126Q110 144 42 126Z':'M54 117Q110 132 166 117L155 133Q110 151 65 133Z'} fill={n===5?'#272335':n===2?'#ff9b27':color}/>
 <path d="M22 147Q36 151 40 165M198 147Q184 151 180 165" stroke="#ffffff40" fill="none"/>
 {n===4&&[0,1,2,3,4,5,6].map(k=><circle key={k} cx={65+15*k} cy={137-(k-3)**2} r="7" fill="#da3026"/>)}
 </g>
}
const layers={
 9:{color:'#d6c9fe',front:'M0 0H220V74Q185 68 170 88Q165 82 151 94L140 79L110 70L82 81L64 98Q55 80 46 92Q31 75 0 78Z',rear:'M0 0H220V150H0Z'},
 2:{color:'#87300f',front:'M0 0H220V81Q175 75 158 109Q158 67 126 80L116 85L82 57Q59 71 56 109Q46 84 0 94Z',rear:'M0 0H220V129Q215 162 188 165L192 157Q187 175 159 181Q167 172 165 166Q158 176 144 171L110 149L76 171Q62 176 55 166Q53 172 61 181Q33 175 28 157L32 165Q5 162 0 129Z'},
 4:{color:'#17101e',front:'M5 0H215V48Q215 83 178 79L158 101Q156 80 136 62L110 59L84 62Q64 80 62 101L42 79Q5 83 5 48Z',rear:'M5 0H215V48Q215 76 201 78L199 121L110 139L21 121L19 78Q5 76 5 48Z'},
 6:{color:'#6d0d1b',front:'M0 0H220V90L179 87Q163 90 155 108Q159 78 141 66L110 50L79 66Q61 78 65 108Q57 90 41 87L0 90Z',rear:'M0 0H220V155H0Z'}
}
export function HairUnderlay({item}){
 const layer=item?.onePiece&&layers[item.hero-4]
 if(!layer)return null
 return <><ellipse cx="110" cy="79" rx="66" ry="61" fill={layer.color} stroke="none"/><Pirate item={item} under/></>
}
// Smooth the alpha silhouette in large previews without blurring the face.
function PirateTexture(props){
 const id='edge'+useId().replace(/:/g,'')
 return <><defs><filter id={id} colorInterpolationFilters="sRGB">
 <feGaussianBlur stdDeviation=".68"/>
 <feComponentTransfer><feFuncA type="linear" slope="2" intercept="-.5"/></feComponentTransfer>
 <feComposite in="SourceGraphic" operator="atop"/>
 </filter></defs><image {...props} className="pirateTexture" style={{'--edge':'url(#'+id+')'}} preserveAspectRatio="none"/></>
}
