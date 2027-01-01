import {skinMotion} from './skinMotion'
import {Piece} from './HunterArt'
import {Details,Lines,Earrings,Necklace} from './Details'
import {Coat,Arm,Aura} from './Winter.jsx'
import {Helmet,Plate,Glasses} from './Diamond'
import {Rear} from './Racing'
import Creature,{BlockHands} from './Blocks'
import {Extra,Prism,Regalia} from './Atelier'
import {Finish,Trim,HatFit} from './Wardrobe'
import {useId} from 'react'
import Accessories from './Accessories'
import {equipped} from './shop'
import {trimColor,hairs,shirts,tones,full,coversHair} from './look'
export default function Back({avatar,preview=false}){
const [hxFace,hxHair,hxBody,hxEffect,kittyHead]=[29,30,31,32,33].map(k=>equipped(avatar,k))
let [s,h,c,a,g,,baseCut,o]=full(avatar),cut=equipped(avatar,3)?.variant??(baseCut>=9?baseCut+4:baseCut),hat=equipped(avatar,0),suit=equipped(avatar,2),hair=equipped(avatar,1)?.color||(equipped(avatar,3)?.winter?equipped(avatar,3).color:hairs[h]),coat=suit?.color||shirts[c],skin=tones[s]
const ink=trimColor(coat),id=useId(),accent=equipped(avatar,17)?.color||equipped(avatar,1)?.accent
const dye=equipped(avatar,1)
const helmet=equipped(avatar,8),armor=equipped(avatar,9),glasses=equipped(avatar,11)
 const fitted=!!helmet||(!glasses&&coversHair(hat,a)),fit=fitted?'url(#'+id+'fit)':undefined
const mob=equipped(avatar,4)
if(mob?.racing)return <Rear item={mob} preview={preview}/>
if(mob)return <svg className={preview?"toon":"backview"} viewBox="0 0 220 166"><Creature ornament={equipped(avatar,12)} item={mob} back/>{!preview&&<BlockHands item={mob} back/>}</svg>
return <svg className={preview?"toon":"backview"}  viewBox={[hxHair,hxBody].some(x=>x?.onePiece)?"-14 -21 248 187":"0 0 220 166"} aria-label="Tu, di spalle"><defs>{!equipped(avatar,17)&&!dye?.winter&&dye?.level>=15?<Prism id={id} item={dye}/>:<linearGradient id={id} x2="0" y2="1"><stop offset={equipped(avatar,17)?'10%':'55%'} stopColor={hair}/><stop offset="100%" stopColor={accent||hair}/></linearGradient>}</defs><g stroke="#1b0e2b" strokeWidth="3" strokeLinejoin="round">
<defs><clipPath id={id+'body'}><path d="M25 168Q3 164 18 143Q29 122 59 116Q74 113 86 104H134Q146 113 161 116Q191 122 202 143Q217 164 195 168Z"/></clipPath></defs>
<g className={skinMotion(hxFace,hxHair,kittyHead,hxBody,hxEffect)}>{hxEffect?.anime&&<Piece item={hxEffect} back/>}<g className="skinChest" color={hxFace?.hero===11?"#e69b4c":hxFace?"#ffc6a5":skin}>{hxBody?<Piece item={hxBody} back/>:suit?.winter&&!armor?<Coat item={suit} back/>:<><path d="M25 168Q3 164 18 143Q29 122 59 116Q74 113 86 104H134Q146 113 161 116Q191 122 202 143Q217 164 195 168Z" fill={coat}/>
<g clipPath={'url(#'+id+'body)'} stroke={suit?.accent||ink} strokeWidth="5" fill="none">
{!g&&!suit&&o===3?<><path d="M56 110Q80 136 46 174H0V110ZM164 110Q140 136 174 174H220V110Z" fill={skin} stroke={ink} strokeWidth="7"/><path d="M79 110Q110 163 141 110" fill={skin} stroke={ink}/></>:<path d={suit?'M16 132L55 162L61 148L98 174M204 132L165 162L159 148L122 174':[
 g?'M34 123Q110 183 186 123':'M35 128L57 162M185 128L163 162',
 g?'M44 120L53 170M176 120L167 170':'M50 114L36 173M170 114L184 173',
 'M20 124Q110 170 200 124M20 135Q110 181 200 135',
 g?'M42 110L62 157H158L178 110':'M49 116L33 174M171 116L187 174',
 g?'M28 142Q110 184 192 142':'M20 136L70 124M200 136L150 124',
 g?'M10 150H210M10 162H210':'M10 143L48 164M210 143L172 164',
 'M60 110L76 174M160 110L144 174',
 g?'M8 128Q110 146 212 128M8 141Q110 159 212 141M8 154Q110 172 212 154':'M8 149H212',
 g?'M38 124L55 170M182 124L165 170':'M29 117L54 177M191 117L166 177',
 'M36 116L110 166L184 116',
 'M14 143H206',
 'M24 128L110 157L196 128',
 'M18 146L55 125M202 146L165 125M18 158L55 137M202 158L165 137'
 ][o]} strokeWidth={!suit&&!g&&[1,3,7,8].includes(o)?18:o===6?12:5}/>}
</g>
{!g&&!suit&&o===0&&<path d="M48 120Q52 157 110 162Q168 157 172 120L145 100H75Z" fill={coat}/>}
{!armor&&!suit?.winter&&!suit?.wheel&&<Finish back clip={id+"body"} g={g} color={coat} style={suit?.variant??o}/>}{!armor&&(suit?.winter||suit?.wheel)&&<Coat item={suit} back/>}{armor&&<Plate back/>}<rect x="83" y="86" width="54" height="45" rx="18" fill={skin}/></>}
{g===1&&<Necklace avatar={avatar} back/>}
</g><g className="skinHead">{hxFace?.kitty?<Piece item={hxFace} back/>:<><rect x="46" y="67" width="128" height="32" rx="16" fill={skin}/>
{g===1&&!helmet&&<Earrings avatar={avatar} back/>}
{/* Continuous crown and nape under the shaped hair, including clipped hats. */}
{hxHair?<Piece item={hxHair} back/>:<><path d="M56 77C55 41 74 28 110 28S165 41 164 77L159 99Q154 117 132 122L110 126L88 122Q66 117 61 99Z" fill={hair} stroke="none"/>
<g clipPath={fit}>{fitted&&!g?<path d="M44 47H176L171 93Q167 111 139 121Q110 132 81 121Q53 111 49 93Z" fill={hair}/>:<><path d="M52 76Q46 21 110 21Q174 21 168 76L163 99Q150 120 110 125Q70 120 57 99Z" stroke="none" fill={accent?'url(#'+id+')':hair}/><Trim g={g} cut={cut} paint={!equipped(avatar,17)&&!dye?.winter&&dye?.level>=15?'url(#'+id+')':hair}/>
{!fitted&&g===1&&cut===4&&[53,167].map(x=><circle key={x} cx={x} cy="38" r="29" fill={hair}/>)}
<path id={id+'rear'} fill={accent?'url(#'+id+')':hair} d={cut>=13&&g?['M45 115Q16 4 110 8Q207 6 175 115Z','M52 50Q104 -33 173 53L197 159L48 152Z','M42 54Q122 -34 173 58L188 162L105 143L30 165Z','M30 89Q12 4 110 8Q211 19 158 151Z','M41 126V47Q106 -28 179 47V126Z','M44 51Q113 -30 180 58Q203 76 189 158Q148 139 123 164L19 157Q68 110 44 51Z'][cut-13]:cut>=13?[
 'M43 32L85 12L179 22L169 96L111 125L41 95Z','M37 68Q5 8 96 10L177 5L166 96Q106 140 51 98Z','M28 34L88 8L107 32L161 2L184 61L161 89L109 129L48 93Z','M38 61C22 0 191 -6 181 62L176 131L96 140L40 95Z','M48 51Q45 13 110 13Q175 13 172 64L164 101Q110 146 56 101Z','M23 32L110 14L210 31L166 67L172 108L100 131L36 86Z'
 ][cut-13]:cut>=9?[
 ['M42 67Q33 15 90 14L191 7L169 57L157 109L110 126L54 104Z','M50 93Q22 12 110 11Q192 12 170 93L110 126Z','M29 40L48 34Q90 2 171 21L186 59L163 140L109 129L59 140Z','M44 76L22 31L74 46L78 4L110 23L141 2L152 36L201 13L171 87L131 122L113 110L77 130Z'],
 ['M52 93Q24 14 114 10Q190 16 172 98L116 125Z','M42 77Q35 8 110 10Q184 8 178 79L110 121Z','M42 62Q45 6 110 9Q190 4 179 77L161 164Q109 136 59 166Z','M46 69Q33 7 110 9Q192 7 174 80L164 132L110 156L53 131Z']
][g][cut-9]:cut>=5?[
 ['M42 70Q6 7 83 12Q182 -3 178 56L158 104Q109 141 55 104Z','M49 85Q16 3 110 16Q203 2 171 89L156 114L123 120L110 107L93 120L65 112Z','M41 88Q8 74 21 39Q32 9 63 17Q91 -5 113 11Q165 -4 178 31Q214 55 180 88Q110 160 41 88Z','M50 89Q23 19 110 23Q190 17 170 88Q110 154 50 89Z'],
 ['M39 87Q30 10 110 10Q193 10 181 87L159 124L110 88L60 124Z','M51 88Q22 11 110 11Q185 3 177 81L156 117L137 107L110 128L82 112L63 119Z','M51 91Q30 26 110 24Q187 24 172 88Q117 157 51 91Z','M41 74Q18 19 68 17Q110 -6 152 17Q203 26 179 82L170 164L134 145L111 164L75 150L49 165Z']
][g][cut-5]:g?(cut===4?'M110 10Q198 10 163 99Q110 142 57 99Q22 10 110 10Z':'M110 7Q48 6 49 72L32 '+(cut===0?122:171)+' Q110 '+(cut===0?140:148)+' 188 '+(cut===0?122:171)+' L171 72Q172 6 110 7Z'):['M55 94L38 64 48 62 32 27 66 34 68 8 103 20 141 4 136 23 182 18 174 49 187 42 163 96Q156 115 131 122L110 126L89 122Q65 117 55 94Z','M55 92Q31 49 64 26Q124 -13 169 35Q177 63 161 100Q113 139 55 92Z','M52 88C21 -15 199 -15 168 88Q163 119 110 126Q57 119 52 88Z','M54 90Q25 77 45 53Q31 24 65 25Q75 1 101 14Q119 0 144 15Q175 9 172 38Q202 49 164 93Q110 145 54 90Z','M55 92Q25 40 77 31L89 5 112 15 139 4 145 36Q188 41 163 98L110 124Z'][cut]}/>
<defs><clipPath id={id+'strand'}><use href={'#'+id+'rear'}/></clipPath></defs><Lines avatar={avatar} clip={id+'strand'} back/>
<path d="M64 49Q100 23 154 44M78 61Q102 46 122 50" fill="none" stroke="#fff2" strokeWidth="9" strokeLinecap="round"/>
</>}</g>{fitted&&<HatFit id={id} hat={hat} g={g} back/>}</>}
{!helmet&&!glasses&&<>{!hat&&a===3&&<path d="M73 33L66 3 95 19 110 2 126 19 154 3 147 33Z" fill="#ffcc47"/>}
{!hat&&a===4&&!g&&<path d="M48 91C25 -17 195 -17 172 91" stroke="#1f193c" strokeWidth="14" fill="none"/>}
{!hat&&a===5&&!g&&<path d="M47 58Q110 47 173 58V74H47Z" fill="#f54257"/>}
{!hat&&g===1&&a>=4&&a<=5&&<path d="M110 57L77 38V75L110 62 143 75V38Z" fill={!hat&&a===4?'#ff5588':'#fff1c9'}/>}
{!hat&&a>=8&&<Extra back a={a} g={g}/>}
<Accessories item={hat} back/><Details avatar={avatar} back/></>}{!armor&&!suit?.winter&&suit?.level&&<g transform="translate(0 -35)"><Regalia item={suit} back/></g>}{helmet&&<Helmet back/>}</>}{kittyHead&&<Piece item={kittyHead} back/>}</g>{hxEffect&&!hxEffect.anime&&<Piece item={hxEffect} back/>}<Aura back item={!hxEffect&&equipped(avatar,14)}/></g></g></svg>}
