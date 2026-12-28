const navy='#15233f',ice='#89eaff',lilac='#c2aaff',fire='#ff7923'
function Pair({children}){return <>{children}<g transform="translate(220 0) scale(-1 1)">{children}</g></>}
function Star({x=110,y=180,r=14,c='white'}){
 return <g transform={'translate('+x+' '+y+') scale('+r/16+')'} stroke={c} strokeWidth="2.6">{[0,60,120,180,240,300].map(a=><path key={a} transform={'rotate('+a+')'} d="M0 0V16M-5 7L0 12L5 7" fill="none"/>)}</g>
}
export function Cap({item,back}){
 const {level:n,g}=item,c=g?lilac:n>=16?fire:ice
 if(n===4&&g||n===19)return <g><path d="M34 89C15 -19 205 -19 186 89" fill="none" stroke={n===4?'white':navy} strokeWidth="11"/><Pair><rect x="17" y="61" width="36" height="55" rx="17" fill={n===4?'#ede7ff':navy}/><Star x={35} y={88} r={13} c={n===4?'#8f62cc':ice}/></Pair>{!g&&!back&&<path d="M186 98Q187 131 131 129h-9" fill="none" strokeWidth="6"/>}</g>
 if(n===6||n===24)return <g><path fill={n===6?(g?'#a16aea':'#667795'):navy} d={g||back?'M41 122Q110 157 179 122L183 155Q110 195 37 155Z':'M46 96L110 113L174 96L162 146L110 166L58 146Z'}/>{g?<><path d="M48 143Q117 178 172 142" stroke={ice} fill="none"/><Star y={151} r={11}/></>:!back&&<path d="M60 116L78 143L82 122L98 142L104 126L117 143L127 123L140 145L159 115L110 129Z" fill="white" strokeWidth="1"/>}</g>
 if(n===7)return <g><circle cx="158" cy="43" r="20" fill="#8061ad"/><Star x={158} y={43} r={23}/><path d="M158 60l-6 15 6 8 6-8Z" fill={ice}/></g>
 if(n===13&&g)return <g><path fill={lilac} d="M46 18L76 35L89 11L110 30L132 11L146 35L175 18L159 58H61Z"/><path fill={ice} d="M110 2L128 32L110 58L92 32Z"/><Star y={33} r={12}/></g>
 if(n===29||g&&n===18)return <g><path d="M33 78L110 70L187 78V101L173 116H132L110 102L88 116H47L33 101Z" fill={back?navy:g?'#5049cc':'#cb4317'} strokeWidth={n===18?8:4}/>{!back&&<><path d="M39 82L108 76L178 82L163 90L72 98L45 108Z" fill={g?ice:'#ffc842'} stroke="none"/><path d="M60 103L81 81M81 98L96 81" stroke="white" strokeWidth="5"/></>}</g>
 const hard=n===20||n===13
 return <g>
 {n===5&&g&&<circle cx="110" cy="16" r="15" fill="white"/>}
 <path d={hard?'M29 102V59Q33 4 110 4T191 59V102L164 80L157 60H63L56 80Z':'M32 63Q28 23 110 23T188 63Z'} fill={g&&n===5?lilac:g&&hard?'#dceaff':navy}/>
 {hard?<><path d="M38 52L84 19L110 42L133 13L182 54L130 32L109 55L83 36Z" fill={c}/>{!back&&!g&&(n===13?<path d="M46 48L110 62L174 48L142 78L121 76L110 116L98 76L77 78Z" fill="#738bab"/>:<path d="M29 93L110 128L191 93L169 149L110 165L51 149Z" fill={fire}/>)}</>:<>
 <rect x="29" y="43" width="162" height="28" rx="9" fill={g? n===5?'#aa84df':navy:'#344462'}/>
 {n===5&&!g&&<Pair><rect x="22" y="48" width="29" height="72" rx="12" fill="#796858"/><circle cx="38" cy="55" r="21" fill="#decbb9"/></Pair>}
 {n===18?<path d="M33 52L4 66L61 70L87 53Z" fill={navy}/>:<Star y={56} r={12} c={c}/>}
 </>}
 </g>
}
export function Coat({item,back}){
 const {level:n,g,wheel}=item
 const c=wheel?'#99dc38':g?lilac:n>15?fire:ice
 const base=wheel?'#56971c':g?({8:'#fff8eb',9:'#966ae4',14:'#7d69d8',15:'#efefff',21:'#cddafe',22:'#c597eb',28:'#353754',30:'#e8faff'})[n]:({9:'#5183ac',25:fire,28:fire})[n]||navy
 return <g transform={back?'translate(0 -38)':undefined}>
 <path fill={base} d="M4 215Q6 142 58 135L76 126H144L162 135Q214 142 216 215Z"/>
 <Pair><path d="M54 161L45 213M13 180L47 190" fill="none" stroke={c} strokeWidth="7"/></Pair>
 {wheel&&<><path fill="#d73543" d="M48 135Q110 192 172 135L158 126H62Z"/><path fill="white" d="M17 176L41 162L64 180L84 169L110 187L136 169L156 180L179 162L203 176L208 190L177 176L157 194L134 183L110 203L86 183L63 194L43 176L12 190Z"/><Star y={179} r={13} c="#bc2428"/></>}
 {n===7&&<><path fill="#374361" d="M33 147L42 106L110 141L178 106L187 147L110 179Z"/><path fill="white" d="M30 154L75 169L48 168L62 181L37 172L45 186Z"/></>}
 {n===8&&<><path d="M24 161L63 185L110 163L157 185L196 161M17 187L62 207L110 188L158 207L203 187" stroke={g?lilac:'white'} strokeWidth="8" fill="none"/><Star c={g?'#7850b5':ice} r={22} y={181}/></>}
 {(n===9||n===21)&&<><path d="M34 145L24 108L110 145L196 108L186 145L110 172Z" fill={c}/><Pair><path d="M87 153V184" stroke="white" strokeWidth="5"/></Pair>{g&&<path d="M59 208L93 175L108 193L131 170L160 208Z" fill={navy}/>}</>}
 {(n===22||n===28)&&<><path d="M110 145V215" stroke={c} strokeWidth="7"/><Pair><path stroke={n===28?navy:g?'#8463b1':'#3e5478'} strokeWidth={n===28?16:6} fill="none" d={n===28?'M46 141L76 215':'M23 162L102 171M16 184L102 193M10 202L102 211'}/><rect x="50" y="163" width="28" height="10" fill={g?ice:fire}/></Pair></>}
 {!g&&(n===21||n===25)&&<text x="110" y="207" fontSize="44" textAnchor="middle" fill="white" fontWeight="900">{n===21?'07':'91'}</text>}
 {(n===14||n===15)&&<><Pair><path fill={g?'#f8f6ff':'#506885'} d="M104 159L48 119L9 128L28 137L3 153L49 149L28 170L68 156L102 197Z"/>{!g&&<path fill={ice} d="M23 133L53 139L40 144Z"/>}<path d="M48 182L109 211" stroke="#f8cb61" strokeWidth="5"/></Pair><path d="M110 149L130 175L110 204L90 175Z" fill={g?'#985cff':ice}/><Star y={176} r={12}/></>}
 {n===15&&<Pair>{g?<g><path fill="#fff" d="M92 154Q62 121 34 134L39 141L13 144L22 149L6 166L27 161L24 171L60 156L72 164Z"/><path d="M38 162L22 208L63 191L47 171Z" fill="#ad8aff" stroke="#ffe8aa"/><Star x={40} y={184} r={8}/></g>:<g><path d="M12 159L21 123L37 135L63 124L57 152L72 171L52 167L34 192L29 175L5 178Z" fill="#34435d"/><path fill="#97accc" d="M12 155L24 135L32 150L55 135L46 160L33 183L23 160Z"/><path d="M14 151L28 156L22 161ZM51 151L36 156L42 161Z" fill={ice}/><path d="M25 168L38 168L32 175Z" fill={navy}/></g>}</Pair>}
 {n===14&&g&&<><path d="M25 167L5 214L61 208L81 175M194 167L215 214L160 208L139 175" fill="#935bf4"/><Star x={40} y={191}/><Star x={176} y={191}/></>}
 {n===30&&<><path d="M11 211L73 145L96 167L153 142L205 208L148 180L90 211L70 183Z" fill={c}/><path d="M13 201L88 161L107 189L182 157" stroke={g?navy:'#21f6ef'} strokeWidth="10" fill="none"/><path d="M44 145L72 209M175 145L164 209" stroke={navy} strokeWidth="13"/><path d="M44 145L72 209M175 145L164 209" stroke="#8495b5" strokeWidth="3"/><path d="M110 154V210" stroke="white"/><Star x={148} y={191} c="#ffcb44"/></>}
 </g>
}
export function Boots({item}){
 return <g stroke={navy} strokeWidth="4"><Pair><path fill="#35405d" d="M40 215H110V283H43Z"/><path fill={item.g?lilac:navy} d="M30 246H100V310H8V286L32 270Z"/><path d="M34 258H95M33 272H92M10 300H97" stroke={item.g?'white':fire} strokeWidth="8"/></Pair></g>
}
export function Aura({item,back}){
 if(!item)return null
 const {g,level:n}=item,c=g?ice:n>15?fire:'#52bfff'
 return <g stroke="none" transform={back?'scale(1 .73)':undefined}>
 {[0,1,2,3,4,5,6,7].map(i=><g key={i} transform={'translate('+(i%2?196:22)+' '+(26+Math.floor(i/2)*49)+')'}>
 <g className="winterSpark" style={{animationDelay:-i*.29+'s'}}>
 {n===12?(g?<path d="M0 -19L11 0L0 20L-10 0Z" fill={lilac} stroke="white"/>:<path d="M-19 -12L-7 -7L0 -16L7 -7L19 -12L12 8L0 18L-12 8Z" fill={ice} stroke="#276ac0"/>):n===11&&g?<Star x={0} y={0} c="white"/>:n===26?<circle r={5+i%4} fill={c}/>:<path d="M-22 12L17 -18L5 0L21 -6L-13 18L-5 5Z" fill={n===27&&i%2?ice:c}/>}
 </g></g>)}
 </g>
}
export function Arm(){return <g fill="#4a95c7" stroke={navy} strokeWidth="3"><path d="M12 212L25 154L48 149L68 170L61 212Z"/><path fill={ice} d="M12 188L37 166L65 187L38 181ZM20 200L41 186L62 199Z"/></g>}
