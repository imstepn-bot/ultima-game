import {Lines} from './Details'
import {trimColor} from './look'
import {useId} from 'react'
import {Extra,Fabric} from './Atelier'
const cuts=[
['M48 91Q36 77 36 58L24 45 42 46Q30 34 31 20Q46 30 63 26Q79 7 110 13Q136 14 153 5L148 18Q163 18 179 13L171 30 193 30Q190 45 178 54L188 52Q180 80 165 91L156 48Q151 60 130 65L137 47Q122 60 99 64L108 47Q91 62 70 64L75 50 58 61Z',
'M49 91Q34 74 40 47Q51 11 109 10Q177 6 182 56L170 91Q166 68 147 43C131 64 92 70 64 61Q85 58 92 50Q78 58 57 58Z',
'M50 88Q38 77 41 59C44 30 70 15 110 15S176 30 179 59Q182 77 170 88L163 65 153 50Q110 41 67 50L57 65Z',
'M49 91Q29 84 34 63Q18 47 37 32Q39 15 61 19Q76 1 98 12Q118 0 143 14Q163 8 176 27Q199 32 186 57Q195 80 171 91L162 57Q147 73 128 53Q110 74 87 55Q71 72 57 61Z',
'M49 91Q34 75 40 52Q45 30 72 24L65 11 93 19 105 3 121 18 151 7 145 24Q180 33 181 59Q183 74 171 91L159 57 132 50 109 65 86 50 61 57Z'],
['M44 111Q7 6 105 13Q200 3 176 113L154 52Q130 69 70 66L84 52 59 63Z',
'M47 93C3 23 71 -3 111 15C171 -8 205 52 172 98Q157 86 144 47Q121 69 99 68L109 55Q64 67 47 93',
'M47 98Q21 60 41 35Q63 3 114 10Q172 9 182 54L171 98 154 62 143 64 139 43 130 65 84 65 78 46 72 66 57 65Z',
'M42 104Q18 91 30 55Q21 22 65 19Q90 -1 109 15Q149 -2 167 26Q203 37 178 101L152 55Q129 69 105 38Q94 64 56 63Z',
'M47 95Q25 37 61 24Q91 3 110 16Q138 3 161 24Q193 42 173 95L155 58Q124 61 110 40Q96 61 65 58Z']]
cuts[0].push(
'M45 90L38 53C6 23 48 -3 87 12Q161 -3 180 38L172 91L157 56Q116 40 77 57L58 53Z',
'M49 91Q15 7 110 16Q197 5 171 94L157 63L168 76Q123 65 110 32Q102 66 53 73L64 57Z',
'M48 94Q26 94 29 74Q6 61 24 42Q22 17 51 24Q61 2 80 14Q96 -6 113 12Q137 -1 150 17Q184 8 182 34Q215 44 191 68Q198 93 171 93L159 64Q142 74 132 55Q111 71 96 55Q76 73 60 60Z',
'M47 89Q28 17 110 17Q195 16 173 88L153 56Q111 69 70 49Z')
cuts[1].push(
'M45 103Q21 9 110 10Q202 11 175 103L159 70Q121 63 110 33Q91 62 60 68Z',
'M49 93Q29 68 39 36Q59 7 99 14Q161 -6 185 44L169 91L152 52L119 72L126 53Q94 77 55 74L72 56Z',
'M46 101Q21 18 107 17Q190 13 176 98L153 65L154 40Q121 74 71 66L88 49L58 68Z',
'M47 110Q11 97 25 76Q4 47 29 35Q32 8 68 17Q87 -4 110 11Q150 -5 164 21Q198 10 193 49Q219 68 192 82Q202 102 172 110L155 58Q135 74 117 44Q93 78 67 63Z')
cuts[0].push(
'M48 89Q31 54 46 37L24 25L67 26Q105 -5 167 15L201 5Q195 37 151 51L173 47Q145 72 92 66L114 48L59 63Z',
'M49 91Q26 47 59 26Q107 -2 160 24Q191 44 172 92L156 61Q107 44 65 61Z',
'M48 91L29 69L38 53L20 41L48 35Q82 -5 145 18L179 6L174 33L198 29L174 87L151 47L143 68L108 54L92 70L70 49Z',
'M50 91L18 47L43 51L29 14L65 23L81 3L106 15L141 1L137 18L187 8L171 44L208 28L172 94L150 54L132 71L116 48L87 67L77 46L55 66Z')
cuts[1].push(
'M46 99Q25 23 98 12Q180 2 176 98L149 49Q114 84 54 71L83 57L56 61Z',
'M45 97Q17 5 110 12Q204 6 175 97L158 61L134 75L110 48L89 75L63 62Z',
'M45 99Q16 59 43 29Q68 3 103 16C164 -15 201 43 172 100L150 53Q94 94 61 54Z',
'M46 100Q24 10 110 14Q191 9 174 102L151 68Q134 70 110 46Q96 69 65 67Z')
cuts[0].push(
'M47 89L22 50L48 55L29 32L61 27Q122 -10 192 22L164 36L187 39L172 78L157 60L148 63L96 62L125 41L54 66Z',
'M49 91L41 43Q15 26 65 10Q161 -3 185 19L158 28L184 39L171 83L150 61L67 48Z',
'M44 90L19 26L61 27L80 4L106 15L162 1L147 21L192 17L170 89L133 51L115 68L64 53Z',
'M45 92Q10 19 96 10Q187 5 186 78L149 48L94 76L115 48L58 75Z',
'M49 89Q20 9 110 14Q191 8 170 92L155 58H64Z',
'M50 91L12 41L54 46L28 21L119 14L209 32L166 48L180 92L118 53L87 69L64 55Z')
cuts[1].push(
'M43 131Q6 10 110 9Q201 4 177 131L150 53L100 70L111 47L66 59Z',
'M44 110Q20 10 114 12Q187 18 174 104L153 46Q127 80 46 84L79 59L51 75Z',
'M48 100Q20 9 109 10Q191 5 172 102L156 61Q113 82 110 34Q94 72 62 61Z',
'M32 90Q15 9 118 9Q201 5 163 145L149 48L124 74L128 53L54 74Z',
'M40 123Q11 10 110 9Q198 10 180 123L150 69H70Z',
'M44 103Q19 27 70 21Q107 -8 146 16Q202 23 173 103L154 51Q123 87 85 48L58 68Z')
export function Trim({g,cut,paint}){
 if(g&&cut===18)return <g fill={paint}>{[0,1].map(k=><path key={k} transform={k?'translate(220 0) scale(-1 1)':''} d="M56 31Q12 69 36 102Q50 127 14 178Q83 158 51 93Z"/>) }</g>
 if(cut===9&&g)return <path d="M142 32C210 -3 179 98 211 137Q150 141 167 63Z" fill={paint}/>
 if(cut===10)return <g fill={paint}>{[0,1].map(k=><g key={k} transform={k?'translate(220 0) scale(-1 1)':''}>{g?<><path d="M59 44Q8 10 18 98L6 164Q59 152 39 63Z"/><circle cx="41" cy="45" r="10" fill="#ffb951"/></>:[22,39].map(x=><path key={x} d={'M'+(x+32)+' 47Q'+x+' 78 '+(x+9)+' 117'} fill="none" stroke={paint} strokeWidth="10"/>)}</g>)}</g>
 if(cut===11)return <g fill={paint}>{[0,1].map(k=><path key={k} transform={k?'translate(220 0) scale(-1 1)':''} d={g?'M58 25C3 23 44 87 22 107S54 146 20 176Q85 175 63 126Q45 111 59 90Z':'M55 49L28 130L44 124L33 149L76 125Z'}/>)}</g>
 if(cut<5)return null
 if(!g&&cut===8)return <g fill={paint}><ellipse cx="110" cy="21" rx="33" ry="19"/><path d="M92 8Q79 25 101 31M112 6Q98 25 120 33" fill="none" stroke="#fff4"/></g>
 if(g&&cut===7)return <g fill={paint}><path d="M83 31Q102 -17 163 14Q210 43 187 107L208 153Q147 147 155 79Q160 30 83 31Z"/><path d="M90 25L130 24" stroke="#ffd04b" strokeWidth="8"/></g>
 if(g&&cut===5)return <g fill={paint}>{[38,182].map(x=><g key={x}>{[0,1,2,3,4,5].map(i=><ellipse key={i} cx={x} cy={97+i*16} rx={17-i} ry="15" transform={'rotate('+(i%2?34:-34)+' '+x+' '+(97+i*16)+')'}/>)}<path d={'M'+(x-10)+' 185h20'} stroke="#ff619d" strokeWidth="6"/></g>)}</g>
 if(g&&cut===8)return <g fill={paint}>{[39,181].map(x=><g key={x}>{[0,1,2,3].map(i=><circle key={i} cx={x} cy={83+25*i} r="23"/>)}</g>)}</g>
 return null
}
export function Hair({avatar,g,cut,paint}){
const clip="fringe"+useId().replace(/:/g,"")
const shine=['M50 41Q74 38 81 29M104 32Q126 32 139 25M158 36L172 35','M56 39Q77 16 117 20M152 25Q166 33 169 48','M69 37Q106 16 151 37','M45 46Q56 25 72 32M95 27Q113 14 131 28M154 32Q169 32 170 47','M54 49Q57 39 71 36M105 22L112 32M152 38L164 47']
return <g fill={paint}><path d={cuts[g][cut]}/><Lines avatar={avatar} clip={clip}/>
{g===0&&cut===10&&[64,87,110,133,156].map(x=><path key={x} d={'M'+x+' 55Q'+x+' 22 110 15'} stroke="#191027" strokeWidth="5" fill="none"/>)}
{g===1&&cut===12&&Array.from({length:11},(_,i)=><ellipse key={i} cx={40+i*14} cy={18+Math.pow(i-5,2)*1.3} rx="10" ry="13" strokeWidth="2"/>)}
<defs><clipPath id={clip}><path d={cuts[g][cut]}/></clipPath></defs><path clipPath={"url(#"+clip+")"} d={!g?(shine[cut]||shine[1]):'M52 48Q64 48 81 33M100 34Q115 20 130 27M153 36Q166 38 169 53'} opacity=".22" stroke="#fff3cd" strokeWidth="6" fill="none"/>
{g===1&&cut<4&&[0,1].map(k=><path key={k} transform={k?'translate(220 0) scale(-1 1)':''} d={cut===3?'M50 46Q26 74 42 103T32 164Q68 150 53 109T61 51':'M44 54Q26 114 61 138Q44 100 56 62'} strokeWidth="2"/>)}</g>}
export function Extras({g,a}){
 if(!a)return null
 const pair=el=>[0,1].map(i=><g key={i} transform={i?'translate(220 0) scale(-1 1)':''}>{el}</g>)
 const rose=g?'#ff6795':'#598efa',gold='#ffd480'
 const jewel=(x,y,r=6)=><g transform={'translate('+x+' '+y+')'}><circle r={r} fill={gold}/><circle r={r*.7} fill={g?'#ee509c':'#48cffa'} stroke="none"/><circle cx="-2" cy="-2" r="2" fill="white" stroke="none"/></g>
 const flower=(x,y,c)=><g transform={'translate('+x+' '+y+')'}>{[0,72,144,216,288].map(d=><ellipse key={d} transform={'rotate('+d+')'} cy="-8" rx="6" ry="9" stroke="#a43968" strokeWidth="1" fill={c}/>)}{jewel(0,0,5)}</g>
 const lens=a===11?(g?'M56 87Q61 75 92 82Q107 84 100 102C93 121 51 115 56 87Z':'M49 85Q71 78 103 87C102 110 68 115 57 101Z'):g&&a===2?'M50 76Q72 82 102 87C108 115 68 122 58 99Z':a===2?'M58 90C61 79 92 77 101 86C105 108 80 122 65 108Q56 99 58 90Z':a===7||g?'M62 96A20 19 0 1 0 102 96A20 19 0 1 0 62 96':'M58 88C61 79 98 80 102 87C107 119 54 119 58 88Z'
 return <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.6">
 {[1,2,7,11].includes(a)&&!(a===7&&g)?<g stroke={a===11?(g?'#ffbf90':'#639be8'):g? a===1?gold:'#692153':'#251f3d'} strokeWidth="3.5"><path d="M101 93Q110 88 119 93" fill="none"/>{pair(<><path d="M49 87L59 90"/><path d={lens} fill={a===2||a===11?(g?'#7b2454db':'#151635ee'):'#b9ebff29'}/><path d="M69 94L76 87M71 100L83 88" stroke="#d7f2ffc4" strokeWidth="2"/></>)}</g>
 :a===3?<><path fill={g?'#ffe9ae':'#ffb937'} d={g?'M42 37Q83 56 105 15Q110 6 115 15Q137 56 178 37Q164 56 110 54Q56 56 42 37Z':'M45 19Q76 56 104 13Q110 3 116 13Q144 56 175 19L163 54Q110 43 57 54Z'}/><path d="M59 47Q110 37 161 47" stroke="#fff0b0" fill="none"/>{jewel(110,35,11)}{pair(jewel(73,43,5))}</>
 :a===4?g?<g fill={rose}><path d="M149 31C120 -6 106 16 117 43Q122 56 149 39C180 67 191 49 185 19Q181 6 149 31Z"/><path d="M126 23Q131 21 142 31M159 32Q172 21 178 24" fill="none" stroke="#ffbad0"/>{jewel(150,36,10)}</g>:<><path d="M35 88C27 -15 193 -15 185 88" fill="none" stroke="#302844" strokeWidth="12"/>{pair(<g transform="rotate(-8 39 92)"><ellipse cx="39" cy="92" rx="18" ry="27" fill="#222139"/><ellipse cx="34" cy="91" rx="11" ry="20" fill="#465381" stroke={rose}/><path d="M31 84Q27 90 32 99" stroke="#aef6ff" fill="none"/></g>)}</>
 :a===5&&g?<>{flower(131,22,'#fff5ce')}{flower(154,31,'#ffb9cf')}{flower(170,51,'#fff5ce')}</>
 :a===6&&g?<><path d="M43 69C24 -8 195 -8 177 69" stroke={rose} fill="none" strokeWidth="9"/>{flower(159,29,'#ffe4f2')}</>
 :a===7?<>{[0,12].map(y=><path key={y} d={'M47 '+(51+y)+'q14 -5 22 -17'} fill="none" stroke={gold} strokeWidth="5"/>)}{jewel(69,34)}</>
 :a===5||a===6||a===12?<g fill={a===5?'#cb314e':a===12?rose:'#ecebff'}>{a!==6&&<path d="M164 45Q194 17 206 30Q198 46 182 48Q209 50 204 72Q186 71 164 45Z"/>}<path d="M41 43Q110 22 179 43Q184 54 175 60Q110 43 45 60Q36 54 41 43Z"/><path d="M54 46Q98 35 128 39" stroke="#fff7" fill="none"/>{a===12&&jewel(110,43)}</g>
 :a===13&&g?<g fill="#91deff"><path d="M55 44C17 -9 12 49 38 50C18 62 45 81 55 49C70 82 92 61 74 50C101 29 73 4 55 44Z"/>{jewel(55,46)}</g>
 :<Extra a={a} g={g}/>}
 </g>
}
export function Clothing({custom,g,outfit:o,paint,skin,clip,color}){
const ink=trimColor(color)
if(custom)return <Street o={o} ink={ink} paint={paint} skin={skin} clip={clip}/>
const neck=g?'M32 214C7 213 12 181 29 164C48 145 77 146 86 130H134C143 146 172 145 191 164C208 181 213 213 188 214Q110 224 32 214Z':o===0?'M10 214Q11 171 40 158Q22 132 55 124L160 123Q197 135 179 158Q209 169 210 214Z':'M10 214Q10 165 49 150L79 136H141L171 150Q210 165 210 214Z'
return <g><defs><clipPath id={clip}><path d={neck}/></clipPath></defs>
<path d={neck} fill={paint}/><g clipPath={'url(#'+clip+')'}>
{o>=7?<Fabric ink={ink} g={g} o={o}/>:o===5?(g?<g><path d="M69 135L74 163Q110 173 146 163L151 135Z" fill={paint}/></g>:<g fill={ink}><path d="M63 139L83 169L110 150L137 169L157 139Z"/><path d="M110 149V194"/><circle cx="119" cy="175" r="3"/></g>):o===6?(g?<g fill={paint}><path d="M10 139H210V215H10Z" fill={ink}/><path d="M54 140L63 215H157L166 140H148L141 175H79L72 140Z"/><circle cx="74" cy="173" r="5" fill="gold"/><circle cx="146" cy="173" r="5" fill="gold"/></g>:<g><path d="M64 142L110 191L156 142Z" fill={ink}/><path d="M110 191V214M48 186H78M142 186H172" stroke={ink} strokeWidth="4"/></g>):g?<>
{o===0&&<><path d="M40 151Q110 202 180 151L140 137H80Z" fill={skin}/><path d="M36 160Q110 209 184 160" fill="none" stroke={ink} strokeWidth="7"/></>}
{o===1&&<g fill={ink}><path d="M72 134C36 166 76 189 110 160C144 189 184 166 148 134Z"/><path d="M110 165V214" stroke={ink}/><g fill="#ffedbc" strokeWidth="1.5"><circle cx="110" cy="178" r="4"/><circle cx="110" cy="194" r="4"/><circle cx="110" cy="210" r="4"/></g></g>}
{o===2&&<><path d="M75 137L110 207 145 137" fill={ink}/><path d="M69 135L45 162 71 163 58 174 110 211 162 174 149 163 175 162 151 135 110 189Z" fill={paint}/><circle cx="158" cy="159" r="6" fill="gold"/></>}
{o===3&&<><path d="M47 151L110 188 173 151 149 136 110 158 71 136Z" fill="#202650" stroke="#fff" strokeWidth="5"/><path d="M110 179C70 148 61 207 110 189C159 207 150 148 110 179L123 214L109 201L97 214Z" fill="#ef4264"/><circle cx="110" cy="182" r="6" fill="#ffe38b"/></>}
{o===4&&<><path d="M47 150L80 134H140L173 150Q127 145 110 176Q93 145 47 150Z" fill={skin}/><path d="M71 144Q110 181 149 144" fill="none" stroke={ink} strokeWidth="5" strokeOpacity=".72"/><path d="M110 165L118 176 110 189 102 176Z" fill="#77e6ff"/></>}
</>:<>
{o===0&&<><path d="M39 158Q110 218 181 158" fill="none" stroke={ink} strokeWidth="6"/><path d="M77 179v26m66-26v26" stroke={ink}/></>}
{o===1&&<><path d="M60 146Q110 200 160 146M14 185l30 11M206 185l-30 11" fill="none" stroke={ink} strokeWidth="9"/><path d="M130 182h28v21h-28Z" fill={ink}/></>}
{o===2&&<g fill={ink}><path d="M53 148L73 132H147L167 148 140 175 110 162 80 175Z"/><path d="M110 164V214" strokeWidth="6"/><path d="M145 184h24" stroke={ink}/></g>}
{o===3&&<path d="M45 153L57 146 67 214H53ZM163 146L175 153 167 214H153ZM90 150L110 174 130 150L130 140H90Z" fill={ink} stroke={ink} strokeWidth="4"/>}
{o===4&&<><path d="M53 148L110 214 167 148 140 136H80Z" fill={ink}/><path d="M78 141L110 199 142 141Z" fill={paint}/><path d="M89 147V169L110 161 131 169V147Z" fill={ink}/></>}
</>}
<g fill="none" stroke={ink} strokeWidth="4">
{!g&&o===0&&<path d="M92 213L98 197H122L128 213" strokeWidth="3"/>}
{!g&&o===1&&<path d="M54 144L40 218M166 144L180 218" strokeWidth="16"/>}
{!g&&o===2&&<path d="M64 164L95 215M156 164L125 215M41 184L61 192"/>}
{!g&&o===3&&<><path d="M59 145L41 214H0V145ZM161 145L179 214H220V145Z" fill={skin} stroke="#21152a"/><text x="110" y="207" fontFamily="sans-serif" fontWeight="900" fontSize="30" textAnchor="middle" stroke="none" fill={ink}>07</text></>}
{!g&&o===5&&<path d="M10 198L47 207M210 198L173 207M144 187H164V201L154 208L144 201Z"/>}
{!g&&o===6&&<path d="M52 145L30 216H0V148ZM168 145L190 216H220V148Z" fill={ink}/>}
{g&&o===0&&<path d="M13 182Q34 201 53 187M207 182Q186 201 167 187" strokeWidth="9"/>}
{g&&o===1&&<path d="M45 155Q78 174 51 212M175 155Q142 174 169 212" strokeOpacity=".25" strokeWidth="3"/>}
{g&&o===2&&<path d="M64 146L47 162H68L58 174L110 211L162 174L152 162H173L156 146M142 193H168"/>}
{g&&o===4&&<path d="M14 190Q36 190 56 160M206 190Q184 190 164 160" strokeWidth="7"/>}
{g&&o===5&&<path d="M67 158Q110 181 153 158M82 175V214M96 178V214M110 180V214M124 178V214M138 175V214" strokeWidth="2"/>}
{g&&o===6&&<path d="M89 184Q110 190 131 184V198Q110 221 89 198Z"/>}
</g></g><path d={neck} fill="none"/></g>}

export function HatFit({id,hat,g,back=false}){
 const tint=hat?.color||(g?'#c94972':'#295298')
 return <><defs><clipPath id={id+'fit'}><path d="M47 54Q110 46 173 54L176 76L220 115V230H0V115L44 76Z"/></clipPath></defs>
 <path d="M44 62Q43 19 110 19Q177 19 176 62Q110 52 44 62Z" fill={tint}/>
 {back&&<path d="M50 58Q110 49 170 58" stroke="#1b102d" strokeWidth="5" fill="none"/>}</>
}

function Street({o,ink,paint,skin,clip}){
 const pop=ink==='#17132b'?'#ff3e59':'#a2ffe5'
 const body=o===0?'M30 216Q0 214 14 178Q18 166 32 158C15 128 49 116 84 132H136C171 116 205 128 188 158Q202 166 206 178Q220 214 190 216Q110 222 30 216Z':o===3?'M36 215C8 214 16 179 28 163Q44 143 84 136H136Q176 143 192 163C204 179 212 214 184 215Q110 224 36 215Z':'M33 215C2 214 7 181 26 162C43 145 66 150 82 133H138C154 150 177 145 194 162C213 181 218 214 187 215Q110 223 33 215Z'
 const pair=d=><>{d}<g transform="translate(220 0) scale(-1 1)">{d}</g></>
 const bolt=<path d="M117 170L87 194H105L98 211L134 184H115Z" fill={pop} stroke="#17132b" strokeWidth="2"/>
 return <g><defs><clipPath id={clip}><path d={body}/></clipPath></defs>
 <path d={body} fill={o===3?skin:paint}/>
 <g clipPath={'url(#'+clip+')'} fill={ink}>
 {o===0&&<><path d="M29 151Q85 159 135 183L186 144Q173 118 110 127T29 151Z" fill="#14132a"/>
 {pair(<><path d="M32 133Q39 159 84 170L68 185Q23 166 32 133Z" fill={paint}/><path d="M66 163Q76 175 70 198" stroke={ink} strokeWidth="4"/><circle cx="66" cy="164" r="4" fill={pop}/></>)}{bolt}</>}
 {o===1&&<>{pair(<><path d="M52 142Q68 160 49 221H0V149Z"/><path d="M8 182L47 199M6 191L45 208" stroke={paint} strokeWidth="5"/></>)}<path d="M60 138Q110 208 160 138" stroke={ink} strokeWidth="10" fill="none"/><path d="M110 174V220"/>{[181,196,211].map(y=><circle key={y} cx="116" cy={y} r="3"/>)}<path d="M131 177H141V195H152V177H162V199L147 207L131 199Z" strokeWidth="2"/></>}
 {o===2&&<><path d="M40 143Q106 119 181 149Q167 172 144 186L119 176L80 222H47L89 174Z" fill="#191a2b"/><path d="M67 143L93 169L71 180L49 150ZM160 141L119 177L152 187L174 154Z"/><path d="M117 174Q95 193 73 221M142 205L169 189" stroke="#dedfee" strokeWidth="5"/>{pair(<circle cx="69" cy="161" r="4" fill={pop}/>)}</>}
 {o===3&&<><path d="M51 148L76 135Q110 204 144 135L169 148Q149 190 185 217H35Q71 190 51 148Z" fill={paint}/>
 {pair(<><path d="M55 146Q74 189 42 220" stroke={ink} strokeWidth="7" fill="none"/><path d="M64 145Q82 191 54 220" stroke={pop} strokeWidth="3" fill="none"/></>)}
 <path d="M76 137Q110 207 144 137" stroke={ink} strokeWidth="6" fill="none"/>
 <path d="M85 181H105V193L93 201V204H105V211H85V198L98 189V188H85ZM112 181H135V211H112V204H127V199H116V193H127V188H112Z" strokeWidth="1.5"/></>}
 {o===4&&<><path d="M54 141L110 222L166 141" fill="#15152a"/><path d="M77 138L110 209L143 138" fill="#fff"/><path d="M85 150V174L110 165L135 174V150Z" fill="#201331"/><path d="M46 151L79 179L65 181L105 216M174 151L141 179L155 181L115 216" stroke="#ffc968" strokeWidth="3" fill="none"/><path d="M149 199L162 183L169 194L182 186V199Z" fill="#fff"/></>}
 {o===5&&<><path d="M0 204L208 151V167L0 220Z"/><path d="M6 198L200 149" stroke={pop} strokeWidth="4"/><path d="M61 142L83 174L110 151L137 174L159 142Z"/><path d="M110 155V187" strokeWidth="6"/><path d="M139 191L149 186L159 191V201L149 209L139 201Z" fill={pop}/></>}
 {o===6&&<>{pair(<><path d="M47 140Q67 152 51 218H0V155Z" fill="#18192a"/><rect x="56" y="157" width="21" height="31" rx="4"/><rect x="49" y="185" width="51" height="35" rx="11" fill={paint}/><path d="M49 185H100V195H49Z" fill="#17172d"/><rect x="68" y="190" width="12" height="11" fill={pop}/></>)}<path d="M110 150V217" stroke={ink} strokeWidth="7"/></>}
 {o===7&&<><path d="M0 164Q110 207 220 164V184Q110 228 0 184Z"/><path d="M0 190Q110 234 220 190" fill="none" stroke={pop} strokeWidth="5"/><path d="M67 137L90 171L110 151L130 171L153 137Z"/>{bolt}</>}
 {o===8&&<>{pair(<><path d="M37 139L65 150L37 217H0V152Z" fill="#202238"/><path d="M47 149L24 215" stroke={pop} strokeWidth="6"/><path d="M38 193L72 207" stroke={ink} strokeWidth="6"/></>)}<path d="M110 149V218" stroke={ink} strokeWidth="6"/><circle cx="148" cy="178" r="15"/><path d="M148 166L152 175L163 177L148 184L133 177L144 175Z" fill={paint}/></>}
 {o===9&&<><path d="M38 139Q50 171 110 191Q170 171 182 139Z"/><path d="M61 145Q110 207 159 145" fill="none" stroke={paint} strokeWidth="7"/><path d="M109 179Q128 195 157 199L146 213Q119 207 109 179" fill={pop}/><circle cx="110" cy="181" r="8" fill={pop}/></>}
 {o===10&&<>{[32,76,120,164].map(x=><path key={x} d={'M'+x+' 135v90'} stroke={ink} strokeOpacity=".42" strokeWidth="16"/>)}<path d="M0 177H220M0 206H220" stroke={ink} strokeWidth="10" strokeOpacity=".5"/><path d="M63 139L80 181L110 151L140 181L157 139Z"/><path d="M110 155V220M136 184H165V200L150 207L136 200Z" fill={paint}/></>}
 {o===11&&<><path d="M45 145L110 202L175 145" fill="none" stroke={ink} strokeWidth="15"/>{pair(<path d="M0 178L40 213L62 213L1 161Z"/>)}<path d="M110 158L99 174L106 181L95 211L110 219L125 211L114 181L121 174Z" fill={pop}/></>}
 {o===12&&<>{pair(<><path d="M29 166L76 138L80 151L40 177Z"/><path d="M8 179L37 194M5 190L34 205" stroke="#ffd274" strokeWidth="5"/>{[177,192,207].map(y=><circle key={y} cx="87" cy={y} r="5" fill="#ffcf61"/>)}</>)}<path d="M110 152V218" stroke={ink} strokeWidth="4"/><path d="M147 171H169V184L158 195L147 184Z" fill="#fd625c"/></>}
 </g><path d={body} fill="none"/></g>
}

export function Finish({clip,back=false}){
 return <g clipPath={'url(#'+clip+')'} stroke="none">
 <g transform={back?'translate(0 -38)':undefined}>
 <path d="M0 184Q47 223 110 208T220 184V228H0Z" fill="#160d351c"/>
 {[0,1].map(i=><g key={i} transform={i?'translate(220 0) scale(-1 1)':''}>
 <path d="M4 165Q17 219 59 213Q42 200 44 179Q51 206 74 221H0Z" fill="#170c3629"/>
 <path d="M19 191Q21 160 60 151Q32 163 19 191" fill="#ffffff69"/>
 <path d="M66 142Q80 156 110 157Q83 160 66 142" fill="#17092f12"/>
 </g>)}
 </g></g>
}
