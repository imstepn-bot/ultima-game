import gon from './hunt0'
import killua from './hunt1'
import kurapika from './hunt2'
import hisoka from './hunt3'
const artwork=[gon,killua,kurapika,hisoka]
export const sprite=x=>artwork[x.hero][x.piece]
export function Piece({item,back=false}){
 const {hero:i,piece:p}=item
 const [x,y,w,h]=[[36,32,148,125],[[17,0,186,94],[20,0,180,109],[25,1,170,127],[23,1,174,109]][i],[5,129,210,106],[[1,98,49,118],[0,123,74,78],[73,147,75,60],[154,125,62,69]][i]][p]
 const img=<image href={sprite(item)} x={x} y={y} width={w} height={h} preserveAspectRatio="none"/>
 if(!back)return img
 if(p===3)return <g transform="translate(0 -38)">{img}</g>
 if(p===2)return <g stroke="#191025" strokeWidth="3" strokeLinejoin="round">
 <path d="M5 169Q8 130 45 119L78 108H142L175 119Q212 130 215 169" fill={['#368b19','#f9eeff','#1a2aab','#351937'][i]}/>
 <path d="M50 119L43 166M170 119L177 166M66 110Q110 137 154 110" stroke={['#fa5937','#613792','#ffd435','#fe3584'][i]} fill="none" strokeWidth="8"/>
 {i===3&&<path d="M110 128L126 145L110 161L94 145Z" fill="#fc326e"/>}</g>
 return <g transform="translate(0 -2)">
 <ellipse cx="110" cy="80" rx="64" ry="49" fill={['#10170b','#e2cbff','#e89d13','#8c124f'][i]}/>
 {img}
 <path d="M53 76Q110 97 167 76L152 112L137 108L110 131L86 108L74 113Z" fill={['#10130f','#f3e5ff','#ffcd28','#c21458'][i]} stroke="none"/>
 <path d="M77 82L95 108L90 91L118 115L114 94L145 80" fill="none" stroke="#fff4" strokeWidth="5"/>
 </g>
}
