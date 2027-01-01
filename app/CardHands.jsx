import {winterFabric} from './winterFabric'
import {trimColor} from './look'
export function CardHands({body,face,skin,count,coat,g,outfit,suit}){
 const fabric=body?null:winterFabric(suit)
 const i=body?.hero
 const tones=['#ffab70','#75aaff','#ffbb94']
 const skinTone=face?.onePiece?(face.hero===11?'#e69b4c':'#ffc088'):face?.anime?['#ffd19d','#ffd6ab','#f4ac76','#edaa74'][face.hero]:body?.ebrelin||face?.ebrelin?'#ffb679':body?.eternia?tones[i]:face?.eternia?tones[face.hero]:face?.kitty?'#fffafa':face?['#ffceab','#ffdeca','#ffdbc4','#ffe1d8'][face.hero]:skin
 const ink=trimColor(coat)
 const bare=g?[0,4].includes(outfit):[3,5].includes(outfit)
 const contrasting=g?outfit===6:[1,6,8].includes(outfit)
 const sleeve=body?.onePiece?['#c2262c','#154739','#ffbb90','#222133','#f58421','#302536','#201b30','#fbc232','#252782','#eeeaff'][i-4]:body?.anime?['#f5f6ff','#282436','#241e30','#ffcf14'][i]:body?.ebrelin?skinTone:body?.eternia?tones[i]:body?.kitty?['#fff5ed','#ffa7c5','#64388d'][i]:fabric?fabric[0]:body?['#488f22','#5c3687','#f7f3ff',skinTone][i]:bare?skinTone:contrasting?ink:coat
 const trim=body?.onePiece?['#f5c948','#101e18','#4380d1','#edbf43','#fac638','#ffc91c','#fff','#fff','#a097ff','#c7b1fc'][i-4]:body?.anime?['#3379ca','#eee9ea','#f6f1ff','#adf8ff'][i]:body?.ebrelin?null:body?.eternia?['#adbde4','#582e99','#ffc034'][i]:body?.kitty?['#ee2348','#fff3ed','#ffdf91'][i]:fabric?fabric[3]:body?['#ed5429','#321b50','#f8c831',null][i]:bare?null:contrasting?coat:outfit===12?'#ffc949':ink
 // Follow the outer edge of the card fan at finger height.
 const angle=Math.min(36,(count-1)*7)*Math.PI/180
 const wrist=110-26*Math.cos(angle)-53*Math.sin(angle)-9-Math.max(0,8-(count-1)*4)
 return <g stroke="#211326" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
 {[false,true].map(right=><g key={String(right)} transform={right?'translate(220 0) scale(-1 1)':undefined}>
  <g transform={'translate('+wrist+' 182)'}>
   {face?.kitty?<ellipse cx="13" cy="0" rx="23" ry="19" fill={skinTone}/>:<><path d="M-9 5Q-4 -9 6 -13L26 -19C34 -21 36 -13 29 -10L33 -11C40 -12 41 -4 35 -2C41 1 36 7 31 8C32 13 24 15 18 17Q7 21 -3 15Z" fill={skinTone}/>
   <path d="M-5 7Q5 18 25 12L15 17Q3 20 -4 14Z" fill="#ae574737" stroke="none"/>
   <path d="M29 -10L14 -6M35 -2L17 2M31 8L19 10" stroke="#874638" strokeWidth="1.8" fill="none"/></>}
  </g>
  <path d={`M12 193Q20 184 ${wrist-5} 175Q${wrist+7} 181 ${wrist+10} 200Q${wrist-5} 218 25 220Q-3 222 12 193Z`} fill={sleeve}/>
  <path d={`M10 204Q13 219 ${wrist+6} 201Q${wrist-9} 217 23 218Q10 218 10 204`} fill="#30133a38" stroke="none"/>
  <path d={`M18 197Q24 190 ${wrist-13} 185`} fill="none" stroke="#ffffff62" strokeWidth="3"/>
  {trim&&<g transform={'translate('+wrist+' 182)'}>
    <path d="M-13 -4L-5 -9Q8 -1 12 18L4 24Q0 6 -13 -4Z" fill={trim}/>
    {(fabric||!body?.anime&&!body?.eternia&&!body?.kitty&&i===2||!body&&[1,3,7,11].includes(outfit))&&<path d="M-8 -5Q4 4 8 20" fill="none" stroke={fabric?fabric[2]:body?"#1c2b9c":sleeve} strokeWidth="3"/>}
  </g>}
 </g>)}
 </g>
}
