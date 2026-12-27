export const special = v => ['S','R','+2','★','+4','+7','+10'].includes(v)
export function legal(card,top,hand,mode,debt,drawn){
  const {c,v}=card
  if(debt)return mode==='Caos'?v.startsWith('+'):v===top.v
  if(drawn&&special(v))return true
  const active=top.color??top.c
  if(v==='+4'&&hand.some(x=>x.c===active))return false
  return c===5||c===active||v===top.v
}
export function splitHand(hand){
  const halfway=Math.ceil(hand.length/2)
  return hand.length<10?[hand]:[hand.slice(0,halfway),hand.slice(halfway)]
}
