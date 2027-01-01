import {HairUnderlay} from "./Anime"
import {skinMotion} from './skinMotion'
import {CardHands} from './CardHands'
import {Piece} from './HunterArt'
import {Details,Earrings,Necklace,Cheeks,Lipstick,Liner} from './Details'
import {Coat,Arm,Aura} from './Winter.jsx'
import {Helmet,Plate,Glasses} from './Diamond'
import {Racer,Gloves} from './Racing'
import Creature,{BlockHands} from './Blocks'
import {backs} from './perks'
import {Face,Prism,Regalia} from './Atelier'
import Accessories from './Accessories'
import {equipped} from './shop'
import {Finish,Clothing,Hair,Extras,Trim,HatFit} from './Wardrobe'
import {useId} from 'react'
import {tones,hairs,shirts,eyes,eyeColor,eyeShape,full,coversHair} from './look'
function shade(color,factor){
return '#'+color.slice(1).match(/../g).map(x=>Math.round(parseInt(x,16)*factor).toString(16).padStart(2,'0')).join('')
}
export default function Player({mood,avatar,index=0,count=5,portrait=false,garment=false}){
const [hxFace,hxHair,hxBody,hxEffect,kittyHead]=[29,30,31,32,33].map(k=>equipped(avatar,k))
const [s,h,c,a,g,f,baseCut,outfit,bg,eye]=avatar?full(avatar):[index%4,index%4,index%5,0,index%2,index%3,index%5,index%4,0,index%5],skin=tones[s],cut=equipped(avatar,3)?.variant??(baseCut>=9?baseCut+4:baseCut),hat=equipped(avatar,0),suit=equipped(avatar,2),hair=equipped(avatar,1)?.color||(equipped(avatar,3)?.winter?equipped(avatar,3).color:hairs[h]),coat=hxBody?['#378c1c','#582882','#1932ac','#ffe2d6'][hxBody.hero]||shirts[c]:suit?.color||shirts[c],id='toon'+useId().replace(/:/g,'')
const special=equipped(avatar,13)
const shape=special?(g?1:2):eyeShape(eye),iris=eyes[eyeColor(eye)]
let long=g===1&&[1,2,3,14,15,18].includes(cut);let ref=k=>'url(#'+id+k+')'
const dye=equipped(avatar,1),mob=equipped(avatar,4)
const helmet=equipped(avatar,8),armor=equipped(avatar,9),glasses=equipped(avatar,11)
 const fitted=!!helmet||(!glasses&&coversHair(hat,a)),fit=fitted?'url(#'+id+'fit)':undefined
return <svg viewBox={garment?'0 119 220 104':!mob&&[hxHair,hxFace,hxBody].some(x=>x?.onePiece)?'-14 -28 248 250':'0 0 220 222'} className="toon">
<defs>{[skin,hair,coat].map((v,i)=>i===1&&!equipped(avatar,17)&&!dye?.winter&&dye?.level>=15?<Prism key={i} item={dye} id={id+i}/>:<linearGradient key={i} id={id+i} x1="0" x2="0" y1="0" y2="1"><stop stopColor={v}/><stop offset={i===1&&equipped(avatar,17)?'12%':'60%'} stopColor={v}/><stop offset="100%" stopColor={(i===1&&(equipped(avatar,17)?.color||equipped(avatar,1)?.accent))||shade(v,[.88,.75,.80][i])}/></linearGradient>)}</defs>
<g stroke="#201025" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
{mob?.racing?<Racer {...{g,f,skin,iris,mood}} item={mob} playing={!portrait}/>:mob?<Creature ornament={equipped(avatar,12)} item={mob} playing={!portrait&&count>0}/>:<g className={skinMotion(hxFace,hxHair,kittyHead,hxBody,hxEffect)}>{hxEffect?.anime&&<Piece item={hxEffect}/>}{!hxFace?.kitty&&!hxHair&&<g className="skinHead"><g clipPath={fit}><Trim g={g} cut={cut} paint={ref(1)}/>
{g===1&&cut===0&&<path d="M42 61Q17 95 39 134L181 134Q203 95 178 61" fill={ref(1)}/> }
{!fitted&&g===1&&cut===4&&<g fill={ref(1)}><circle cx="48" cy="41" r="31"/><circle cx="172" cy="41" r="31"/></g>}
{long&&<path d="M56 59Q14 156 28 204L54 190 170 205Q201 135 162 44" fill={ref(1)}/>}
</g></g>}<g className="skinChest" color={hxFace?.hero===11?"#e69b4c":hxFace?"#ffc6a5":skin}>{hxBody?<Piece item={hxBody}/>:suit?.winter&&!armor?<Coat item={suit}/>:<><Clothing custom={!suit&&!g} color={coat} g={g} outfit={suit?.level?4:suit?([1,4,0,2,3,1,2,4,3,0,2,5,6,2][suit.variant]):outfit} paint={ref(2)} skin={skin} clip={id+"coat"}/>
{suit?.winter||suit?.wheel?<Coat item={suit}/>:suit?.level?<Regalia item={suit}/>:suit?.variant>=2&&<g clipPath={'url(#'+id+'coat)'}>{!mob&&[0,1].map(k=><g key={k} transform={k?'translate(220 0) scale(-1 1)':''}>{suit.variant>=11?<path d={['M22 182L56 194M20 193L54 205','M35 177L51 192L35 208L19 192Z','M24 205L43 161L47 182L66 169L44 209Z'][suit.variant-11]} fill="none" stroke={['white','gold','#6fffff'][suit.variant-11]} strokeWidth="5"/>:suit.variant>=8?<path d={['M15 195L45 176L68 197L48 190L32 205Z','M21 185L31 163L35 181L56 182L39 190L44 208L28 197L14 204Z','M35 165L68 175L46 181L68 204L26 177L49 174Z'][suit.variant-8]} fill={['#fff9cb','#ffd348','#78ffff'][suit.variant-8]}/>:suit.variant===7?<path d="M24 205L42 161L63 193L48 185L37 208Z" fill="#ffd770"/>:suit.variant===6?<path d="M32 146L50 221M46 146L64 221" stroke="white" strokeWidth="8"/>:<path d="M8 181L42 192M8 191L42 202" stroke="#fff9" strokeWidth="5"/>}</g>)}</g>}
{!armor&&!suit?.winter&&!suit?.wheel&&<Finish clip={id+"coat"} g={g} color={coat} style={suit?.variant??outfit}/>}{armor&&<Plate/>}</>}
{g===1&&<Necklace avatar={avatar}/>}
</g><g className="skinHead">{!hxFace?.kitty&&<HairUnderlay item={hxHair}/>}{hxFace?<Piece item={hxFace}/>:<><path d="M52 83C26 63 31 115 56 113M168 83C194 63 189 115 164 113" fill={skin}/>
<path d={!g?['M45 79Q45 21 110 21T175 79L171 113Q167 134 132 151Q110 157 88 151Q53 134 49 113Z','M43 79Q43 20 110 20T177 79L175 110Q169 154 110 154T45 110Z','M43 80Q43 21 110 21T177 80L173 124 142 152H78L47 124Z'][f%3]:['M49 81Q49 22 110 22T171 81L168 108Q166 139 110 152Q54 139 52 108Z','M45 79Q45 21 110 21T175 79Q190 151 110 151T45 79','M49 81Q49 22 110 22T171 81L159 128 132 151H88L61 128Z'][f%3]} fill={ref(0)}/>
{!mob&&[0,1].map(k=><g key={k} transform={k?'translate(220 0) scale(-1 1)':''}>
{g===1&&<Cheeks avatar={avatar} shape={shape}/>}<g className={portrait?'':'eyeMotion '+(mood||'')}>{f===6&&k===0?null:shape>0?<g>
 <path d={shape===1?'M64 96Q64 81 82 81Q100 81 100 96Q100 112 82 112Q64 112 64 96Z':'M60 89Q81 81 101 96Q82 115 60 89Z'} fill="white" strokeWidth="2"/>
 <ellipse cx="82" cy="96" rx={shape===1?11:8} ry={shape===1?14:7} fill={iris} strokeWidth="1.5"/>
 <circle cx="82" cy="96" r={shape===1?6:4.5} fill="#171326"/>
 <circle cx="79" cy="93" r="3" fill="white" stroke="none"/>
 <path d={shape===1?'M64 94Q69 74 99 90':'M60 89Q81 81 101 96'} fill="none" strokeWidth="3.5"/>
 <path d="M61 77Q76 67 98 77" fill="none" stroke={shade(hair,.58)} strokeWidth={g?3:5}/>
 </g>:!g?<g>
<path d="M63 92 Q79 84 98 94 Q96 107 81 107 Q68 107 63 92" fill="white" strokeWidth="2"/>
<ellipse cx="83" cy="97" rx="9" ry="9.5" fill={iris} strokeWidth="2"/>
<circle cx="84" cy="97" r="5.6" fill="#171326"/>
<circle cx="80" cy="94" r="2.8" fill="white" stroke="none"/>
<path d="M63 92 Q76 85 98 93" fill="none" strokeWidth="3.5"/>
<path d="M59 80 L68 73 Q75 71 99 79 L98 85 Q76 78 59 80Z" fill={shade(hair,.58)} strokeWidth="1.5"/>

</g>:<>
<path d="M63 91Q78 77 98 93Q92 116 75 109Q68 106 63 91" fill="#fff" strokeWidth="1.5"/>
<ellipse cx="85" cy="98" rx="10" ry="12" fill={iris}/><ellipse cx="86" cy="97" rx="6" ry="9" fill="#201125"/>
<circle cx="82" cy="93" r="4" fill="white" stroke="none"/><circle cx="89" cy="102" r="2" fill="white" stroke="none"/>
<path d="M60 86Q69 89 73 86Q87 83 98 93Q78 85 64 95Z" fill="#241227"/>
<path d="M65 76Q76 66 96 78" stroke={shade(hair,.62)} strokeWidth="4" fill="none"/>
{g===1&&<><path d="M64 91l-8 -10 12 6 -4 -9 12 9" fill="#241227"/></>}
{!equipped(avatar,26)&&<ellipse cx="68" cy="114" rx="12" ry="6" fill="#ff736c" opacity=".46" stroke="none"/>}
</>}
{g===1&&!(f===6&&k===0)&&<Liner avatar={avatar} shape={shape}/>}</g>{f===1&&<path d="M65 116h1m8 -3h1m6 5h1" stroke="#a75438"/>}
</g>)}
 <g key={mood||'rest'} className={mood?'reaction':''}>{equipped(avatar,23)?<Lipstick avatar={avatar} face={f} mood={mood}/>:mood==='shock'?<ellipse cx="110" cy="123" rx="8" ry="9" fill="#6c2449"/>:mood==='happy'?<path d="M93 118Q110 124 127 118Q112 148 93 118Z" fill="#fff"/>:mood==='focus'?<path d="M99 123H121" strokeWidth="4"/>:g?<path d="M108 108l-2 4 5 1M100 121q10 10 20 0" fill="none" stroke="#a03d50" strokeWidth="2.6"/>:<path d="M109 105l-4 8 7 1M97 121Q114 126 124 118" fill="none" stroke="#713e36" strokeWidth="3"/>}</g>
<Details avatar={avatar} hair={hair}/>{!(!g&&equipped(avatar,21)&&[3,5,7].includes(f))&&!(equipped(avatar,23)&&[4,7].includes(f))&&!(mood==='shock'&&f===4)&&<Face g={g} f={f} hair={hair}/>}</>}{hxFace?.kitty?null:hxHair?<Piece item={hxHair}/>:fitted?<><path d="M44 53L47 77L51 77L55 57H165L169 77L173 77L176 53Z" fill={ref(1)}/><HatFit id={id} hat={hat} g={g}/></>:<Hair avatar={avatar} g={g} cut={cut} paint={ref(1)}/>}
{!hxFace&&special&&<g fill={g?'#fffaff':'#8cffff'} stroke="none">{[82,138].map(x=><path key={x} transform={'translate('+x+' 96)'} d="M0 -7L2 -2L7 0L2 2L0 7L-2 2L-7 0L-2 -2Z"/>)}</g>}
{equipped(avatar,16)&&<Arm/>}
{!hxFace?.kitty&&<>{!hxHair&&!fitted&&equipped(avatar,3)?.winter&&<g fill="none" strokeWidth="4" stroke={equipped(avatar,3).level===17?'#ff7b12':'#fff9'}><path d={equipped(avatar,3).level===1?'M46 57L60 45L64 53L80 41':equipped(avatar,3).level===17?'M56 40L68 28L79 38L90 21L101 33L117 20L131 31L148 23':'M64 42L84 31M96 35L114 24'}/></g>}
 {g===1&&!helmet&&<Earrings avatar={avatar}/>}{helmet&&<Helmet/>}{glasses&&<Glasses/>}{!helmet&&!glasses&&!hxHair?.ebrelin&&(hat?<Accessories item={hat}/>:<Extras g={g} a={a}/>)}</>}{kittyHead&&<Piece item={kittyHead}/>}
</g>{hxEffect&&!hxEffect.anime&&<Piece item={hxEffect}/>}<Aura item={!hxEffect&&equipped(avatar,14)}/></g>}
{!portrait&&count>0&&<g transform={hxFace?.anime?"translate(0 6)":undefined} className={!mob&&(hxFace||hxHair||kittyHead||hxBody||hxEffect)?"skinGrip":undefined} key={count}>{Array.from({length:count},(_,j)=><g key={j} transform={'rotate('+((j-(count-1)/2)*Math.min(14,72/Math.max(1,count-1)))+' 110 225)'}><rect x="84" y="123" width="52" height="76" rx="6" fill="white"/><rect x="87" y="126" width="46" height="70" rx="4" fill={backs[0][1]} stroke="none"/><text x="110" y="172" textAnchor="middle" fontSize="30" fill={backs[0][2]} stroke="none">{backs[0][3]}</text></g>)}
{mob&&!mob.racing&&<BlockHands item={mob} count={count}/>}{mob?.racing&&<Gloves item={mob} count={count}/>}
{!mob&&(hxBody||(!suit||suit.winter)&&!armor)&&<CardHands {...{coat,g,outfit,suit}} body={hxBody} face={hxFace} skin={skin} count={count}/>}
{!mob&&!hxBody&&(suit&&!suit.winter||armor)&&[0,1].map(k=><g key={k} transform={k?'translate(220 0) scale(-1 1)':''}><path d="M43 198Q50 164 72 165L93 161Q103 165 92 171Q104 174 95 181Q103 187 86 190Q86 199 65 204Z" fill={ref(0)}/><path d="M92 171L75 174M95 181L77 184M86 190L78 192" stroke={shade(skin,.62)} strokeWidth="2"/><path d="M12 214Q20 192 43 178L72 203 67 214Z" fill={ref(2)}/></g>)}
</g>}</g></svg>}
