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
 {beard===0?<path d="M93 134Q110 140 127 134L122 149L110 156L98 149Z"/>:beard===1?<path d="M51 104Q66 139 110 137Q155 139 169 104Q164 143 122 155L110 158L98 155Q57 143 51 104"/>:beard===2?<path d="M110 119C97 108 91 129 78 117Q80 136 110 125Q140 136 142 117C129 129 123 108 110 119"/>:null}
 </g>
 {scar!=null&&<path d={['M154 64L140 87','M158 109L140 130','M151 108L135 124M158 112L142 128'][scar]} stroke="#aa5050" strokeWidth="3" fill="none"/>}
 </g>}
 <g transform={back?'translate(219 -13) scale(-1 1)':''}>
 {p===0?<ellipse cx="46" cy="112" rx="6" ry="9" stroke="#ffcd52" strokeWidth="3" fill="none"/>:p===1?<path d="M36 97l9-4M38 104l9-4" stroke="#eeeaff" strokeWidth="4"/>:p===2?<path d="M45 101l6 7-6 8-6-8Z" fill="#85ffff" stroke="#fff" strokeWidth="2"/>:null}
 </g></>
}
