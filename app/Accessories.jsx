import {Cap,Grinch} from './Winter.jsx'
import {Regalia} from './Atelier'
export default function Accessories({item,back=false}){
 if(!item)return null
 const {g,variant:v}=item
 if(item.wheel)return <Grinch back={back}/>
 if(item.winter)return <Cap item={item} back={back}/>
 if(item.level)return <Regalia item={item} back={back}/>
 return <g strokeLinecap="round" strokeLinejoin="round"><Soft item={item} back={back}/></g>
}
function Soft({item,back}){
 const {g,variant:v}=item
 const c=item.color
 const mirror=fn=>[0,1].map(i=><g key={i} transform={i?'translate(220 0) scale(-1 1)':''}>{fn(i)}</g>)
 if(v===11)return back?null:g?<g fill={c}>{mirror(()=><path d="M110 90L47 68Q47 125 82 110Q94 128 110 90Z" fillOpacity=".56" stroke="#ffe0a2"/>)}</g>:<g><rect x="39" y="75" width="142" height="38" rx="13" fill={c} stroke="#132142" strokeWidth="7"/><path d="M56 96L69 84M74 96L87 84" stroke="white" strokeWidth="5"/></g>
 if(v===12)return <g fill={c}><path d={g?'M47 54Q46 6 110 6T173 54Z':'M49 55Q48 29 65 8Q110 33 155 8Q172 27 171 55Z'}/><path d="M54 43H166" stroke={g?'#eb518c':'#5a3327'} strokeWidth="11"/><path d={g?'M7 64Q110 22 213 64Q110 47 7 64Z':'M10 32Q110 68 210 32Q183 80 110 58Q31 78 10 32Z'}/></g>
 if(v===13)return <g fill={c}>{mirror(()=><path d={g?'M47 51L22 7L61 29L70 4L105 43Z':'M59 61Q12 53 18 8L42 34L43 14L72 42Z'}/>)}<path d="M49 51L110 15L171 51L110 63Z"/><circle cx="110" cy="40" r="13" fill={g?'#fff5b4':'#4fffee'}/></g>
 if(v===8)return back?null:g?<g fill={c} stroke="#ffdc72">{mirror(()=><path fillRule="evenodd" d="M110 90Q86 73 42 73Q62 135 110 103ZM64 91Q79 84 96 94Q83 106 64 91Z"/>)}</g>:<g fill={c}><path d="M50 98L164 49" strokeWidth="6"/><path d="M56 84H102Q106 119 78 117Q59 117 56 84Z"/><path d="M74 94L87 105M87 94L74 105" stroke="white"/></g>
 if(v===9)return <g fill={c}><path d={g?'M55 54Q57 3 158 2Q127 16 142 26Q162 34 165 54Z':'M55 54Q67 17 110 2Q153 17 165 54Z'}/><path d="M58 44H162" stroke="gold" strokeWidth="9"/><ellipse cx="110" cy="55" rx="99" ry="12"/><path d="M106 14L110 22L119 25L111 29L106 36L102 29L95 25L103 22Z" fill="#ffdd86"/></g>
 if(v===10)return <g><ellipse cx="110" cy="16" rx="69" ry="10" stroke={c} strokeWidth="8" fill="none"/>{mirror(()=><path d="M44 4L49 15L60 20L49 24L44 36L39 24L28 20L39 15Z" fill="white" stroke={c}/>)}</g>
 if(v===2)return <g fill={c}>{g?<><path d="M37 53C6 10 151 -14 181 29Q199 46 165 51Q105 30 37 53Z"/><path d="M97 12L91 3" strokeWidth="7"/><path d="M41 51Q110 28 168 48" stroke="#791948" strokeWidth="9"/></>:<><path d="M40 57Q45 7 110 7Q175 7 180 57Z"/><path d="M110 8V48" stroke="#fff5"/><path d="M40 53Q110 36 180 53L165 66Q110 56 55 66Z" fill="#821734"/>{!back&&<path d="M98 21V31Q110 46 122 31V21" fill="none" stroke="white" strokeWidth="6"/>}</>}</g>
 if(v===3)return back?null:<g fill={g?c:'#19152f'} stroke={g?'#ffe9ed':'#090421'} strokeWidth="4"><path d="M43 87H177"/>{mirror(()=><><path d={g?'M80 114C25 84 68 64 80 84C94 63 130 84 80 114Z':'M48 81H106V99H98V108H64V101H56V92H48Z'}/><path d="M66 94L73 87M76 96L82 90" stroke="white"/></>)}</g>
 if(v===4)return <g fill={c}><path d="M40 46Q110 27 180 46L177 66Q110 51 43 66Z"/>{g?mirror(()=><g transform="translate(48 51)">{[0,72,144,216,288].map(a=><ellipse key={a} transform={'rotate('+a+')'} cy="-9" rx="6" ry="9" fill="#ffd5ed" strokeWidth="1"/>)}<circle r="5" fill="gold"/></g>):<><rect x="83" y="35" width="54" height="24" rx="13" fill="#ccd6ef"/><path d="M96 48L110 40L124 48L110 54Z" fill="#303862"/></>}</g>
 if(v===5)return <g><path d="M30 90C20 -14 200 -14 190 90" stroke="#252141" strokeWidth="14" fill="none"/>{mirror(()=><><rect x="19" y="66" width="32" height="53" rx="13" fill="#231533" stroke={c} strokeWidth="5"/><path d={g?'M35 78L39 89L48 93L39 97L35 108L31 97L22 93L31 89Z':'M29 90V100M35 82V104M41 88V98'} stroke={c} fill={c}/></>)}</g>
 if(v===6)return <g fill={c}>{mirror(()=><path d={g?'M52 72Q10 59 12 9L55 43L25 39L58 53Z':'M60 32Q24 38 16 4Q4 54 53 60Z'} fill="#fff3d4"/>)}<path d="M40 60Q50 9 110 9Q170 9 180 60L110 49Z"/><path d="M110 10V50M48 54L110 44L172 54" stroke="#fff7d9" strokeWidth="7"/><path d="M110 30L123 45L110 64L97 45Z" fill={g?'#c062ff':'#fe4c35'}/></g>
 if(v===7)return <g fill={c} stroke="#452054"><path d="M43 50Q31 34 33 13Q79 55 79 10Q102 51 110 2Q118 51 141 10Q141 55 187 13Q189 34 177 50Q110 36 43 50Z"/><path d="M44 48Q110 36 176 48" stroke="#ffe498" strokeWidth="8"/>{[65,110,155].map(x=><path key={x} transform={'translate('+x+' 39)'} d="M0 -15L10 0L0 14L-10 0Z" fill={g?'#fff':'#4141d1'}/>)}</g>
 if(!v&&!g)return back?<path d="M47 85Q110 103 173 85" fill="none" stroke="#1ae4ff" strokeWidth="10"/>:<g><path d="M43 79Q110 88 177 79L166 107Q132 126 110 101Q88 126 54 107Z" fill="#12113a" stroke="#43efff" strokeWidth="5"/><path d="M60 94H160M75 100H94M126 100H145" stroke="#8affff"/></g>
 if(!v)return <g>{[0,1].map(i=><g key={i} transform={i?'translate(220 0) scale(-1 1)':''}><path d="M39 59Q28 21 40 6Q69 11 86 31Q56 40 39 59Z" fill="#28134d" stroke="#6cffff" strokeWidth="5"/><path d="M49 42V18L70 30Z" fill="#ff70d4"/></g>)}</g>
 if(!g)return <g>{[0,1].map(i=><g key={i} transform={i?'translate(220 0) scale(-1 1)':''}><path d="M49 54Q19 40 31 3Q40 28 76 32L72 51Z" fill="#ff5429"/><path d="M42 25L40 39M54 31L51 48" stroke="#ffcd55" strokeWidth="5"/></g>)}</g>
 return <g fill="#ffe997" stroke="#84522b"><path d="M44 41Q110 59 176 41Q110 77 44 41"/><path d="M120 5A25 25 0 1 0 136 35A21 21 0 0 1 120 5Z"/><path d="M121 12L125 21L134 25L125 29L121 38L117 29L108 25L117 21Z" fill="white"/></g>
}
