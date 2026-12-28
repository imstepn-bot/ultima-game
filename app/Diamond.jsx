import Accessories from './Accessories'
const ink='#07232e',cyan='#27ebdf',dark='#0b929d',light='#adfffa'
export function Helmet({back}){
 return <g stroke="none">
 <path fill={ink} d="M50 4H170V14H182V26H192V111H159V76H146V65H74V76H61V111H28V26H38V14H50Z"/>
 <path fill={dark} d="M55 11H165V21H175V32H185V104H166V69H153V58H67V69H54V104H35V32H45V21H55Z"/>
 <path fill={cyan} d="M55 11H165V21H175V86H166V57H153V47H67V58H45V21H55Z"/>
 <path fill={light} d="M55 11H154V20H75V30H55V48H45V21H55ZM87 29H99V40H87Z"/>
 <path fill="white" d="M55 20H75V30H65V40H55Z"/>
 {back&&<><path fill={ink} d="M32 46H188V107H32Z"/><path fill={dark} d="M35 44H185V100H35Z"/><path fill={cyan} d="M45 42H175V79H155V89H45Z"/></>}
 </g>
}
export function Plate({back}){
 return <g transform={back?'translate(0 -35)':undefined} stroke="none">
 <path fill={ink} d="M32 132H80V145H94V155H126V145H140V132H188V144H205V158H215V190H181V219H39V190H5V158H15V144H32Z"/>
 <path fill={dark} d="M39 139H73V152H87V162H133V152H147V139H181V151H198V165H208V183H174V212H46V183H12V165H22V151H39Z"/>
 <path fill={cyan} d="M39 139H73V152H87V162H133V152H147V139H181V151H198V175H174V164H163V202H57V164H46V175H12V165H22V151H39Z"/>
 <path fill={light} d="M39 139H68V149H46V159H31V174H20V155H39ZM57 164H70V189H57ZM74 190H85V201H74ZM147 139H181V151H147Z"/>
 <path fill="white" d="M39 139H52V151H39ZM58 164H70V176H58Z"/>
 </g>
}
export function Glasses(){
 return <g stroke="none"><path fill="#101426" d="M44 83H176V94H166V108H156V114H121V107H115V95H105V107H99V114H64V108H54V94H44Z"/>
 {[61,122].map(x=><g key={x} transform={'translate('+x+' 89)'}><path fill="#214677" d="M0 0H37V13H30V19H7V13H0Z"/><path fill={cyan} d="M3 0H14V6H9V12H3ZM18 0H24V6H18Z"/></g>)}</g>
}
export function Tool({item,back}){
 if(!item)return null
 const gold=item.kind.startsWith('gold'),pick=item.kind.endsWith('pick'),color=gold?'#ffcd32':cyan,edge=gold?'#a95b18':dark
 return <g transform={back?'translate(43 90) rotate(-23) scale(.8)':'translate(186 144) rotate(15)'} stroke={ink} strokeWidth="5" strokeLinejoin="miter">
 <rect x="-7" y="-32" width="14" height="90" fill="#aa6231"/><path stroke="#fac378" d="M-2 -31V50"/>
 {pick?<><path fill={edge} d="M-36 -16V-33H-29V-44H-18V-51H18V-44H29V-33H36V-16H26V-26H15V-32H-15V-26H-26V-16Z"/><path stroke="none" fill={color} d="M-26 -34V-42H-15V-48H15V-42H26V-34H16V-38H-16V-34Z"/></>:<>
 <path fill={edge} d="M-11 19V-51H-6V-62H6V-51H11V19Z"/>
 <path fill={color} stroke="none" d="M-8 12V-48H-3V-59H3V12Z"/>
 <path stroke="white" strokeWidth="3" d="M-6 -44V-12"/>
 <path fill={color} d="M-24 10H-14V16H14V10H24V26H-24Z"/></>}
 </g>
}
export function Ornament({item,back}){
 if(!item)return null
 if(item.kind==='helmet')return <g transform="translate(18 3) scale(.8 .65)"><Helmet back={back}/></g>
 if(item.kind==='glasses')return back?null:<g transform="translate(6 -7) scale(.89 .82)"><Glasses/></g>
 return <g transform="translate(20 0) scale(.78)" stroke="#21152f" strokeWidth="3"><Accessories item={item} back={back}/></g>
}
