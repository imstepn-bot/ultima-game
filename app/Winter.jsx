const navy='#15233f',ice='#89eaff',lilac='#c2aaff',fire='#ff7923'
function Pair({children}){return <>{children}<g transform="translate(220 0) scale(-1 1)">{children}</g></>}
function Star({x=110,y=180,r=14,c='white'}){
 return <g transform={'translate('+x+' '+y+') scale('+r/16+')'} stroke={c} strokeWidth="2.6">{[0,60,120,180,240,300].map(a=><path key={a} transform={'rotate('+a+')'} d="M0 0V16M-5 7L0 12L5 7" fill="none"/>)}</g>
}
export function Cap({item,back}){
 const {level:n,g}=item,c=g?lilac:n>=16?fire:ice
 if(n===19||n===24&&!g||n===29&&g||n===25||n===4&&!g||n===18&&!g||n===20&&g)return <Headwear n={n} g={g} back={back}/>
 if(n===5&&!g)return <g><path fill="#683d2c" d="M25 92V42Q38 5 110 6T195 43V103L166 80H54Z"/><Pair><rect x="17" y="46" width="32" height="75" rx="14" fill="#b98352"/><circle cx="33" cy="93" r="13" fill="#422e27"/><path d="M33 87V99" stroke="#fdc35d"/></Pair><path d="M32 63Q18 32 48 34Q50 17 75 24Q92 9 110 22Q129 9 147 25Q166 15 174 34Q199 32 188 63L166 58L154 67L133 60L113 66L93 59L72 66L59 58Z" fill="#f3debd"/></g>
 if(n===30)return <SummitCrown g={g} back={back}/>
 if(n===23)return <WinterHead g={g} back={back}/>
 if(n===4&&g)return <g><path d="M34 89C15 -19 205 -19 186 89" fill="none" stroke={n===4?'white':navy} strokeWidth="11"/><Pair><rect x="17" y="61" width="36" height="55" rx="17" fill={n===4?'#ede7ff':navy}/><Star x={35} y={88} r={13} c={n===4?'#8f62cc':ice}/></Pair>{!g&&!back&&<path d="M186 98Q187 131 131 129h-9" fill="none" strokeWidth="6"/>}</g>
 if(n===6||n===24&&g)return <g><path fill={n===6?(g?'#a16aea':'#667795'):navy} d={g||back?'M41 122Q110 157 179 122L183 155Q110 195 37 155Z':'M46 96L110 113L174 96L162 146L110 166L58 146Z'}/>{g?<><path d="M48 143Q117 178 172 142" stroke={ice} fill="none"/><Star y={151} r={11}/></>:!back&&<path d="M60 116L78 143L82 122L98 142L104 126L117 143L127 123L140 145L159 115L110 129Z" fill="white" strokeWidth="1"/>}</g>
 if(n===7)return <g><circle cx="158" cy="43" r="20" fill="#8061ad"/><Star x={158} y={43} r={23}/><path d="M158 60l-6 15 6 8 6-8Z" fill={ice}/></g>
 if(n===13&&g)return <g><path fill={lilac} d="M46 18L76 35L89 11L110 30L132 11L146 35L175 18L159 58H61Z"/><path fill={ice} d="M110 2L128 32L110 58L92 32Z"/><Star y={33} r={12}/></g>
 if(n===29&&!g||g&&n===18)return <g><path d="M33 78L110 70L187 78V101L173 116H132L110 102L88 116H47L33 101Z" fill={back?navy:g?'#5049cc':'#cb4317'} strokeWidth={n===18?8:4}/>{!back&&<><path d="M39 82L108 76L178 82L163 90L72 98L45 108Z" fill={g?ice:'#ffc842'} stroke="none"/><path d="M60 103L81 81M81 98L96 81" stroke="white" strokeWidth="5"/></>}</g>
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
 if(!wheel&&[7,8,9,21,28].includes(n)||n===22&&g)return <Outerwear n={n} g={g} back={back}/>
 const c=wheel?'#fff2d6':g?lilac:n>15?fire:ice
 const base=wheel?'#bd1738':g?({8:'#fff8eb',9:'#966ae4',14:'#7d69d8',15:'#efefff',21:'#cddafe',22:'#c597eb',28:'#353754',30:'#e8faff'})[n]:({9:'#5183ac',25:fire,28:fire})[n]||navy
 return <g transform={back?'translate(0 -38)':undefined}>
 <path fill={base} d="M4 215Q6 142 58 135L76 126H144L162 135Q214 142 216 215Z"/>
 <Pair><path d="M54 161L45 213M13 180L47 190" fill="none" stroke={c} strokeWidth="7"/></Pair>
 {!wheel&&<Tailoring n={n} g={g} c={c} back={back}/>}
 {wheel&&<Holiday/>}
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

export function Grinch({back}){
 return <g stroke="#274424" strokeWidth="2.6" strokeLinejoin="round">
 <path fill="#79b335" d="M97 39Q117 30 88 4Q109 8 111 23Q113 1 143 4Q120 9 118 26Q127 13 147 17Q119 22 123 40Z"/>
 <path fill="#83bd35" d="M109 24Q56 24 42 70L32 65L36 79L17 84L25 90L11 103L28 102L16 116L38 114Q50 145 87 150L110 161L133 150Q170 145 182 114L204 116L192 102L209 103L195 90L203 84L184 79L188 65L178 70Q164 24 109 24Z"/>
 {!back&&<>
 <path fill="#b9dd40" stroke="none" d="M110 32Q165 37 174 86L190 98L176 99L181 109Q150 143 110 147Q70 143 39 109L44 99L30 98L46 86Q55 37 110 32"/>
 <ellipse cx="110" cy="111" rx="51" ry="25" fill="#dfea58" stroke="none"/>
 <Pair>
 <path d="M50 70Q73 59 104 85Q101 101 70 95Q51 91 50 70" fill="#fffada"/>
 <circle cx="87" cy="83" r="10" fill="#358447"/><circle cx="88" cy="83" r="6" fill="#10251d"/><circle cx="85" cy="80" r="2.6" fill="white" stroke="none"/>
 <path d="M39 54L56 58L45 47Q80 49 109 83Q89 78 71 69L48 71L56 64Z" fill="#295d21"/>
 <path d="M54 56Q69 57 88 70" stroke="#699b31" fill="none"/>
 <path d="M39 92L51 89M48 99L57 95" stroke="#8bb032"/>
 </Pair>
 <path fill="#438434" d="M98 103C97 90 123 90 122 103L110 110Z"/>
 <path d="M78 132Q102 107 144 135" fill="none" stroke="#4d5320" strokeWidth="4"/>
 <path d="M79 139Q103 122 132 137" stroke="#9abc39" fill="none"/>
 </>}
 </g>
}
function WinterHead({g,back}){
 if(g)return <g transform="translate(152 37) rotate(12)" stroke="#443876" strokeWidth="2.5">
 <path fill="#8160c7" d="M-9 4L-30 47L-14 40L-5 50L0 9L17 46L23 34L34 36L9 2Z"/>
 <path fill="#ac90ff" d="M0 -3Q-51 -53 -45 -8T0 8Q46 40 43 -5T0 -3"/>
 <path d="M-39 -19L-5 0L-37 13M37 -19L5 0L37 13" fill="#80efff" stroke="#fff"/>
 <circle r="14" fill="#586bcf"/><Star x={0} y={0} r={13}/>
 </g>
 return <g stroke="#17233b"><Pair><path d="M36 58L31 4L83 28Z" fill="#485773"/><path d="M42 40L40 17L61 29Z" fill={ice}/></Pair>
 <path fill="#304461" d="M20 97L27 47Q44 10 110 10Q176 10 193 47L200 97L180 86L172 108L160 61H60L48 108L40 86Z"/>
 <Pair><path fill="#dcecff" d="M29 53L54 29L45 49L79 33L110 64L58 65L43 82L42 61Z"/>{!back&&<path d="M67 30L101 49L77 46Z" fill={ice}/>}</Pair>
 <path fill="#162137" d="M97 55H123L110 68Z"/></g>
}
function Holiday(){
 return <g strokeWidth="2">
 <path d="M46 135Q110 198 174 135L152 125H68Z" fill="#135445"/>
 <path d="M47 140Q110 204 173 140" stroke="#fff2d6" fill="none" strokeWidth="6"/>
 <Pair><path d="M20 165L74 184L63 211L9 192Z" fill="#135445"/><path d="M23 171L32 183L47 178L54 192L68 188" fill="none" stroke="#fff7d9" strokeWidth="4"/><Star x={43} y={153} r={9}/><Star x={81} y={192} r={8}/></Pair>
 <path fill="#116452" stroke="#fffae4" d="M110 167L95 185H102L89 198H99L86 209H134L121 198H131L118 185H125Z"/>
 <Star y={168} r={10} c="#ffdd70"/><path stroke="#ffdd70" d="M100 191L116 186M122 196L99 202"/>
 {[100,110,120].map(x=><circle key={x} cx={x} cy={x===110?185:204} r="3" fill="white" stroke="none"/>)}
 </g>
}
function Tailoring({n,g,c,back}){
 const dark=g?'#342751':'#0a1429'
 return <g strokeWidth="2">
 <Pair>
 <path d="M4 214Q6 171 33 151L51 152L28 171L43 168L20 202L53 191L48 215Z" fill={dark} opacity=".42" stroke="none"/>
 <path d="M19 170L44 149L69 147" stroke="#ffffff99" strokeWidth="4" fill="none"/>
 <path d="M54 167L45 213" stroke="#ffffff88" strokeDasharray="2 4" fill="none"/>
 </Pair>
 {n===8&&<><path d="M46 145L54 125H166L174 145Q110 183 46 145" fill={g?'#d3b8f5':'#3e5b7c'}/>{Array.from({length:13},(_,i)=><path key={i} d={'M'+(53+i*9.5)+' 134l'+(i-6)+' '+(17-Math.abs(6-i))} stroke="#ffffff99"/>)}<Pair><Star x={39} y={182} r={9} c={g?'#6a51a0':ice}/></Pair></>}
 {n===22&&<Pair>{[0,1,2].map(i=><path key={i} d={'M16 '+(157+21*i)+'q24 -12 82 2'} stroke={g?'#ffeaff':'#7698b6'} strokeWidth="5" fill="none"/>)}</Pair>}
 {(n===28||n===22)&&<Pair><path d="M37 141L28 112L63 117L110 153L94 173Z" fill={g?'#9c7dc9':'#1f3345'}/><path d="M32 126L90 165" stroke={g?ice:fire} strokeWidth="4"/></Pair>}
 {n===21&&!g&&<Pair><path d="M8 215Q0 161 45 144L55 161L38 215Z" fill="#ecf1f8"/><path d="M10 178L44 189M9 188L42 199" stroke={fire} strokeWidth="6"/></Pair>}
 {n===25&&<><path d="M33 140L110 180L187 140L140 128H80Z" fill={navy}/><Pair><path d="M14 174L55 192M8 194L51 210" stroke="white" strokeWidth="8"/></Pair></>}
 {n===30&&<Pair><path d="M41 147L17 106L49 115L94 148L84 169Z" fill={g?'#9483d2':fire}/><path d="M32 123L79 160" stroke="white" strokeWidth="4"/></Pair>}
 {n===7&&<path fill="#99afcf" d="M22 172L81 208L95 200L40 169Z"/>}
 </g>
}

function Headwear({n,g,back}){
 if(n===19)return <g>
 <path d="M29 87C10 -18 210 -18 191 87" stroke={g?'#e08acb':navy} strokeWidth="14" fill="none"/>
 <path d="M25 67C25 -11 195 -11 195 67" stroke={g?'white':fire} strokeWidth="3" fill="none"/>
 <Pair>{g?<><path d="M39 42L39 9L75 24Z" fill="#ffbada"/><circle cx="33" cy="83" r="24" fill="#f3edff"/><circle cx="33" cy="83" r="17" fill="#805ec2"/><path d="M41 72Q23 88 45 90Q22 103 20 82Q21 69 41 72" fill={ice} stroke="none"/></>:<><rect x="14" y="52" width="36" height="62" rx="12" fill="#384454"/><rect x="11" y="61" width="28" height="44" rx="8" fill="#101825"/><path d="M18 82V92M24 70V95M30 77V89" stroke={fire}/></>}</Pair></g>
 if(n===24||n===29)return back?null:<g>
 <path d="M36 88H184" stroke={g?'#d07887':'#242634'} strokeWidth="6"/>
 <Pair>{g?<path d="M107 89Q83 77 45 75Q52 119 83 116Q106 115 107 89" fill="#953368" stroke="#ffcba3" strokeWidth="5"/>:<><circle cx="80" cy="93" r="25" fill="#254467" strokeWidth="6"/><circle cx="80" cy="93" r="20" fill="#0b223d" stroke={ice}/></>}
 <path d="M65 98L80 83M76 102L86 92" stroke={g?'#ffbadf':ice} strokeWidth="4"/></Pair></g>
 if(n===25)return <g><path fill="#81294e" d="M38 60C-3 16 104 14 150 8Q213 4 200 44L169 66Z"/><path fill="#c95481" d="M33 45Q64 15 163 17Q183 16 192 30Q95 28 33 54Z" stroke="none"/><path d="M36 51Q109 36 183 49L175 66Q110 54 41 68Z" fill="#571743"/><Star x={155} y={45} c="#ffdf91"/></g>
 if(n===20)return <g><path d="M24 99Q8 5 111 5T196 99L170 87L162 60H58L50 87Z" fill="#effaff"/><Pair><path d="M38 57L68 19L50 58Z" fill={lilac}/><circle cx="35" cy="87" r="16" fill="#755fae"/><path d="M77 23L89 40" stroke={navy} strokeWidth="7"/></Pair><Star y={38} c="#8462bd"/></g>
 if(n===18)return <g><path d="M32 58Q40 7 110 7Q178 7 187 59Z" fill="#254355"/><path d="M33 53H186L217 69L181 75L102 61H33Z" fill={fire}/><path d="M73 46L99 19L118 38L134 26L149 46Z" fill="white"/></g>
 return <g><path fill="#26313d" d="M36 60Q26 9 110 7Q186 6 185 60Z"/><rect x="27" y="43" width="166" height="29" rx="9" fill="#141e2e"/>{Array.from({length:16},(_,i)=><path key={i} d={'M'+(35+i*10)+' 49v16'} stroke="#414958"/>)}<rect x="126" y="40" width="28" height="34" rx="3" fill="#de773d"/><path d="M131 63L140 50L149 63Z" fill={navy}/></g>
}
function Outerwear({n,g,back}){
 const leather=n===7||n===22,snow=n===8,coat=n===9,tech=n===28
 const base=leather?(g?'#702138':'#171e2b'):snow?'#f6fcff':coat?(g?'#ac80cc':'#1c4751'):tech?(g?'#dff9ff':'#ff793d'):g?'#3941a5':'#057d84'
 const trim=g?'#ffaacc':'#ffb337',metal=g?'#ffe5ac':'#c6daed'
 return <g transform={back?'translate(0 -38)':undefined} strokeWidth="2.5">
 <path d="M4 216Q2 147 47 139L74 125H146L173 139Q218 147 216 216Z" fill={base}/>
 <Pair><path d="M45 145Q64 164 49 216H6Q7 152 45 145" fill={base}/><path d="M16 174L39 153L50 157L31 164L19 190Z" fill="#ffffff49" stroke="none"/><path d="M14 207L53 177L46 211Z" fill="#12224526" stroke="none"/></Pair>
 {leather&&<>
 <Pair><path d="M11 174L24 144L55 135L66 154L43 165Z" fill={g?'#9c4155':'#30374a'}/><path d="M25 150L52 145M21 157L55 151M20 164L42 158" stroke={metal} strokeWidth="1.6"/></Pair>
 <path d="M63 126L141 129L102 213Z" fill="#0d131e"/>
 <path d="M37 118L76 125L113 182L54 159L71 146L42 148ZM181 119L144 124L89 211L163 164L146 148L174 151Z" fill={g?'#b54665':'#3c4555'} stroke={metal}/>
 <path d="M91 214L148 135M136 196L162 185" stroke={metal} strokeDasharray="2 3" strokeWidth="4"/>
 <Pair><circle cx="70" cy="158" r="4" fill={metal}/><path d="M8 189L46 201" stroke={metal}/></Pair>
 {g&&<path d="M135 170l15 5-10 15-12-9Z" fill="#ffbaca"/>}</>}
 {snow&&<>
 <path d="M62 144L32 205L55 214L89 152Z" fill={g?'#c73d85':'#b42a32'}/>
 <path d="M44 120Q110 146 176 120L184 151Q110 186 36 151Z" fill={g?'#df5894':'#c12432'}/>
 <path d="M43 143Q110 169 177 143" stroke="white" fill="none" strokeWidth="5"/>
 <Pair><circle cx="89" cy="179" r="5" fill={navy}/><circle cx="73" cy="189" r="5" fill="#ff9da8" stroke="none"/><Star x={30} y={182} c="#80bfe4" r={12}/></Pair>
 <path d="M106 181L137 190L105 193Z" fill="#ff8419"/>
 <path d="M86 196Q110 218 134 196" stroke={navy} strokeWidth="5" strokeDasharray="1 9" fill="none"/>
 {g&&<path fill="#ffdf8a" d="M144 168L130 158V179L145 174L158 182V158Z"/>}</>}
 {coat&&<>
 <Pair><path fill={g?'#f8ebff':'#b9a489'} d={g?'M42 110Q7 125 29 146Q12 173 51 174Q78 197 110 157L64 122Z':'M33 104L79 131L110 161L64 189L72 160L33 154Z'}/>
 <path d="M47 132L61 148L49 145L60 161" fill="none" stroke="#ffffffa0"/>
 {[179,201].map(y=><circle key={y} cx="93" cy={y} r="6" fill={metal}/>)}</Pair>
 <path d="M110 165V216" stroke="#352544"/>{g&&<Star y={163} c="#ffe78d"/>}
 </>}
 {g&&n===21?<><path fill="#94f0f3" d="M28 148Q4 105 53 111L110 161L167 111Q216 105 192 148L147 181H73Z"/><path d="M9 199L89 161L121 176L209 149L211 181L134 209L95 193L12 215Z" fill="#e984c2"/><path d="M70 147L85 194M150 147L135 194" stroke="white" strokeWidth="5"/><Star x={155} y={179} r={13}/></>:!coat&&!snow&&!leather&&<>
 <Pair><path d="M41 145L20 100L63 121L110 157L90 174Z" fill={tech?navy:g?'#89ebed':'#ffb943'}/>
 <path d="M13 163L55 150L35 172L88 163L21 203Z" fill={tech?g?'#8570e6':'#142232':'white'}/>
 <path d="M23 208L55 194" stroke={trim} strokeWidth="7"/></Pair>
 {tech?<><rect x="61" y="164" width="98" height="45" rx="9" fill={navy}/><path d="M66 176H154" stroke={trim} strokeWidth="5"/><path d="M86 202L110 180L120 194L126 187L141 202Z" fill="white"/></>:<><path d="M53 210L110 164L167 210Z" fill={navy}/><path d="M89 184L110 164L134 186L111 180L105 189Z" fill="white"/><Pair><path d="M83 146L79 190" stroke={trim} strokeWidth="5"/></Pair></>}
 </>}
 </g>
}

function SummitCrown({g,back}){
 const rim=g?'#d9fbff':'#ffd466'
 return <g stroke={g?'#463279':'#402030'} strokeWidth="2.5">
 <path fill={g?'#ac80ec':'#123f4a'} d={g?'M37 33Q70 58 65 15Q98 55 110 4Q122 55 155 15Q150 58 183 33L166 65Q110 46 54 65Z':'M33 17L66 39L75 10L93 32L110 4L127 32L145 10L154 39L187 17L173 65H47Z'}/>
 <Pair><path d={g?'M50 54L39 26L74 50L66 13L96 44':'M45 56L34 16L69 43L76 11L98 43'} stroke={rim} strokeWidth="5" fill="none"/>
 <circle cx="65" cy="29" r="5" fill="#ed345b"/>
 <path fill="#23a37d" d="M66 31L45 28L50 21L42 11L57 16Z"/></Pair>
 <path d="M40 49Q110 32 180 49L175 69Q110 54 45 69Z" fill={g?'#693987':'#ad1a38'} stroke={rim} strokeWidth="4"/>
 <Pair><path d="M52 56L76 51L63 60L89 53" stroke="white" fill="none"/></Pair>
 <path d="M110 8L134 46L110 71L86 46Z" fill={g?'#5598ed':'#113949'} stroke={rim}/>
 {!back&&(g?<Star y={43} r={18}/>:<path d="M93 50L107 27L113 38L118 33L128 50Z" fill="white" stroke="none"/>)}
 <Pair><circle cx="36" cy="17" r="5" fill={rim}/><Star x={80} y={17} r={6}/></Pair>
 </g>
}
