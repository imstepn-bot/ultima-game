export const grades=['Bronzo','Argento','Oro','Diamante','Leggenda']
export const grade=points=>grades[Math.min(4,Math.floor((points||0)/100))]
export const logos=['🐉','🦊','🐺','🦅','🔥','🌙','⚡','👑','💎','🦈']
export const felt=[
 ['Viola',0x702ada,0xe29cff],['Casinò',0x075542,0xffd079],['Spiaggia',0x087ca0,0xffe6a3],['Spazio',0x242466,0x57eaff],['Lusso',0x641a37,0xf5c34a],['Grotta di cristallo',0x114165,0x65ffff],['Circuito notturno',0x292537,0xff443d]
]
export const backs=[['Stella','#341066','#a779ff','✦'],['Rubino','#851936','#ffbd94','♦'],['Atlantide','#04334e','#46fbed','♆'],['Fiamma','#823210','#ffec7a','ϟ'],['Imperiale','#14102c','#ffda64','♛'],['Loto','#66146c','#ff9edb','✿']]
// L'indice 9 è ritirato. Gli indici sono salvati negli account.
export const bursts=['Classica','Coriandoli','Meteore','Diamanti','Fuochi stellari','Petali di sakura','Tempesta di fulmini','Vortice lunare','Pioggia di corone',null,'Eclissi totale']
export const titles=[
 ['Nessuno',null,0],['Prima scintilla','wins',1],['Inarrestabile','streak',3],['Tempesta','sent',100],['Maestro di HARD','hard',10],['Collezionista','owned',12],['Re delle stelle','rating',400],
 ['Asso ribelle','shop',150],['Cuore di ghiaccio','shop',240],['Jolly selvaggio','shop',350],
 ['Incubo del +10','shop',480],['Regista del caos','shop',600],['Fantasma del tavolo','shop',750],
 ['Alchimista','shop',900],['Divora stelle','shop',1100],['Nato nel fuoco','shop',1350],
 ['Oltre il tempo','shop',1600],['Sovrano del vuoto','shop',2000],['Ultima leggenda','shop',2500]
]
export const metrics={wins:'vittorie',streak:'vittorie consecutive',sent:'carte fatte pescare',hard:'vittorie HARD',owned:'cosmetici',rating:'punti in classificata'}
export const goods=[backs,bursts].flatMap((list,t)=>list.slice(1).map((v,i)=>({id:(t?'fx':'deck')+(i+1),slot:t?'fx':'deck',index:i+1,name:t?v:v[0],price:100+i*120}))).filter(x=>x.name)
titles.forEach(([name,k,price],index)=>{
 if(k==='shop')goods.push({id:'title'+index,name,slot:'title',index,price})
})
export function allowedTitle(w,i){
 const t=titles[i]
 if(t?.[1]==='shop')return w.owned.includes('title'+i)
 return !!t&&(!i||(t[1]==='owned'?w.owned.length:w.records?.[t[1]]||0)>=t[2])
}
export function purchase(w,b){
 w.extras??={}
 if(b.slot==='title'){
  if(!Number.isInteger(b.index)||!allowedTitle(w,b.index))throw Error('Titolo bloccato')
  w.extras.title=b.index;return
 }
 const x=goods.find(y=>y.id===b.item)
 if(!x){
  if(['deck','fx'].includes(b.slot)&&b.index===0){w.extras[b.slot]=0;return}
  throw Error('Articolo sconosciuto')
 }
 if(!w.owned.includes(x.id)){
  const price=x.price
  if(price!==b.price)throw Error('Prezzo cambiato, aggiorna la pagina')
  if(w.coins<price)throw Error('Monete insufficienti')
  w.coins-=price;w.owned.push(x.id)
 }
 w.extras[x.slot]=x.index
}
export function daily(w,day){
 if(w.login?.day===day)return 0
 const streak=Date.parse(day)-Date.parse(w.login?.day)===86400000?w.login.streak+1:1
 const bonus=[15,20,25,30,40,50,100][(streak-1)%7]
 w.coins+=bonus;w.login={day,streak,bonus}
 return bonus
}
export function record(w,r){
 const z=w.records??={wins:0,run:0,streak:0,sent:0,hard:0,rating:0,ranked:0}
 z.wins+=+r.win;z.run=r.win?z.run+1:0;z.streak=Math.max(z.streak,z.run)
 z.sent+=r.actions?.sent||0
 if(r.win&&(r.mode==='HARD'||r.hardPair))z.hard++
 const old=z.rating
 if(r.ranked){
  z.ranked++
  z.rating=Math.max(0,z.rating+(r.win?25:-10))
 }
 return z.rating-old
}

export const division=(points=0)=>grade(points)+(points>=400?'':' '+['III','II','I'][Math.floor(points%100*3/100)])
