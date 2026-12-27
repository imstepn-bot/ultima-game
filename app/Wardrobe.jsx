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
'M47 89Q28 21 110 24Q195 19 173 88L153 56Q111 69 70 49Z')
cuts[1].push(
'M45 103Q21 9 110 10Q202 11 175 103L159 70Q121 63 110 33Q91 62 60 68Z',
'M49 93Q29 68 39 36Q59 7 99 14Q161 -6 185 44L169 91L152 52L119 72L126 53Q94 77 55 74L72 56Z',
'M46 101Q21 22 107 24Q190 15 176 98L153 65L154 40Q121 74 71 66L88 49L58 68Z',
'M47 110Q11 97 25 76Q4 47 29 35Q32 8 68 17Q87 -4 110 11Q150 -5 164 21Q198 10 193 49Q219 68 192 82Q202 102 172 110L155 58Q135 74 117 44Q93 78 67 63Z')
export function Trim({g,cut,paint}){
 if(cut<5)return null
 if(!g&&cut===8)return <g fill={paint}><ellipse cx="110" cy="21" rx="33" ry="19"/><path d="M92 8Q79 25 101 31M112 6Q98 25 120 33" fill="none" stroke="#fff4"/></g>
 if(g&&cut===7)return <g fill={paint}><path d="M83 31Q102 -17 163 14Q210 43 187 107L208 153Q147 147 155 79Q160 30 83 31Z"/><path d="M90 25L130 24" stroke="#ffd04b" strokeWidth="8"/></g>
 if(g&&cut===5)return <g fill={paint}>{[38,182].map(x=><g key={x}>{[0,1,2,3,4,5].map(i=><ellipse key={i} cx={x} cy={97+i*16} rx={17-i} ry="15" transform={'rotate('+(i%2?34:-34)+' '+x+' '+(97+i*16)+')'}/>)}<path d={'M'+(x-10)+' 185h20'} stroke="#ff619d" strokeWidth="6"/></g>)}</g>
 if(g&&cut===8)return <g fill={paint}>{[39,181].map(x=><g key={x}>{[0,1,2,3].map(i=><circle key={i} cx={x} cy={83+25*i} r="23"/>)}</g>)}</g>
 return null
}
export function Hair({g,cut,paint}){
const shine=['M50 41Q74 38 81 29M104 32Q126 32 139 25M158 36L172 35','M56 39Q77 16 117 20M152 25Q166 33 169 48','M69 37Q106 16 151 37','M45 46Q56 25 72 32M95 27Q113 14 131 28M154 32Q169 32 170 47','M54 49Q57 39 71 36M105 22L112 32M152 38L164 47']
return <g fill={paint}><path d={cuts[g][cut]}/>
<path d={!g?(shine[cut]||shine[1]):'M52 48Q64 48 81 33M100 34Q115 20 130 27M153 36Q166 38 169 53'} opacity=".22" stroke="#fff3cd" strokeWidth="6" fill="none"/>
{g===1&&cut<4&&[0,1].map(k=><path key={k} transform={k?'translate(220 0) scale(-1 1)':''} d={cut===3?'M50 46Q26 74 42 103T32 164Q68 150 53 109T61 51':'M44 54Q26 114 61 138Q44 100 56 62'} strokeWidth="2"/>)}</g>}
export function Extras({g,a}){
if(!a)return null
if(a===1||a===2)return <g fill={a===1?'#fff2':'#17112c'} strokeWidth="4">
{[0,1].map(i=><g key={i} transform={i?'translate(220 0) scale(-1 1)':''}>
{g?(a===1?<circle cx="82" cy="97" r="20" stroke="#c38a41"/>:<path d="M53 78Q70 79 102 90Q101 114 79 112Q60 111 53 78"/>):(a===1?<rect x="60" y="81" width="42" height="32" rx="8"/>:<path d="M59 85Q84 79 102 86Q101 118 78 113Q56 110 59 85"/>)}
{a===2&&<path d="M69 100l13 -12" stroke="#98b9ea"/>}</g>)}<path d="M102 91h16"/></g>
if(a===3)return g?<g fill="#f3ddff"><path d="M54 31L88 35 110 8 132 35 166 31 153 43H67Z"/><path d="M110 19L120 32 110 45 100 32Z" fill="#ff57a4"/></g>:<path d="M78 32L72 5 95 19 110 2 126 19 149 5 142 32Z" fill="#ffc733"/>
if(a===4)return g?<g fill="#ff4281"><path d="M151 32Q117 -17 118 36Q119 64 151 40Q194 72 181 15Q172 7 151 32Z"/><circle cx="151" cy="35" r="10"/></g>:<g fill="#312849"><path d="M32 94C17 -19 203 -19 188 94" fill="none" stroke="#271e43" strokeWidth="11"/>{[24,170].map(x=><rect key={x} x={x} y="74" width="26" height="48" rx="11" stroke="#79e3ff" strokeWidth="4"/>)}</g>
return g?<g>{[0,1,2].map(i=><g key={i} transform={'translate('+(132+i*21)+' '+(21+i*12)+')'}>{[0,72,144,216,288].map(d=><ellipse key={d} transform={'rotate('+d+')'} cy="-8" rx="6" ry="9" strokeWidth="1" fill={i===1?'#ff8bc0':'white'}/>)}<circle r="5" fill="#ffd442" strokeWidth="1"/></g>)}</g>:<g fill="#ee3554"><path d="M40 43Q111 21 180 43V64Q109 46 40 64Z"/><path d="M174 51L209 32 198 52 213 68Z"/><path d="M54 51Q110 34 167 51" stroke="white" fill="none"/></g>}
export function Clothing({g,outfit:o,paint,skin,clip}){
const neck=g?'M15 215Q13 160 60 146L87 131H133L160 146Q207 160 205 215Z':o===0?'M10 214Q11 171 40 158Q22 132 55 124L160 123Q197 135 179 158Q209 169 210 214Z':'M10 214Q10 165 49 150L79 136H141L171 150Q210 165 210 214Z'
return <g><defs><clipPath id={clip}><path d={neck}/></clipPath></defs>
<path d={neck} fill={paint}/><g clipPath={'url(#'+clip+')'}>
{g?<>
{o===0&&<><path d="M47 151Q110 194 173 151L140 137H80Z" fill={skin}/><path d="M36 160Q110 199 184 160" fill="none" stroke="#fff9" strokeWidth="7"/></>}
{o===1&&<g fill="#fff3e0"><path d="M72 134Q33 192 110 161Q187 192 148 134Z"/><path d="M110 165V214" stroke="#fff9"/><circle cx="110" cy="181" r="4"/><circle cx="110" cy="198" r="4"/></g>}
{o===2&&<><path d="M75 137L110 207 145 137" fill="#fffffa"/><path d="M69 135L45 162 71 163 58 174 110 211 162 174 149 163 175 162 151 135 110 189Z" fill={paint}/><circle cx="158" cy="159" r="6" fill="gold"/></>}
{o===3&&<><path d="M47 151L110 188 173 151 149 136 110 158 71 136Z" fill="#202650" stroke="white" strokeWidth="5"/><path d="M103 178L72 210 109 197 144 210 117 178Z" fill="#ef4264"/></>}
{o===4&&<><path d="M47 150L80 134H140L173 150Q127 145 110 176Q93 145 47 150Z" fill={skin}/><path d="M71 144Q110 181 149 144" fill="none" stroke="#fff7d9" strokeWidth="5" strokeDasharray="2 6"/><path d="M110 165L118 176 110 189 102 176Z" fill="#77e6ff"/></>}
</>:<>
{o===0&&<><path d="M39 158Q110 218 181 158" fill="none" stroke="#fff9" strokeWidth="6"/><path d="M77 179v26m66-26v26" stroke="#fff9"/></>}
{o===1&&<><path d="M60 146Q110 200 160 146M14 185l30 11M206 185l-30 11" fill="none" stroke="#fff" strokeWidth="9"/><path d="M130 182h28v21h-28Z" fill="#fff8"/></>}
{o===2&&<g fill="#191631"><path d="M53 148L73 132H147L167 148 140 175 110 162 80 175Z"/><path d="M110 164V214" strokeWidth="6"/><path d="M145 184h24" stroke="white"/></g>}
{o===3&&<path d="M45 153L57 146 67 214H53ZM163 146L175 153 167 214H153ZM90 150L110 174 130 150L130 140H90Z" fill="white" stroke="white" strokeWidth="4"/>}
{o===4&&<><path d="M53 148L110 214 167 148 140 136H80Z" fill="#181624"/><path d="M78 141L110 199 142 141Z" fill="white"/><path d="M89 147V169L110 161 131 169V147Z" fill="#181624"/></>}
</>}</g><path d={neck} fill="none"/></g>}
