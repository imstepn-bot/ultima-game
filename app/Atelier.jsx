import {Beard} from './Details'
export function Pair({children}){return [0,1].map(i=><g key={i} transform={i?'translate(220 0) scale(-1 1)':''}>{children}</g>)}
function Star({x,y,c='#fff6a2'}){return <path transform={'translate('+x+' '+y+')'} d="M0 -11L3 -3L10 0L3 3L0 11L-3 3L-10 0L-3 -3Z" fill={c} stroke="none"/>}
export function Face({g,f,hair}){
 if(f<3)return null
 if(!g&&[3,5,7].includes(f))return <Beard variant={f===3?1:f===5?0:2} hair={hair}/>
 return <g strokeWidth="2">
 {f===3&&(g?<Pair><path d="M69 118h1m6 -5h1m4 8h1m8 -5h1m5 -3h1" stroke="#9c4939" strokeWidth="3"/></Pair>:<path d="M50 104Q110 183 170 104Q155 158 110 155Q62 153 50 104" fill={hair}/>)}
 {f===4&&<><Pair><ellipse cx="70" cy="114" rx="14" ry="5" fill="#ff755f" opacity=".37" stroke="none"/></Pair><path d="M93 120Q110 126 127 120Q112 148 93 120" fill="#fff" stroke="#913946"/></>}
 {f===5&&(g?<Pair><path d="M57 92L51 77L66 86Q81 73 97 91Q78 81 57 92" fill="#542279"/><Star x={57} y={112}/></Pair>:<path d="M95 139Q110 144 125 139L114 154H106Z" fill={hair}/>)}
 {f===6&&<path d="M61 99Q78 83 98 99" strokeWidth="5" fill="none"/>}
 {f===7&&(g?<><path d="M96 124Q110 115 124 124Q110 139 96 124" fill="#cb3562" stroke="#992848"/><circle cx="142" cy="117" r="2"/></>:<path d="M110 117Q104 112 89 122L80 118Q83 134 110 121Q138 135 141 118L131 122Q116 111 110 117" fill={hair}/>)}
 {f===8&&<Pair><path d="M54 111L76 122M53 118L68 126" stroke={g?'#a22268':'#36517d'} strokeWidth="4"/></Pair>}
 </g>
}
export function Extra({a,g,back}){
 if(a===8)return back?null:g?<path d="M53 28A15 15 0 1 0 72 46Q51 46 53 28" fill="gold"/>:<g stroke="#c89132" fill="#fff2"><circle cx="82" cy="96" r="21"/><path d="M61 98Q38 122 67 147" fill="none"/></g>
 if(a===9)return <g fill={g?'#c94972':'#295298'}>
 <path d="M37 56Q41 5 110 5T183 56Z"/>
 <path d="M110 6Q78 10 76 48M110 6Q142 10 144 48" fill="none" stroke="#ffffff42"/>
 <path d={g?'M18 65Q27 40 110 40T202 65Q184 75 153 65Q110 54 67 65Q36 75 18 65Z':back?'M37 48Q110 37 183 48V63Q110 54 37 63Z':'M37 49Q100 36 178 46L208 60Q206 71 152 63Q103 54 37 64Z'}/>
 {back&&!g?<rect x="85" y="46" width="50" height="13" rx="6" fill="#141932"/>:<Star x={110} y={26}/>}</g>
 if(a===12)return <g><path d="M41 47Q110 27 179 47" fill="none" stroke={g?'#d15cb6':'#3151a8'} strokeWidth="14"/><path d="M173 45L208 20L201 49L211 68Z" fill={g?'#ed85c9':'#344981'}/></g>
 if(back)return null
 if(a===10)return g?<><Star x={144} y={114}/><Star x={62} y={107}/></>:<path d="M59 123L80 112" stroke="#ffdb9a" strokeWidth="10"/>
 if(a===11)return <g fill={g?'#9b2868':'#162642'}><Pair><path d={g?'M48 75L102 86Q106 135 58 105Z':'M45 83H105L98 105H61Z'}/><path d="M68 97L78 87" stroke="#fffb"/></Pair><path d="M99 90H121"/></g>
 return g?<path d="M53 49Q14 2 25 46Q19 81 53 49Q86 77 80 38Q84 7 53 49" fill="#39d3eb"/>:<path d="M155 19L124 48H140L128 69L170 34H149Z" fill="gold"/>
}
export function Fabric({o,g,ink:c}){
 const accent=c==='#17132b'?'#942356':'#ffce67'
 return <g fill={c}>
 {o===7&&(g?<path d="M10 158Q110 177 210 158M10 172Q110 191 210 172M10 186Q110 205 210 186M10 200Q110 219 210 200" stroke={c} strokeWidth="5"/>:<><path d="M10 180H210" stroke={c} strokeWidth="23"/><path d="M67 139L87 171L110 149L133 171L153 139Z"/><path d="M10 204H210" stroke={c} strokeWidth="4"/></>)}
 {o===8&&(g?<><path d="M72 138L110 195L148 138Z"/><path d="M68 142L110 201L152 142M110 195V216" fill="none" stroke={c} strokeWidth="5"/><Pair><path d="M42 191Q57 198 72 191V199Q58 217 42 199Z" fill="none" stroke={c}/></Pair></>:<><Pair><path d="M50 145L66 150L42 217H0V160Z"/><path d="M58 197L77 184" stroke={c} strokeWidth="6"/></Pair><path d="M110 148V216" stroke={c} strokeWidth="6"/><Star x={143} y={172} c={accent}/></>)}
 {o===9&&<><path d={g?'M55 139Q110 184 165 139L119 166L155 209L110 180L88 208L96 166Z':'M42 144L110 190L177 144Z'} fill={c}/><path d={g?'M89 162L122 178':'M74 155L110 179L146 155'} stroke={accent} fill="none" strokeWidth="5"/><circle cx="110" cy={g?170:189} r="7" fill={accent}/></>}
 {o===10&&<><Pair>{g?<path d="M110 151C75 210 42 150 75 132Z"/>:<path d="M56 142L84 180L110 150L91 126Z"/>}</Pair>{[180,195,210].map(y=><circle key={y} cx="110" cy={y} r="3.5"/>)}{g?<Pair><Star x={55} y={190} c={c}/></Pair>:<path d="M133 181H165V199L149 207L133 199Z" fill="none" stroke={c}/>}</>}
 {o===11&&<><path d="M48 139L110 185L172 139" fill="none" stroke={c} strokeWidth="10"/><path d={g?'M110 180C61 131 59 226 110 185C161 226 159 131 110 180Z':'M106 173H115L124 205L110 214L96 205Z'} fill={accent}/>{g?<circle cx="110" cy="180" r="7"/>:<path d="M0 184H220M0 203H220" stroke={c} strokeWidth="4" strokeDasharray="76 68"/>}</>}
 {o===12&&<><Pair><path d="M25 154L75 142L56 163Z"/>{[176,192,208].map(y=><circle key={y} cx="82" cy={y} r="5" fill={accent}/>)}</Pair><path d={g?'M54 149L110 185L166 149':'M110 150V215'} fill="none" stroke={c} strokeWidth="6"/></>}
 </g>
}
export function Regalia({item,back=false}){
 if(item.level>=15)return <Legendary item={item} back={back}/>
 const {level:l,accent:c,color:v,g}=item
 if(l>8&&item.slot===0){
 const design={
  10:'M108 87L29 69L58 109L95 112Z',
  12:'M110 8L57 16L25 84L64 53L110 70Z',
  15:'M41 70L14 3L87 29Z',
  18:'M111 83L18 60L61 115L96 109Z',
  20:'M71 50L14 8L27 48L8 38L42 75Z',
  23:'M110 22L57 12L19 32L67 45L61 28Z',
  25:'M110 27L55 7L72 33L14 10L47 63L82 43Z',
  28:'M110 4L82 30L23 14L43 52L57 38L68 62L110 42Z',
  30:'M110 3L84 23L51 3L59 32L9 8L33 66L61 48L84 60L110 44Z'
 }[l]
 const mask=l===10||l===18
 if(back&&mask)return null
 return <g className={l>=25?'eclipseCrown':''} fill={v} stroke={c}>
 {(l===23||l>=28)&&<ellipse cx="110" cy="33" rx="100" ry="20" transform={'rotate('+(g?-9:9)+' 110 33)'} strokeWidth="3" fill="none"/>}
 <Pair><path d={design}/>{mask?<path d={g?'M55 92L93 96L78 102Z':'M57 94H94'} strokeWidth="6" fill={c}/>:<><path d={g?'M50 32Q49 59 34 85':'M32 23L55 45L47 63'} fill="none"/><Star x={g?35:53} y={g?79:42} c={c}/></>}</Pair>
 {l!==15&&l!==20&&<path d={mask?'M110 77L122 89L110 104L98 89Z':'M110 10L133 34L110 61L87 34Z'} fill={g?'#eb4db3':'#336ad5'}/>}
 {l>=25&&<Star x={110} y={34} c="white"/>}
 </g>
 }
 if(l>8&&item.slot===2){
 const shape={
  11:'M4 203L24 118L48 152L68 129L89 181Z',
  14:'M13 212L23 149L89 135L63 178L78 211Z',
  17:'M11 202L37 134L87 150L65 166L92 202Z',
  19:'M76 185L15 130L32 168L6 156L28 198Z',
  22:'M11 196L33 123L65 148L82 137L73 181Z',
  24:'M9 199L29 138L95 158L62 187L47 173Z',
  27:'M8 209L32 139L76 174L93 155L81 213Z',
  29:'M5 210L26 104L49 146L70 124L92 174L66 209Z'
 }[l]
 return <g stroke={c} fill={v} className={l===29?'eclipseCrown':''}><Pair><path d={shape}/><path d={g?'M29 166Q55 196 89 167Q90 204 110 201':'M28 178L51 156L84 180L110 167'} fill="none" strokeWidth="5"/><Star x={49} y={173} c={c}/>{l>20&&<Star x={29} y={195} c="white"/>}</Pair><path d="M110 157L128 184L110 207L92 184Z" fill={v}/><Star x={110} y={184} c={c}/></g>
 }
 if(l===3)return back?null:<g stroke={c} fill="#201335"><Pair><path d={g?'M110 87L31 62L59 107L94 111Z':'M110 79L39 74L49 109H97Z'}/><path d="M59 95H96" stroke={v} strokeWidth="6"/></Pair><Star x={110} y={87}/></g>
 if(l===6)return <g fill="#292049" stroke={c}><Pair><path d={g?'M70 56L14 3L18 37L43 50L17 43L46 78Z':'M69 41Q17 52 21 3L6 32L19 65L52 76Z'}/><path d="M29 36L55 58" stroke={v} strokeWidth="7"/><Star x={44} y={55}/></Pair></g>
 if(l===8)return <g className="eclipseCrown" fill="#22143f" stroke={v}><ellipse cx="110" cy="27" rx="96" ry="18" fill="none" strokeWidth="3"/><Pair><path d="M110 5L86 35L58 7L59 35L20 17L45 62L110 49Z"/><path d="M55 48L85 42" strokeWidth="6"/><Star x={28} y={25}/><path d={g?'M46 51L34 74L51 62L59 83L65 50Z':'M67 52L34 82L42 61L20 58L36 42Z'} fill={g?'#f273fd':'#3965dd'}/><circle cx="54" cy="54" r="5" fill="#fff"/></Pair><path d="M110 5L133 34L110 65L87 34Z" fill={g?'#e353ff':'#267dff'}/><Star x={110} y={34}/></g>
 return <g stroke={c} fill={v}><Pair><path d={l===2?'M8 188L22 122L82 151L52 163L35 205Z':l===5?'M6 191L21 156L9 145L47 121L94 155L57 177Z':'M5 207L30 116L78 153L53 208Z'}/><path d="M22 179L43 141L68 155" fill="none" strokeWidth="5"/><Star x={40} y={163}/>{g?<path d="M53 144Q65 176 91 175M52 150Q63 183 94 181" fill="none" strokeWidth="2"/>:<path d="M18 146L47 135L63 150L49 143L28 163Z" fill={c}/>}{l===7&&<Star x={27} y={192} c="#66fcff"/>}</Pair><path d="M71 145L110 193L149 145" fill="none" strokeWidth="6"/><Star x={110} y={188}/></g>
}

export function Prism({item,id}){
 const {level:l,g}=item
 const [angle,...colors]={
  16:g?[32,'#381352','#aa275c','#ff8465','#ffe6ab','#fb5378']:[-25,'#040f33','#173e78','#42d1de','#071643','#216d91'],
  21:g?[125,'#302672','#249daf','#80ffc7','#8469ed','#33176e']:[90,'#080721','#28135b','#ad72ff','#fff','#712cff','#100321'],
  26:g?[55,'#702775','#ff90de','#fff0e2','#93bcff','#624191']:[-60,'#140c44','#5141ca','#91f5ff','#223296','#ffe781','#451282']
 }[l]
 return <linearGradient id={id} gradientTransform={'rotate('+angle+' .5 .5)'}>{colors.map((c,i)=><stop key={i} offset={i/(colors.length-1)} stopColor={c}/>)}</linearGradient>
}

function Legendary({item,back}){
 const {level:l,g,color:v,accent:c}=item
 const edge=g?'#fff5df':'#ccfcff',dark='#15112f'
 if(l===18&&back)return null
 if(l===18)return <g stroke={c} strokeWidth="2.5" fill={v}><Pair>
 <path fillRule="evenodd" d={g?'M110 88Q77 57 30 55L47 82L34 77Q46 128 99 108L110 98ZM56 86Q79 79 101 93Q84 118 56 94Z':'M110 77L39 66L47 112L94 117L110 104ZM55 84L101 90L97 106L59 105Z'}/>
 <path d={g?'M35 55Q35 36 61 39L90 71Q59 51 35 55Z':'M39 66L70 78L42 82Z'} fill={edge}/>
 <circle cx="53" cy="111" r="4" fill={c}/></Pair><path d="M110 78L119 90L110 105L101 90Z" fill={edge}/></g>
 if(l===23)return <g stroke={c} fill="none" strokeWidth="4">
 {g?<><circle cx="110" cy="31" r="25" fill="#ad67a9"/><ellipse cx="110" cy="32" rx="100" ry="15" transform="rotate(-12 110 32)" stroke="#ffda91"/><ellipse cx="110" cy="32" rx="78" ry="9" transform="rotate(-12 110 32)"/><circle cx="38" cy="59" r="6" fill={edge}/></>:<><path d="M42 54A77 36 0 1 1 178 54" strokeWidth="8" strokeDasharray="28 6"/><Pair><rect x="21" y="46" width="21" height="43" rx="8" fill={dark}/><path d="M32 55V79" stroke="#fe6583"/></Pair><path d="M110 6L91 36H108L102 57L131 23H113L121 6Z" fill={edge}/></>}</g>
 if(l===28)return <g fill={v} stroke={c}><Pair><path d={g?'M110 56L47 69L18 17L65 42L53 5L94 35Z':'M110 53L64 58L27 30L80 34L100 10Z'}/><path d="M41 49L42 75" stroke="#ffc867"/><circle cx="42" cy="76" r="5" fill="#ffc867"/></Pair>
 {g?<><path d="M90 10H130L117 31L130 54H90L103 31Z" fill="#7843a0"/><path d="M100 18H120L110 31L121 48H99L110 31Z" fill="#ffcf79" stroke="none"/></>:<><circle cx="110" cy="34" r="29" stroke="#ecaf4d" strokeWidth="6"/>{Array.from({length:12},(_,i)=><path key={i} transform={'rotate('+i*30+' 110 34)'} d="M110 10V14"/>)}<path d="M110 19V34L124 41" fill="none"/></>}</g>
 if(item.slot===0){
 const [shape,inlay]={
  15:g?['M45 75Q6 42 21 5Q64 18 79 58Z','M43 58L30 19L65 49Z']:['M38 81L15 10L63 31L86 67L51 54Z','M34 57L25 22L58 42L48 39Z'],
  20:g?['M52 72L8 49L32 44L5 14L52 28L64 5L89 57Z','M50 55L23 24L61 41L67 24L80 53Z']:['M66 70Q5 52 15 3L35 25L40 9L55 43L97 46Z','M25 29L55 49L75 53L55 60Z'],
  25:g?['M110 46Q66 -15 26 24Q4 47 43 73Q25 23 71 52L110 65Z','M46 23Q63 16 88 43L58 32Z']:['M93 58C5 106 -6 9 54 7C106 4 91 69 48 46Q77 46 58 26Q8 38 93 58Z','M17 33L33 38L25 48Z'],
  30:g?['M110 60Q40 77 13 24L61 43L46 8L87 29Q88 5 110 3Z','M98 49L60 21L78 49L42 42L67 56Z']:['M110 7L77 28L13 5L37 53L25 86L70 60L110 63Z','M30 21L76 39L97 29L74 55L44 45Z']
 }[l]
 return <g fill={g&&l===15?'#e1faff':v} stroke={g&&l===15?'#7662b1':c} strokeWidth="2.6">
 <Pair><path d={shape}/><path d={inlay} fill={l===15?(g?'#f08ca8':dark):c} stroke="none"/>
 {l===20&&<path d="M31 49L16 78L43 65L27 104L55 71L68 62Z" fill={v}/>}
 {l===25&&g&&[0,1,2,3].map(i=><circle key={i} cx={42+15*i} cy={63-i*4} r={5+i} fill={edge}/>)}
 {l===30&&g&&<path d="M46 51L29 69L13 106L36 91L49 66Z" fill={c}/>}</Pair>
 {l!==15&&<path d={l===25?'M110 4L135 40L110 68L85 40Z':'M110 8L134 49L110 65L86 49Z'} fill={dark}/>}
 {l===30&&!g&&<Pair><path d="M43 40L23 63L31 110L48 122L53 68L92 52Z" fill="#822046"/><path d="M40 66L39 97" strokeWidth="5"/></Pair>}
 {l===30?<g><circle cx="110" cy="40" r="19" fill="#ff871c"/><Star x={110} y={40} c="#fff"/></g>:l!==15&&<Star x={110} y={41} c={c}/>}</g>
 }
 const [outline,trim]={
  17:g?['M110 213Q98 166 62 151Q12 121 18 174Q-3 182 22 199Q9 218 55 215Z','M21 179Q13 127 49 164Q90 126 78 198Q54 165 21 179Z']:['M110 216L110 156L51 145L17 132L5 177L28 181L17 216Z','M8 175L49 158L83 183L53 182L21 204L30 182Z'],
  19:g?['M110 217Q25 217 5 113Q44 139 66 138L110 191Z','M15 136L70 174L40 171L82 200Q33 192 15 136Z']:['M110 216L67 142L4 159L36 177L10 180L56 211Z','M12 159L66 153L86 184L56 165Z'],
  22:g?['M110 215L60 148L27 108L30 150L4 126L18 179L4 166L27 205Z','M18 146L45 173L33 126L84 192Z']:['M110 216L82 157L30 137L10 154L10 208L52 216Z','M10 159L35 143L69 164L34 177L10 173Z'],
  24:g?['M110 213Q51 223 18 201Q-6 153 46 146Q74 142 110 200Z','M26 201Q-3 155 43 157Q68 159 56 195Q34 211 26 201Z']:['M110 215L79 147L17 123L23 192L9 213Z','M17 123L80 160L44 157L24 173Z'],
  27:g?['M110 211Q32 125 8 163Q64 163 16 209Q64 180 110 211Z','M19 204Q97 125 17 158Q81 116 85 191Z']:['M110 216L110 177H80V151H29V166H6V215Z','M7 183H38V165H63V197H87V207H49V185Z'],
  29:g?['M110 217Q25 231 7 172Q44 185 19 120Q77 128 110 196Z','M21 122Q71 135 82 188Q53 172 21 122Z']:['M110 216L57 125L22 107L26 155L7 169L13 216Z','M25 117L68 155L88 195L57 178L40 192Z']
 }[l]
 return <g stroke={c} fill={v} strokeWidth="2.5">
 <Pair><path d={outline}/><path d={trim} fill={c} fillOpacity=".53"/>
 {l===17&&<path d="M42 149L62 174L42 201L22 174Z" fill="#31d799" stroke={edge}/>}
 {l===19&&<path d="M14 163L46 192L33 190L79 209" fill="none" stroke={edge}/>}
 {l===22&&<path d="M19 180L58 192M18 190L56 204" stroke={edge} strokeWidth="5"/>}
 {l===24&&[0,1,2].map(i=><circle key={i} cx={44+i*16} cy={172+i*10} r="5" fill={edge}/>)}
 {l===27&&[0,1,2].map(i=><rect key={i} x={12+i*25} y={140+i*18} width="12" height="12" fill={edge} stroke="none"/>)}
 {l===29&&g&&<path d="M11 174Q6 220 65 212Q92 209 110 184Q55 196 11 174Z" fill="#a756c9"/>}
 {l===29&&!g&&<><path d="M12 162L62 178L87 213H10Z" fill="#572da2"/><Star x={41} y={188} c="#fff"/></>}
 </Pair>
 {l===17&&<path d={g?'M110 165Q72 197 110 215Q148 197 110 165Z':'M110 161L133 179L110 212L87 179Z'} fill="#0c3b39"/>}
 {l===19&&<path d={g?'M110 214Q82 193 108 164Q102 177 117 181L123 173Q139 198 110 214Z':'M83 171L110 182L137 171L110 212Z'} fill="#ff782d"/>}
 {l===22&&<path d={g?'M110 212L90 180L110 190L130 180Z':'M84 169L110 178L136 169L123 200L110 210L97 200Z'} fill={dark}/>}
 {l===24&&<g><circle cx="110" cy="183" r="18" fill="#ff852c"/><Star x={110} y={183} c={c}/></g>}
 {l===27&&<path d="M99 181H110V174H120V192H109V199H99Z" fill={c}/>}
 {l===29&&(g?<><path d="M85 169Q110 201 135 169" stroke={edge} strokeDasharray="1 6" fill="none" strokeWidth="5"/><Star x={110} y={195} c={c}/></>:<path d="M110 161L133 179L110 212L87 179Z" fill={dark}/>)}
 {(l===17||l===29&&!g)&&<path d="M110 174L119 185L110 198L101 185Z" fill={c}/>}
 </g>
}
