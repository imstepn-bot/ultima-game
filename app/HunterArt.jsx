import gon from './hunt0'
import killua from './hunt1'
import kurapika from './hunt2'
import hisoka from './hunt3'
const artwork=[gon,killua,kurapika,hisoka]
export const sprite=x=>artwork[x.hero][x.piece]
export function Piece({item,back=false}){
 const {hero:i,piece:p}=item
 if(p===3)return <HunterAura hero={i} back={back}/>
 const [x,y,w,h]=[[36,32,148,125],[[17,0,186,94],[20,0,180,109],[25,1,170,127],[23,1,174,109]][i],[5,129,210,106]][p]
 const img=<image href={sprite(item)} x={x} y={y} width={w} height={h} preserveAspectRatio="none"/>
 if(!back)return img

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

function HunterAura({hero,back}){
 const tint=['#71ff67','#52dcff','#ff3658','#ff65cf'][hero]
 return <g className={'nen nen'+hero} stroke="none" style={{color:tint}} transform={back?'scale(1 .74)':undefined}>
 {[0,1].map(side=><g key={side} transform={side?'translate(220 0) scale(-1 1)':undefined}>
 <g className="nenWave" style={{animationDelay:side?'-.54s':'0s'}}>
 {hero===0?<><path fill={tint} opacity=".81" d="M37 200Q-6 166 14 114L19 132Q6 84 32 40Q22 88 35 112L25 106Q18 148 39 158L27 159Z"/><path fill="#edff93" d="M23 171Q7 141 23 107Q16 145 33 161L24 156Z"/></>:
 hero===1?<><path d="M38 26L12 87L31 76L7 147L31 130L18 186" stroke={tint} strokeWidth="7" fill="none"/><path d="M38 26L12 87L31 76L7 147L31 130L18 186M20 111L7 103L5 75" stroke="white" strokeWidth="2" fill="none"/></>:
 hero===2?<><path d="M45 31Q-26 104 42 184Q-9 102 45 31" fill={tint}/><path d="M19 79L31 103L19 128L7 103Z" fill="#ad0026" stroke="#ffda82" strokeWidth="2"/><path d="M19 88L23 104L19 116L14 103Z" fill="#fff2b5"/></>:
 <path d="M39 184C-29 122 73 83 21 43C60 95-5 100 8 151Q13 174 39 184" fill={tint}/>}
 </g>
 {[0,1,2].map(j=><g key={j} transform={'translate('+[47,15,37][j]+' '+[32,82,152][j]+')'}>
 <g className="nenMote" style={{animationDelay:-(side*.43+j*.61)+'s'}}>
 {hero===3&&j!==1?<path d="M0 -12L3 -4L13 -4L5 2L8 12L0 6L-8 12L-5 2L-13 -4L-3 -4Z" fill={side?'#73efff':tint} stroke="white" strokeWidth="1.5"/>:<path fill="#fff" d="M0 -9L2 -2L8 0L2 2L0 9L-2 2L-8 0L-2 -2Z"/>}
 </g></g>)}
 </g>)}</g>
}

export function HunterArms({body,face,skin,count}){
 const i=body.hero
 const skinTone=face?['#ffceab','#ffdeca','#ffdbc4','#ffe1d8'][face.hero]:skin
 const sleeve=['#488f22','#5c3687','#f7f3ff',skinTone][i]
 const trim=['#ed5429','#321b50','#f8c831',null][i]
 // Follow the outer edge of the card fan at finger height.
 const angle=Math.min(36,(count-1)*7)*Math.PI/180
 const wrist=110-26*Math.cos(angle)-53*Math.sin(angle)-9-Math.max(0,8-(count-1)*4)
 return <g stroke="#211326" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
 {[false,true].map(right=><g key={String(right)} transform={right?'translate(220 0) scale(-1 1)':undefined}>
  <g transform={'translate('+wrist+' 182)'}>
   <path d="M-9 5Q-4 -9 6 -13L26 -19C34 -21 36 -13 29 -10L33 -11C40 -12 41 -4 35 -2C41 1 36 7 31 8C32 13 24 15 18 17Q7 21 -3 15Z" fill={skinTone}/>
   <path d="M-5 7Q5 18 25 12L15 17Q3 20 -4 14Z" fill="#ae574737" stroke="none"/>
   <path d="M29 -10L14 -6M35 -2L17 2M31 8L19 10" stroke="#874638" strokeWidth="1.8" fill="none"/>
  </g>
  <path d={`M12 193Q20 184 ${wrist-5} 175Q${wrist+7} 181 ${wrist+10} 200Q${wrist-5} 218 25 220Q-3 222 12 193Z`} fill={sleeve}/>
  <path d={`M10 204Q13 219 ${wrist+6} 201Q${wrist-9} 217 23 218Q10 218 10 204`} fill="#30133a38" stroke="none"/>
  <path d={`M18 197Q24 190 ${wrist-13} 185`} fill="none" stroke="#ffffff62" strokeWidth="3"/>
  {trim&&<g transform={'translate('+wrist+' 182)'}>
    <path d="M-13 -4L-5 -9Q8 -1 12 18L4 24Q0 6 -13 -4Z" fill={trim}/>
    {i===2&&<path d="M-8 -5Q4 4 8 20" fill="none" stroke="#1c2b9c" strokeWidth="3"/>}
  </g>}
 </g>)}
 </g>
}
