export const powers={
 Furto:['🧤','Ruba due carte a un avversario casuale. Se gli togli l’ultima, vince lui.','#ffab42'],
 Terremoto:['🌋','Ogni mano passa al prossimo giocatore nel senso del giro.','#ff6349'],
 'Mani Scoperte':['👁','Scegli un avversario. Tutti vedono le sue carte per un giro.','#ae8dff'],
 Gelo:['❄','Per un giro si possono giocare solo numeri.','#71eaff'],
 Bomba:['💣','Un giocatore casuale pesca cinque carte. Potresti essere tu!','#ff568b'],
 Jolly:['🛡','Annulla tutta la penalità in arrivo e mantiene il colore.','#55efbc']
}
export const special = v => Object.hasOwn(powers,v)||['⇆','⟳','S','R','+2','★','+4','+7','+10'].includes(v)
export function legal(card,top,hand,mode,debt,drawn){
  const {c,v}=card
  if(hand.length===1&&special(v))return false
  if(v==='Jolly')return mode==='Pandemonio'&&debt>0&&['+2','+4','+7','+10'].includes(top.v)
  if(debt)return v===top.v&&(['+2','+4'].includes(v)||(['HARD','HARD Extreme','Pandemonio'].includes(mode)&&['+7','+10'].includes(v)))
  const active=top.color??top.c
  if(v==='+4'&&hand.some(x=>x.c===active))return false
  return c===5||c===active||v===top.v
}
export function allowed(r,card,top,hand){
 if(r.mode==='Pandemonio'){
  if(r.frozen>0&&special(card.v))return false
  if(r.debt&&((card.v==='+2'&&!r.two)||(card.v==='+4'&&!r.four)))return false
 }
 return legal(card,top,hand,cardMode(r),r.debt)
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

export function sortedHand(hand){
 const cards=hand.map((c,index)=>({...c,index}))
 const values=[...Object.keys(powers),'0','1','2','3','4','5','6','7','8','9','S','R','+2','★','+4','+7','+10','⇆','⟳']
 return cards.sort((a,b)=>a.c-b.c||values.indexOf(a.v)-values.indexOf(b.v))
}
export const clothColors=['','#116758','#194694','#80284f','#503199','#25344a','#9a421b']

export function teamCapacity(format,max){
 if(format===3)return 6
 if(format===2)return [4,6,8].includes(max)?max:4
 return max
}
export const teamGame=r=>!!r&&(r.format===2||r.format===3||r.mode==='Squadre'||teamChoice(r.choice))
export function formatTitle(r){
 const name=r.choice==='HARD a coppie'?'HARD':r.choice==='Squadre'?'Classica':r.choice==='Random'&&r.mode&&r.mode!=='Squadre'?r.mode:r.choice
 return name+(teamGame(r)?r.trios?' · 3 vs 3':r.format===2?' · '+Array(teamCapacity(2,r.max)/2).fill(2).join(' vs '):' · Coppie':'')
}

export const reactions=['😂','😱','😎','😤','👏','❤️','🔥','😭']
