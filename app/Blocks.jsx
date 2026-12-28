const ink='#170f28'
function Twins({children}){return <>{children}<g transform="translate(220 0) scale(-1 1)">{children}</g></>}
function Tile({x,y,w=10,h=w,c}){
 return <rect x={x} y={y} width={w} height={h} fill={c} stroke="none"/>
}
export function BlockFace({item,skin,eyes,mood}){
 const {g,biome:b,accent:a,detail:d}=item
 return <g strokeLinejoin="miter">
 <path d="M47 36H173V132H160V146H144V154H76V146H60V132H47Z" fill={skin}/>
 <path d="M49 73V130H62V144H78V152H142V144H158V130H171V116H159V127H145V136H74V123H61V73Z" fill="#26092725" stroke="none"/>
 <Twins>
 <path d={g?'M59 85H94V92H101V104H66V93H59Z':'M64 87H99V105H64Z'} fill="#fff" strokeWidth="2"/>
 <Tile x={g?79:81} y={87} w={15} h={18} c={eyes}/><Tile x={86} y={90} w={7} h={13} c={ink}/><Tile x={82} y={87} w={6} c="#fff"/>
 <path d={g?'M64 78H85V81H94':'M62 75H82V79H96'} fill="none" strokeWidth="5"/>
 {b===0?<><Tile x={63} y={112} w={6} c="#ac5748"/><Tile x={76} y={116} w={5} c="#ac5748"/><Tile x={87} y={111} w={5} c="#ac5748"/></>:b===1?<path d="M50 95H58V109H72V119H84V128H67V118H56V110H50Z" fill={a} stroke="none"/>:<><Tile x={52} y={78} w={7} h={42} c={a}/><Tile x={59} y={112} w={18} h={8} c={d}/><Tile x={78} y={113} w={7} c={a}/></>}
 </Twins>
 {!g&&b===1&&<path d="M62 126H78V135H92V143H128V135H142V126H158V140H144V154H76V140H62Z" fill="#452335" stroke="none"/>}
 {g&&<Twins><Tile x={57} y={123} w={14} h={5} c="#ec718588"/></Twins>}
 <Tile x={104} y={108} w={12} h={7} c="#79342166"/>
 <path d={mood==='shock'?'M103 122H117V137H103Z':g||mood==='happy'?'M94 122H101V127H119V122H126V132H94Z':'M97 124H123V130H97Z'} fill={g?'#942947':'#522339'} stroke="none"/>
 </g>
}
export function BlockHair({item,paint,back=false}){
 const {g,biome:b,accent:a}=item
 const cuts=[
 ['M36 83V30H50V18H78V7H127V16H167V30H184V83H167V59H135V48H111V66H87V55H55V83Z','M35 88V35H49V16H77V7H143V16H171V35H185V88H165V52H148V41H120V54H100V41H72V52H55V88Z'],
 ['M39 79V37H64V22H86V5H138V18H159V39H181V79H164V54H126V67H101V50H53V79Z','M36 87V45H49V24H74V15H146V24H171V45H184V87H167V55H136V44H112V63H84V51H53V87Z'],
 ['M37 84V27H55V15H112V5H173V16H191V41H179V82H163V49H109V60H67V72H52V84Z','M37 84V28H58V15H81V5H139V15H162V28H183V84H164V47H145V56H126V66H94V56H75V47H56V84Z']
 ]
 return <g strokeLinejoin="miter" fill={paint}>
 {g&&<Twins>{b===1?<path d="M26 15H67V53H19V25H26Z"/>:<><path d={b===0?'M32 46H55V93H42V118H51V141H41V165H19V139H26V119H18V91H32Z':'M35 40H55V87H42V140H57V167H40V184H18V113H28V65H35Z'}/><Tile x={21} y={132} w={23} h={9} c={a}/></>}</Twins>}
 {back&&<path d={g&&b!==1?'M37 40H183V139H161V154H139V163H81V154H59V139H37Z':'M39 39H181V101H161V117H139V128H81V117H59V101H39Z'}/>}
 <path d={cuts[b][g]} stroke={ink}/>
 <path d={b===0?'M54 31H82V21H107M131 34H160':b===1?'M94 17V34H108V46M127 26V38':'M61 36H93V26H131V17H155'} stroke={a} fill="none" strokeWidth="8" strokeLinecap="butt"/>
 {back&&<Twins><Tile x={50} y={78} w={17} h={19} c="#ffffff20"/><Tile x={67} y={97} w={13} c="#0003"/></Twins>}
 </g>
}
export function BlockSuit({item,back=false}){
 const {g,biome:b,color:v,accent:a,detail:d}=item
 return <g transform={back?'translate(0 -38)':undefined} strokeLinejoin="miter" fill={v}>
 <path d="M10 217V167H23V152H53V139H167V152H197V167H210V217Z"/>
 <Twins>
 <path d={g?['M14 198V169H24V144H36V125H47V141H59V159H71V174H52V187H33V198Z','M12 191V143H25V158H37V123H48V143H57V156H70V182H42V191Z','M9 199V172H22V159H31V140H44V118H54V151H65V174H47V186H29V199Z'][b]:b===0?'M8 192V150H22V138H53V148H76V164H62V179H37V192Z':b===1?'M6 201V164H18V143H56V153H68V185H49V201Z':'M6 199V158H17V128H32V144H56V154H72V167H55V183H36V199Z'} fill={a}/>
 <path d="M11 174H35V163H57V175H45V186H26V198H11Z" fill="#10092450" stroke="none"/>
 <Tile x={g?37:23} y={151} w={10} c="#fff9"/>{g?<path d="M17 215H39V204H60V193H79V204H63V216H17Z" fill={d} stroke="none"/>:<Tile x={54} y={189} w={13} h={29} c={d}/>}
 <path d={g?'M75 143V165H89V180H110':'M84 139V164H66V175H84V205H110'} fill="none" stroke={a} strokeWidth="8" strokeLinecap="butt"/>
 </Twins>
 <g transform={back?'translate(0 -15)':undefined}>
 <path d={b===0?'M102 164H118V173H132V189H117V199H103V189H88V173H102Z':b===1?'M102 157H117V178H128V166H138V196H126V208H94V196H84V172H94V185H102Z':'M103 157H117V168H128V180H138V190H128V200H117V211H103V200H92V190H82V180H92V168H103Z'} fill={b===1?a:d}/>
 <Tile x={103} y={177} w={14} c={b===1?d:a}/><Tile x={104} y={176} w={6} c="white"/></g>
 </g>
}
export function BlockHat({item,back=false}){
 const {g,biome:b,color:v,accent:a,detail:d}=item
 return <g strokeLinejoin="miter" fill={v}>
 {b===0?<Twins>{g?<><path d="M44 59V42H18V14H39V27H51V9H72V36H59V59Z" fill={a}/><Tile x={39} y={44} w={16} c={d}/></>:<path d="M40 66V43H14V13H25V30H42V5H54V43H68V57H54V66Z" fill={d}/>}</Twins>:b===1&&!g?<><path d="M24 64V47H39V27H59V14H161V27H181V47H196V64Z"/><Tile x={26} y={48} w={168} h={11} c={a}/>{!back&&<><rect x="89" y="23" width="42" height="33" fill={ink}/><Tile x={96} y={28} w={28} h={20} c={d}/><Tile x={102} y={30} w={16} h={16} c="white"/></>}</>:b===2&&!g?<><Twins><rect x="26" y="62" width="25" height="51" fill={a}/></Twins><path d={back?'M41 79H179V98H41Z':'M43 73H177V103H157V111H124V103H96V111H63V103H43Z'} fill={back?v:'#0c234ccc'} stroke={a}/>{!back&&<Twins><Tile x={55} y={83} w={39} h={7} c={a}/><Tile x={67} y={91} w={14} h={6} c="white"/></Twins>}</>:<><Twins><path d={b===1?'M40 55V24H53V39H71V14H84V43H110V59H62V69H48V55Z':'M34 59V16H47V33H62V45H77V21H91V44H110V60Z'} fill={a}/></Twins><path d="M98 8H122V25H132V52H120V66H100V52H88V25H98Z" fill={d}/><Tile x={102} y={28} w={16} c="white"/></>}
 </g>
}
