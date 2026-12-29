import {useId} from 'react'
import {winterFabric} from './winterFabric'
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
 if(item.wheel)return <g transform={back?'translate(0 -38)':undefined}>
 <path fill="#bd1738" d="M4 215Q6 142 58 135L76 126H144L162 135Q214 142 216 215Z"/>
 <Pair><path d="M54 161L45 213M13 180L47 190" fill="none" stroke="#fff2d6" strokeWidth="7"/></Pair><Holiday/></g>
 return <PassCoat item={item} back={back}/>
}

function PassCoat({item,back}){
 const id='parka'+useId().replace(/:/g,'')
 const {g,level:n}=item
 const [base,panel,edge,cuff]=winterFabric(item)
 const leather=n===7||g===1&&n===22,puff=n===28||n===22&&!g
 const shape=puff?'M34 215C9 216 2 202 12 186Q4 169 26 152Q36 139 71 136L84 121H136L149 136Q184 139 194 152Q216 169 208 186C218 202 211 216 186 215Q110 224 34 215Z':
 g?'M33 214C7 213 12 180 29 159Q39 145 72 140L86 123H134L148 140Q181 145 191 159C208 180 213 213 187 214Q110 224 33 214Z':
 'M35 215C-4 216 9 170 29 153Q43 141 72 138L86 123H134L148 138Q177 141 191 153C211 170 224 216 185 215Q110 223 35 215Z'
 const summit=<path d="M69 202L98 171L110 186L123 165L153 202Z" fill={edge} stroke="none"/>
 const zip=<><path d="M110 149V218" stroke={navy} strokeWidth="6"/><path d="M110 151V217" stroke={edge} strokeWidth="2"/><rect x="106" y="168" width="8" height="14" rx="3" fill={edge}/></>
 return <g transform={back?'translate(0 -41) scale(1 .96)':undefined} stroke="#1b1532" strokeWidth="2.7" strokeLinejoin="round" strokeLinecap="round">
 <defs><clipPath id={id}><path d={shape}/></clipPath><linearGradient id={id+'tone'} x2="0" y2="1"><stop stopColor="white" stopOpacity=".22"/><stop offset=".48" stopColor="white" stopOpacity="0"/><stop offset="1" stopColor="#0d0736" stopOpacity=".23"/></linearGradient></defs>
 <path d={shape} fill={base}/>
 <g clipPath={'url(#'+id+')'}>
 {leather&&<><Pair><path d="M7 175Q20 137 63 139Q68 161 33 170Z" fill={panel}/><path d="M23 162Q32 153 53 150M29 166L54 157M16 194Q31 201 46 195" stroke={edge} strokeWidth="2" fill="none"/></Pair>
 {back?<path d="M34 148Q110 213 186 148Q110 190 34 148" fill={panel}/>:<>
 <path fill="#100f20" d="M58 132Q93 145 154 133L100 206Z"/>
 <path d="M57 137Q73 133 105 177Q81 175 57 159L72 151ZM166 135Q145 140 93 210Q137 188 164 161L147 153Z" fill={panel} stroke={edge}/>
 <path d="M88 219L146 146M134 200L162 187" stroke={edge} strokeWidth="3.5"/>
 <Pair><circle cx="76" cy="159" r="3.6" fill={edge}/></Pair></>}</>}
 {n===8&&<><Pair><Star x={32} y={184} c={g?'#d475ac':'#57abdb'} r={13}/></Pair>
 {back?<Star c={panel} y={193} r={17}/>:<>
 <Pair><circle cx="91" cy="180" r="5" fill={navy}/><ellipse cx="76" cy="191" rx="7" ry="4" fill="#ff9da8" stroke="none"/></Pair>
 <path d="M105 183Q99 189 105 194Q121 194 134 189Z" fill="#ff8d24"/>
 <path d="M91 199Q110 215 129 199" fill="none" strokeWidth="4"/></>}</>}
 {n===9&&<><Pair><path d="M15 185Q34 198 52 185" stroke={cuff} strokeWidth="9" fill="none"/>
 {!back&&[183,202].map(y=><circle key={y} cx="93" cy={y} r="5" fill={edge}/>)}</Pair>
 <path d="M110 159V219" stroke={g?'#603477':'#113040'}/></>}
 {(n===14||n===15)&&<><Pair>
 <path fill={panel} d={g?'M6 151Q61 118 105 199Q45 143 37 215H0Z':'M0 183Q17 132 74 138L51 176Q28 159 0 202'}/>
 <Star x={g?26:44} y={g?186:155} r={10} c={edge}/>
 <path d={g?'M44 195Q87 211 110 169':'M34 171Q61 182 88 164L110 184'} fill="none" stroke={edge} strokeWidth="4"/>
 </Pair>{n===14?<path d="M24 205C86 156 119 242 198 175" fill="none" stroke={edge} strokeWidth="7"/>:<Star y={184} c={g?'#744bb9':'#eaffff'} r={20}/>}</>}
 {n===21&&<><path d={g?'M0 191Q60 129 114 165T220 128V175Q161 209 110 182T0 222Z':'M0 146L92 183L186 134L220 159L92 209L0 173Z'} fill={panel}/>
 <path d={g?'M0 218Q51 167 105 193T220 172':'M0 184L92 219L210 166'} stroke={edge} strokeWidth="9" fill="none"/>
 {!back&&<Pair><path d="M76 146Q79 169 84 184" stroke="white" strokeWidth="4"/></Pair>}</>}
 {puff&&<><Pair>{[166,187,208].map(y=><path key={y} d={'M7 '+y+'q31 -13 100 1'} fill="none" stroke={panel} strokeWidth="5"/>)}</Pair>
 {n===28&&<><path d="M0 183Q110 109 220 183V140H0Z" fill={panel}/>
 <rect x="63" y="164" width="94" height="47" rx="19" fill={panel}/>{summit}</>}
 {!back&&n===22&&zip}</>}
 {n===25&&<><Pair><path d="M0 165L55 187M0 182L54 204" stroke={edge} strokeWidth="7"/></Pair>
 <text x="110" y="207" fontSize="45" textAnchor="middle" fill={edge} fontWeight="900" fontStyle="italic">91</text></>}
 {n===30&&<><Pair><path d="M0 133Q67 144 110 190L110 219Q52 163 0 187Z" fill={panel}/>
 <path d="M0 180Q59 171 110 213" fill="none" stroke={edge} strokeWidth="6"/>
 <path d="M11 193L46 201" stroke={cuff} strokeWidth="10"/></Pair>
 <circle cx="110" cy="184" r="23" fill={navy} stroke={edge}/>
 {g?<Star y={184} c={edge} r={17}/>:<path d="M94 176L104 184L110 171L116 184L126 176L121 195H99Z" fill={edge}/>}</>}
 <path d={shape} stroke="none" fill={'url(#'+id+'tone)'}/>
 <Pair><path d="M12 193Q26 219 59 207Q44 193 48 170Q51 201 84 219H0Z" fill="#10082d33" stroke="none"/>
 <path d="M19 180Q27 151 58 148Q29 162 19 180" fill="#ffffff85" stroke="none"/></Pair>
 </g><path d={shape} fill="none"/>
 {n===8?<><path d="M51 128Q110 149 169 128Q192 147 169 160Q110 178 51 160Q28 147 51 128" fill={panel}/><path d="M45 146Q110 170 175 146" stroke={edge} strokeWidth="5" fill="none"/>{g&&<path d="M151 149C127 123 126 176 151 154C180 174 176 124 151 149" fill={edge}/>}</>:
 n===9||g&&n===15?<><Pair><path d="M70 128C41 113 20 130 34 146Q24 164 49 164Q65 185 110 160L98 142Z" fill={panel}/><path d="M39 143Q52 165 88 159" stroke="#fff9" strokeWidth="4" fill="none"/></Pair><circle cx="110" cy="163" r="7" fill={edge}/></>:
 !leather&&<Pair><path d="M110 160Q49 91 30 134Q29 153 86 166L110 160Z" fill={n===25?panel:cuff}/><path d="M40 135Q53 150 86 155" fill="none" stroke={edge} strokeWidth="4"/></Pair>}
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
