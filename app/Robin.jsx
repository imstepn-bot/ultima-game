import {useId} from 'react'

const ink='#150f22'
const sides=draw=>[0,1].map(i=><g key={i} transform={i?'translate(220 0) scale(-1 1)':undefined}>{draw(i)}</g>)
export default function Robin({part,back=false}){
 const key='robin'+useId().replace(/:/g,'')
 const paint=i=>'url(#'+key+i+')'
 return <g stroke={ink} strokeWidth="1.85" strokeLinejoin="round" strokeLinecap="round">
 <defs>{[['#ffe0bd','#ffc6a5','#ed9978'],['#060922','#0f68b2','#67e3ff'],['#090815','#37314e','#090819'],['#ffb32c','#e95608','#a42507'],['#443ecc','#232b93','#0c104a']].map((colors,i)=><linearGradient key={i} id={key+i} x2={i===2?'100%':'16%'} y2={i===2?'0%':'100%'}>{colors.map((color,j)=><stop key={j} offset={j/2} stopColor={color}/>)}</linearGradient>)}</defs>
 {part===3&&<g stroke="none" fill="#efb4ff">
 {Array.from({length:24},(_,j)=><g key={j} transform={'rotate('+j*15+' 110 110) translate(110 '+(17+Math.sin(j*2)*5)+')'}>
 {j%8===5?<>{[0,72,144,216,288].map(a=><path key={a} transform={'rotate('+a+')'} d="M0 0Q-12 -13 -2 -16L0 -13L2 -16Q12 -13 0 0" fill="#ffe1fc" stroke="#dc83fc" strokeWidth=".8"/>)}<circle r="3" fill="white"/></>:<path d="M-10 0Q1 -10 10 -3Q2 5 -10 0" stroke="#fff1ff" strokeWidth=".8"/>}
 <circle cy="15" cx="4" r="1.2" fill="white"/>
 </g>)}
 </g>}
 {part===0&&<>
 {sides(()=><><ellipse cx="51" cy="109" rx="12" ry="15" fill="#ffc19e"/><path d="M43 108Q44 97 54 110L53 119Q45 115 48 110" fill="#c77661" strokeWidth="1"/></>)}
 <path d="M49 89C49 17 171 17 171 89L164 113Q160 139 118 154Q110 157 102 154Q60 139 56 113Z" fill={paint(0)}/>
 <path d="M55 92Q60 45 110 46Q160 45 165 92Q157 63 110 66Q63 63 55 92" fill="#d9876c" opacity=".14" stroke="none"/>
 {sides(i=><>
 <path d="M58 84Q70 76 94 87Q73 80 58 84" fill={ink} strokeWidth=".7"/>
 <path d="M60 99Q74 81 97 102Q94 118 73 115Q63 112 60 99" fill="white" stroke="none"/>
 <ellipse cx="79" cy="104" rx="11.7" ry="11.9" fill={paint(1)} strokeWidth="1.2"/>
 <ellipse cx="79" cy="102" rx="7.5" ry="9.5" fill="#070d24"/>
 <path d="M71 109Q79 119 87 109Q80 114 71 109" fill="#8efaff" stroke="none"/>
 <circle cx={i?84:74} cy="99" r="3" fill="white" stroke="none"/>
 <circle cx={i?73:85} cy="108" r="1.3" fill="white" stroke="none"/>
 <path d="M56 93L62 95Q81 81 97 101Q80 86 63 101L62 107Q59 99 56 93" fill={ink} strokeWidth="1.2"/>
 <path d="M65 95L61 89M70 92L68 86M76 91L75 87M69 114Q76 117 85 115M65 88Q82 83 96 95" strokeWidth="1.2" fill="none"/>
 <ellipse cx="75" cy="122" rx="10" ry="3" fill="#ed8278" opacity=".27" stroke="none"/>
 </>)}
 <path d="M106 100Q110 107 109 121L112 123" fill="#de8f71" stroke="#79402e" strokeWidth="1.2"/>
 <path d="M95 129Q110 137 126 129Q112 141 95 129" fill="#bf574a" stroke="#561f27" strokeWidth="1.15"/>
 <path d="M106 139Q110 140 114 139" fill="none" stroke="#bc6b56" strokeWidth="1"/>
 </>}
 {part===1&&<>
 {back&&<path d="M35 83C28 -18 192 -18 185 83Q194 161 110 162Q26 161 35 83" fill={paint(2)}/>}
 {sides(()=> <g transform={back?'scale(1 .87)':undefined}>
 <path d="M111 45C74 35 63 58 64 101C65 136 101 153 85 185Q85 175 73 169Q77 181 82 184Q52 187 42 167Q38 180 52 187C-2 176 28 142 30 117C34 93 9 56 47 20Q71 -1 111 5" fill="#0b0917"/>
 <path d="M108 43C56 10 34 56 44 108C50 138 12 158 43 180C26 150 62 146 55 97Q51 22 108 43" fill={paint(2)} stroke="none"/>
 <path d="M105 44C58 26 52 74 61 114C68 141 88 159 84 179Q80 162 65 152Q56 142 56 119Q37 160 68 181C34 169 56 134 54 110C39 41 78 20 105 44" fill="#28233b" stroke="none"/>
 <path d="M57 77Q60 37 88 41Q67 44 57 77M36 115Q36 131 26 148Q31 131 36 115M31 80Q20 38 62 15Q30 42 31 80" fill="#d8c8ed" stroke="none"/>
 <path d="M41 145Q33 154 38 166M50 104Q41 71 57 47M75 41Q61 48 61 61M32 63Q35 46 43 42" stroke="#9488b9" strokeWidth="1" fill="none"/>
 </g>)}
 {!back&&<>
 <path d="M99 18Q110 12 121 18" fill="none" strokeWidth="5"/>
 <path d="M99 18Q110 12 121 18" fill="none" stroke="#fff6e6" strokeWidth="2"/>
 {sides(()=><g transform="rotate(-6 80 20)">
 <path d="M53 19L41 58L48 18Z" fill="white"/>
 <ellipse cx="76" cy="19" rx="28" ry="14.8" fill="#fffbec"/>
 <ellipse cx="76" cy="19" rx="23.5" ry="11.6" fill={paint(3)} strokeWidth="1"/>
 <path d="M57 15Q65 9 79 11L67 17Q58 20 57 15" fill="white" stroke="none"/>
 <path d="M76 28Q86 16 97 18Q95 27 76 28" fill="#ffe17f" opacity=".14" stroke="none"/>
 </g>)}</>}
 </>}
 {part===2&&(back?<g>
 <path d="M7 170Q8 126 62 117L54 102Q110 88 166 102L158 117Q212 126 213 170Z" fill={paint(4)}/>
 <path d="M62 117Q110 131 158 117" stroke="#111545" fill="none"/>
 {sides(()=><path d="M29 135Q50 142 49 169L41 169Q41 146 29 135" fill="#17195c" stroke="none"/>)}
 </g>:<g>
 <path d="M12 225C6 204 10 169 30 157Q38 151 65 146L53 130Q110 112 167 130L155 146Q182 151 190 157C210 169 214 204 208 225Z" fill={paint(4)}/>
 {sides(()=><>
 <path d="M39 157Q21 164 17 194Q24 171 39 166" fill="#706bdf" stroke="none"/>
 <path d="M46 164Q59 184 54 225H37Q49 199 46 164" fill="#141857" stroke="none"/>
 <path d="M46 166Q55 181 51 225" fill="none" stroke="#11153e"/>
 <path d="M54 131L65 146L54 151Q68 165 102 181Z" fill="#3737a6" stroke="#12143a"/>
 <path d="M63 197Q78 205 106 199Q83 212 63 197" fill="#141958" stroke="none"/>
 </>)}
 <path d="M61 132Q110 119 159 132Q137 166 110 185Q83 166 61 132Z" fill="currentColor" color="inherit"/>
 <path d="M83 154Q110 166 137 154Q110 172 83 154" fill="#753427" opacity=".22" stroke="none"/>
 <path d="M61 132Q83 166 110 185Q137 166 159 132M110 185V225" strokeWidth="4" fill="none"/>
 <path d="M61 132Q83 166 110 185Q137 166 159 132M110 185V225" stroke="#edeaff" strokeWidth="1.8" fill="none"/>
 <rect x="107" y="185" width="6" height="10" rx="2" fill="#ececff" strokeWidth="1.2"/>
 <g fill="#e0daff" strokeWidth=".8">{[0,60,120,180,240,300].map(a=><ellipse key={a} transform={'rotate('+a+' 145 197)'} cx="145" cy="190" rx="3.6" ry="6"/>)}
 <circle cx="145" cy="197" r="3" fill="#ac9ef4"/></g>
 </g>)}
 </g>
}
