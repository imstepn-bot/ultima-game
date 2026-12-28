import {Extras} from './Wardrobe'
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
export function Ornament({item,back}){
 if(!item)return null
 if(item.classic){
  const {a,g}=item
  const lens=a<=2||(!g&&a===7)||(!g&&a===8)||a===11
  if(back&&lens)return null
  return <g transform={lens?'translate(6 -7) scale(.89 .82)':'translate(20 3) scale(.78)'} stroke="#21152f" strokeWidth="3" strokeLinejoin="round"><Extras a={a} g={g}/></g>
 }
 if(item.kind==='helmet')return <g transform="translate(18 3) scale(.8 .65)"><Helmet back={back}/></g>
 if(item.kind==='glasses')return back?null:<g transform="translate(6 -7) scale(.89 .82)"><Glasses/></g>
 return <g transform="translate(20 0) scale(.78)" stroke="#21152f" strokeWidth="3"><Accessories item={item} back={back}/></g>
}
