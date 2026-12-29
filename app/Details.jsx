import {equipped} from './shop'
export function Lines({avatar,clip,back=false}){
 const tint=equipped(avatar,18)?.color
 if(!tint)return null
 return <g clipPath={'url(#'+clip+')'} fill={tint} stroke="none" opacity=".92"><g transform={back?'translate(220 0) scale(-1 1)':undefined}>
 <path d={back?'M65 6Q35 66 84 127Q57 64 79 5Z M85 6Q64 64 98 133Q76 58 92 6Z':'M64 2Q68 41 34 71Q82 42 79 2Z M83 4Q81 38 59 59Q89 42 90 4Z'}/>
 </g></g>
}
export function Details({avatar,hair,back=false}){
 const [ink,p,beard,scar]=[19,20,21,22].map(k=>equipped(avatar,k)?.variant)
 return <>
 {!back&&<g fill="#38203d" stroke="none">
 {ink===0?<path d="M56 107L67 106L62 113H68L54 127L59 116H54Z"/>:ink===1?<path d="M61 107l2 5 6 1-5 3 2 6-5-4-5 4 2-6-5-3 6-1zM72 115l2 3 3 1-3 1-2 4-1-4-3-1 3-1z"/>:ink===2?<path d="M66 107A8 8 0 1 0 70 120Q57 120 66 107"/>:null}
 <g fill={hair}>
 {avatar[4]===0&&<Beard variant={beard} hair={hair}/>}
 </g>
 {scar!=null&&<path d={['M154 64L140 87','M158 109L140 130','M151 108L135 124M158 112L142 128'][scar]} stroke="#aa5050" strokeWidth="3" fill="none"/>}
 </g>}
 <g transform={back?'translate(219 -13) scale(-1 1)':''}>
 {p===0?<ellipse cx="46" cy="112" rx="6" ry="9" stroke="#ffcd52" strokeWidth="3" fill="none"/>:p===1?<path d="M36 97l9-4M38 104l9-4" stroke="#eeeaff" strokeWidth="4"/>:p===2?<path d="M45 101l6 7-6 8-6-8Z" fill="#85ffff" stroke="#fff" strokeWidth="2"/>:null}
 </g></>
}

export function Cheeks({avatar,shape}){
 const shadow=equipped(avatar,24),rouge=equipped(avatar,26)
 return <g stroke="none">
 {shadow&&<g transform={shape===1?'translate(0 -3)':undefined}>
 <path d="M56 82Q75 69 98 86L100 95Q80 82 62 96Z" fill={shadow.color} opacity=".68"/>
 <path d="M62 88Q77 76 94 88" fill="none" stroke={shadow.color} strokeWidth="5"/>
 <circle cx="69" cy="82" r="1.7" fill="#fff9dc"/>
 </g>}
 {rouge&&<g fill={rouge.color}>
 <ellipse cx="70" cy="115" rx="15" ry="7" opacity=".27"/><ellipse cx="70" cy="115" rx="11" ry="5" opacity=".45"/>
 {rouge.variant===4?<path d="M66 113C60 107 56 114 66 121C76 114 72 107 66 113"/>:rouge.variant===3?<path d="M62 108l1 5 5 1-5 1-1 5-1-5-5-1 5-1Z" fill="#fff7df"/>:<path d="M64 114l5-1" stroke="#fff9" strokeWidth="2"/>}
 </g>}
 </g>
}
export function Liner({avatar,shape}){
 const x=equipped(avatar,25)
 if(!x)return null
 return <g fill={x.color} stroke="none">
 <path d={shape===1?'M52 77L66 84Q84 71 100 90Q78 75 64 95Z':shape===2?'M50 79L64 86Q83 77 101 96Q79 80 61 93Z':'M51 79L65 86Q83 76 99 94Q80 80 63 94Z'}/>
 {x.variant===3&&<path d="M51 92L68 95L62 99Z"/>}
 {x.variant===4&&<path d="M56 91L58 96L63 98L58 100L56 105L54 100L49 98L54 96Z" fill="#ffdb67" stroke="#87502e" strokeWidth="1"/>}
 </g>
}
export function Lipstick({avatar,mood,face}){
 const x=equipped(avatar,23)
 if(!x)return null
 const gloss=x.variant===4
 return <g fill={x.color} stroke="#79233f" strokeWidth="1">
 <path d="M108 108l-2 4 5 1" stroke="#a03d50" strokeWidth="2" fill="none"/>
 {mood==='shock'?<ellipse cx="110" cy="123" rx="8" ry="9" stroke={x.color} strokeWidth="4" fill="#6c2449"/>:
 mood==='happy'||face===4?<><path d="M92 118Q110 121 128 118Q111 153 92 118Z"/><path d="M97 121Q110 124 123 121Q110 134 97 121" fill="#fff"/></>:
 <g transform={mood==='focus'?'translate(0 26) scale(1 .8)':undefined}><path d="M96 121Q103 117 110 120Q116 117 124 121Q111 139 96 121Z"/>
 <path d="M97 121Q110 126 123 121" fill="none"/><path d="M106 127h6" stroke={gloss?'white':'#fff7'} strokeWidth={gloss?2.4:1.4}/></g>}
 </g>
}
function Gem({i}){
 return <g strokeWidth="1.6" stroke="#704321">
 {i===0?<circle r="5.6" fill="#fff8ea"/>:i===1?<ellipse cy="7" rx="7" ry="10" stroke="#ffcf51" strokeWidth="3.5" fill="none"/>:
 i===2?<path d="M0 -3Q-14 14 0 16Q14 14 0 -3Z" fill="#318afa" stroke="#bceaff"/>:
 i===3?<path d="M0 3C-8 -7 -14 5 0 14C14 5 8 -7 0 3Z" fill="#fa3265" stroke="#ffd574"/>:
 <><path d="M0 0V10" stroke="#ffd04c"/><path d="M0 5L3 11 10 12 5 17 6 24 0 20 -6 24 -5 17 -10 12 -3 11Z" fill="#ffdf65"/></>}
 <circle cx="-1" cy="-1" r="2" fill="#fff" stroke="none"/></g>
}
export function Earrings({avatar,back=false}){
 const x=equipped(avatar,27)
 if(!x)return null
 return [0,1].map(k=><g key={k} transform={'translate('+(back?(k?171:49):(k?174:46))+' '+(back?95:108)+')'}><Gem i={x.variant}/></g>)
}
export function Necklace({avatar,back=false}){
 const x=equipped(avatar,28)
 if(!x)return null
 const i=x.variant,metal=i===0||i===2?'#fff5ef':'#ffce57'
 const chain=back?'M73 122Q110 148 147 122':i===3?'M73 144Q110 170 147 144':i===0?'M68 142Q110 194 152 142':'M71 143Q83 163 110 174Q137 163 149 143'
 return <g fill="none" strokeWidth="2.8" stroke={metal}>
 <path d={chain} stroke="#34173399" strokeWidth={i===3?9:4.7}/>
 <path d={chain} stroke={i===3?'#231427':metal} strokeWidth={i===3?7:i===0?6:2.6} strokeDasharray={i===0?'0.2 6.5':undefined} strokeLinecap="round"/>
 {back?<rect x="106" y="132" width="8" height="5" fill={metal} strokeWidth="1"/>:
 i===3?<path d="M112 157A7 7 0 1 0 117 167Q108 168 112 157" fill={metal} strokeWidth="1"/>:
 i===4?<><path d="M71 144Q110 182 149 144"/><circle cx="110" cy="177" r="4" fill="#fffbea"/></>:
 i>0?<g transform="translate(110 173) scale(.85)"><Gem i={i===1?3:2}/></g>:null}
 </g>
}
export function Beard({variant,hair}){
 if(variant==null)return null
 return <g fill={hair} stroke="#26152b" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
 {variant===0?<><path d="M92 138Q110 142 128 138C126 153 119 155 110 158Q94 154 92 138Z"/><path d="M98 143Q100 149 106 151M113 144L112 151" stroke="#fff4" fill="none"/></>:variant===1?<><path d="M49 99C61 127 80 133 94 137Q110 143 126 137C140 133 159 127 171 99Q169 135 137 149Q110 165 83 149Q51 135 49 99Z"/><path d="M62 126Q70 137 82 140M158 126Q150 137 138 140M98 146Q109 151 121 146" stroke="#fff3" strokeWidth="3" fill="none"/></>:[0,1].map(i=><g key={i} transform={i?'translate(220 0) scale(-1 1)':''}><path d="M105 116C99 111 93 115 87 118Q77 122 74 114C70 129 86 128 92 120Q97 115 105 116Z"/><path d="M80 123L87 122" stroke="#fff6"/></g>)}
 </g>
}
