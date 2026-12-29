import images from './ebSprites'
export const ebIcon=x=>images[x.piece]
export default function Ebrelin({item,back}){
 const p=item.piece
 const [x,y,w,h]=p===0?[39,60,142,102]:p===1?[6,back?1:0,208,back?65:74]:back?[11,99,198,122]:[9,141,202,129]
 return <>
 {p===0&&<path d="M47 92Q35 24 110 24T173 92" fill="#ffb479" stroke="#291629"/>}
 {p===1&&back&&<image href={images[4]} x="36" y="46" width="148" height="81" preserveAspectRatio="none"/>}
 <image href={images[back&&p===2?3:p]} x={x} y={y} width={w} height={h} preserveAspectRatio="none"/>
 {p===2&&!back&&<path d="M86 147L88 158Q110 178 132 158L134 147Z" fill="#ffb479" stroke="none"/>}
 </>
}
