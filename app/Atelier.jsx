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
 if(a===9)return <g fill={g?'#c94972':'#295298'}><path d="M40 56Q47 5 110 5T180 56Z"/><path d={g?'M25 67Q110 18 195 67Z':'M39 54L171 45L209 63H45Z'}/><Star x={110} y={28}/></g>
 if(a===12)return <g><path d="M41 47Q110 27 179 47" fill="none" stroke={g?'#d15cb6':'#3151a8'} strokeWidth="14"/><path d="M173 45L208 20L201 49L211 68Z" fill={g?'#ed85c9':'#344981'}/></g>
 if(back)return null
 if(a===10)return g?<><Star x={144} y={114}/><Star x={62} y={107}/></>:<path d="M59 123L80 112" stroke="#ffdb9a" strokeWidth="10"/>
 if(a===11)return <g fill={g?'#9b2868':'#162642'}><Pair><path d={g?'M48 75L102 86Q106 135 58 105Z':'M45 83H105L98 105H61Z'}/><path d="M68 97L78 87" stroke="#fffb"/></Pair><path d="M99 90H121"/></g>
 return g?<path d="M53 49Q14 2 25 46Q19 81 53 49Q86 77 80 38Q84 7 53 49" fill="#39d3eb"/>:<path d="M155 19L124 48H140L128 69L170 34H149Z" fill="gold"/>
}
export function Fabric({o,g}){
 const c=g?'#ffebc1':'#192e55'
 return <g fill={c}>
 {o===7&&<path d="M15 171H205M15 193H205" stroke={c} strokeWidth={g?6:13}/>}
 {o===8&&<><path d="M72 138L110 202L148 138Z"/><path d="M110 185V216" stroke="white" strokeWidth="5"/><Star x={161} y={174}/></>}
 {o===9&&<path d={g?'M55 139Q110 184 165 139L119 166L155 209L110 180L88 208L96 166Z':'M42 144L110 190L177 144Z'} fill="#f74057"/>}
 {o===10&&<><Pair><path d="M56 142L84 180L110 150L91 126Z" fill="white"/></Pair>{[174,191,208].map(y=><circle key={y} cx="110" cy={y} r="4"/>)}</>}
 {o===11&&<><path d="M48 139L110 185L172 139" fill="none" stroke="#fff" strokeWidth="10"/><path d={g?'M110 180L80 160V200L110 180L140 200V160Z':'M106 173H115L124 205L110 214L96 205Z'} fill="#e52b66"/></>}
 {o===12&&<Pair><path d="M25 154L75 142L56 163Z" fill="gold"/>{[176,192,208].map(y=><circle key={y} cx="82" cy={y} r="5" fill="gold"/>)}</Pair>}
 </g>
}
export function Regalia({item,back=false}){
 const {level:l,accent:c,color:v,g}=item
 if(l===3)return back?null:<g stroke={c} fill="#201335"><Pair><path d={g?'M110 87L31 62L59 107L94 111Z':'M110 79L39 74L49 109H97Z'}/><path d="M59 95H96" stroke={v} strokeWidth="6"/></Pair><Star x={110} y={87}/></g>
 if(l===6)return <g fill="#292049" stroke={c}><Pair><path d={g?'M70 56L14 3L18 37L43 50L17 43L46 78Z':'M69 41Q17 52 21 3L6 32L19 65L52 76Z'}/><path d="M29 36L55 58" stroke={v} strokeWidth="7"/><Star x={44} y={55}/></Pair></g>
 if(l===8)return <g className="eclipseCrown" fill="#22143f" stroke={v}><ellipse cx="110" cy="27" rx="96" ry="18" fill="none" strokeWidth="3"/><Pair><path d="M110 5L86 35L58 7L59 35L20 17L45 62L110 49Z"/><path d="M55 48L85 42" strokeWidth="6"/><Star x={28} y={25}/><path d={g?'M46 51L34 74L51 62L59 83L65 50Z':'M67 52L34 82L42 61L20 58L36 42Z'} fill={g?'#f273fd':'#3965dd'}/><circle cx="54" cy="54" r="5" fill="#fff"/></Pair><path d="M110 5L133 34L110 65L87 34Z" fill={g?'#e353ff':'#267dff'}/><Star x={110} y={34}/></g>
 return <g stroke={c} fill={v}><Pair><path d={l===2?'M8 188L22 122L82 151L52 163L35 205Z':l===5?'M6 191L21 156L9 145L47 121L94 155L57 177Z':'M5 207L30 116L78 153L53 208Z'}/><path d="M22 179L43 141L68 155" fill="none" strokeWidth="5"/><Star x={40} y={163}/>{g?<path d="M53 144Q65 176 91 175M52 150Q63 183 94 181" fill="none" strokeWidth="2"/>:<path d="M18 146L47 135L63 150L49 143L28 163Z" fill={c}/>}{l===7&&<Star x={27} y={192} c="#66fcff"/>}</Pair><path d="M71 145L110 193L149 145" fill="none" strokeWidth="6"/><Star x={110} y={188}/></g>
}
