export default function Accessories({item,back=false}){
 if(!item)return null
 const {g,variant:v}=item
 if(!v&&!g)return back?<path d="M47 85Q110 103 173 85" fill="none" stroke="#1ae4ff" strokeWidth="10"/>:<g><path d="M43 79Q110 88 177 79L166 107Q132 126 110 101Q88 126 54 107Z" fill="#12113a" stroke="#43efff" strokeWidth="5"/><path d="M60 94H160M75 100H94M126 100H145" stroke="#8affff"/></g>
 if(!v)return <g>{[0,1].map(i=><g key={i} transform={i?'translate(220 0) scale(-1 1)':''}><path d="M39 59L40 6Q69 11 86 31Z" fill="#28134d" stroke="#6cffff" strokeWidth="5"/><path d="M49 42V18L70 30Z" fill="#ff70d4"/></g>)}</g>
 if(!g)return <g>{[0,1].map(i=><g key={i} transform={i?'translate(220 0) scale(-1 1)':''}><path d="M49 54Q19 40 31 3Q40 28 76 32L72 51Z" fill="#ff5429"/><path d="M42 25L40 39M54 31L51 48" stroke="#ffcd55" strokeWidth="5"/></g>)}</g>
 return <g fill="#ffe997" stroke="#84522b"><path d="M44 41Q110 59 176 41Q110 77 44 41"/><path d="M120 5A25 25 0 1 0 136 35A21 21 0 0 1 120 5Z"/><path d="M121 12L125 21L134 25L125 29L121 38L117 29L108 25L117 21Z" fill="white"/></g>
}
