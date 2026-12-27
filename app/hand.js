export const special = v => ['S','R','+2','★','+4','+7','+10'].includes(v)
export function legal(card,top,hand,mode,debt,drawn){
  const {c,v}=card
  if(hand.length===1&&special(v))return false
  if(debt)return v===top.v&&['+2','+4'].includes(v)
  const active=top.color??top.c
  if(v==='+4'&&hand.some(x=>x.c===active))return false
  return c===5||c===active||v===top.v
}
export function splitHand(hand){
  const halfway=Math.ceil(hand.length/2)
  return hand.length<10?[hand]:[hand.slice(0,halfway),hand.slice(halfway)]
}
export function compatible(r,cards){
  return cards.length>1&&cards.every(x=>x&&/^\d$/.test(x.v))&&
    ((r.multi&&cards.every(x=>x.v===cards[0].v))||(r.sameColor&&cards.every(x=>x.c===cards[0].c)))
}
export const names=['Rosso','Blu','Giallo','Verde','Viola']
