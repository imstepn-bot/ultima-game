export default function Pattern({table=false}){
 const id=table?'feltMarks':'clubMarks'
 return <svg aria-hidden="true" focusable="false" className={table?'feltMarks':'clubMarks'}>
 <defs><pattern id={id} width="374" height="292" patternUnits="userSpaceOnUse" patternTransform={table?'scale(.69) rotate(-8)':'rotate(-9)'}>
 {['7','⇄','+2','★','⊘','3','+4','9'].map((v,i)=>{
 const [x,y,a]=[[48,61,-18],[146,98,19],[235,42,15],[335,93,-9],[54,205,15],[147,248,-23],[239,177,-12],[331,237,19]][i]
 return <g key={v} transform={'translate('+x+' '+y+') rotate('+a+')'} stroke="currentColor" fill="none" strokeWidth="3" strokeLinejoin="round">
 {i%3!==1&&<rect x="-24" y="-34" width="48" height="68" rx="8"/>}
 {i===6&&<path d="M-25 27L-35 24Q-40 23 -39 17L-28 -35Q-27 -43 -19 -41L6 -34"/>}
 <text textAnchor="middle" dominantBaseline="central" fill="currentColor" stroke="none" fontWeight="1000" fontStyle="italic" fontSize={v.startsWith('+')?27:i%3===1?52:39}>{v}</text>
 </g>})}</pattern></defs>
 <rect width="100%" height="100%" fill={'url(#'+id+')'}/></svg>
}
