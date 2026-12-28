export function Pair({children}){return [0,1].map(i=><g key={i} transform={i?'translate(220 0) scale(-1 1)':''}>{children}</g>)}
function Star({x,y,c='#fff6a2'}){return <path transform={'translate('+x+' '+y+')'} d="M0 -11L3 -3L10 0L3 3L0 11L-3 3L-10 0L-3 -3Z" fill={c} stroke="none"/>}
export function Face({g,f,hair}){
 if(f<3)return null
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
 {o===7&&(g?<path d="M10 166H210M10 180H210M10 194H210M10 208H210" stroke={c} strokeWidth="5"/>:<><path d="M10 180H210" stroke={c} strokeWidth="23"/><path d="M67 139L87 171L110 149L133 171L153 139Z"/><path d="M10 204H210" stroke={c} strokeWidth="4"/></>)}
 {o===8&&(g?<><path d="M72 138L110 195L148 138Z"/><path d="M68 142L110 201L152 142M110 195V216" fill="none" stroke={c} strokeWidth="5"/><Pair><path d="M39 195H72V212H39Z" fill="none" stroke={c}/></Pair></>:<><Pair><path d="M50 145L66 150L42 217H0V160Z"/><path d="M58 197L77 184" stroke={c} strokeWidth="6"/></Pair><path d="M110 148V216" stroke={c} strokeWidth="6"/><Star x={143} y={172} c={accent}/></>)}
 {o===9&&<><path d={g?'M55 139Q110 184 165 139L119 166L155 209L110 180L88 208L96 166Z':'M42 144L110 190L177 144Z'} fill={c}/><path d={g?'M89 162L122 178':'M74 155L110 179L146 155'} stroke={accent} fill="none" strokeWidth="5"/><circle cx="110" cy={g?170:189} r="7" fill={accent}/></>}
 {o===10&&<><Pair>{g?<path d="M110 151C75 210 42 150 75 132Z"/>:<path d="M56 142L84 180L110 150L91 126Z"/>}</Pair>{[180,195,210].map(y=><circle key={y} cx="110" cy={y} r="3.5"/>)}{g?<Pair><Star x={55} y={190} c={c}/></Pair>:<path d="M133 181H165V199L149 207L133 199Z" fill="none" stroke={c}/>}</>}
 {o===11&&<><path d="M48 139L110 185L172 139" fill="none" stroke={c} strokeWidth="10"/><path d={g?'M110 180L80 160V200L110 180L140 200V160Z':'M106 173H115L124 205L110 214L96 205Z'} fill={accent}/>{g?<circle cx="110" cy="180" r="7"/>:<path d="M0 184H220M0 203H220" stroke={c} strokeWidth="4" strokeDasharray="76 68"/>}</>}
 {o===12&&<><Pair><path d="M25 154L75 142L56 163Z"/>{[176,192,208].map(y=><circle key={y} cx="82" cy={y} r="5" fill={accent}/>)}</Pair><path d={g?'M54 149L110 185L166 149':'M110 150V215'} fill="none" stroke={c} strokeWidth="6"/></>}
 </g>
}
export function Regalia({item,back=false}){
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
