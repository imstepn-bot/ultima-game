export const special = v => ['⇆','⟳','S','R','+2','★','+4','+7','+10'].includes(v)
export function legal(card,top,hand,mode,debt,drawn){
  const {c,v}=card
  if(hand.length===1&&special(v))return false
  if(debt)return v===top.v&&(['+2','+4'].includes(v)||(['HARD','HARD Extreme'].includes(mode)&&['+7','+10'].includes(v)))
  const active=top.color??top.c
  if(v==='+4'&&hand.some(x=>x.c===active))return false
  return c===5||c===active||v===top.v
}
export function splitHand(hand){
  const halfway=Math.ceil(hand.length/2)
  return hand.length<10?[hand]:[hand.slice(0,halfway),hand.slice(halfway)]
}
export function compatible(r,cards){
  return !!r.multi&&cards.length>1&&cards.every(x=>x&&/^\d$/.test(x.v)&&x.v===cards[0].v)
}
export const names=['Rosso','Blu','Giallo','Verde','Viola']
export const teamChoice=choice=>choice==='Squadre'||choice==='HARD a coppie'
export const cardMode=r=>r.choice==='HARD a coppie'?'HARD':r.mode

export function sortedHand(hand,order){
 const cards=hand.map((c,index)=>({...c,index}))
 const values=['0','1','2','3','4','5','6','7','8','9','S','R','+2','★','+4','+7','+10','⇆','⟳']
 if(order==='color'||order==='number')cards.sort((a,b)=>{
  const byColor=a.c-b.c,byValue=values.indexOf(a.v)-values.indexOf(b.v)
  return order==='color'?byColor||byValue:byValue||byColor
 })
 return cards
}
export const clothColors=['','#116758','#194694','#80284f','#503199','#25344a','#9a421b']
