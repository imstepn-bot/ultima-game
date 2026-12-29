export const tones=['#ffe0bd','#ffc392','#d98b59','#99512f','#663526','#45251f'],hairs=['#23182e','#673320','#fac65c','#8d2023','#9e5cff']
const fabrics={
 Lampone:'#f83262',Blu:'#3078ff',Oro:'#ffb900',Giada:'#06c796',
 Viola:'#9954ff',Avorio:'#fff4da',Grafite:'#38394b',Rosa:'#fa769a',
 Bianco:'#ffffff',Perla:'#dbe1ec',Acciaio:'#8592a7',Nero:'#111117',
 Sabbia:'#e8c89c',Cammello:'#bd8549',Cacao:'#70422f',Caffè:'#40251e',
 Bordeaux:'#790e35',Rosso:'#e31c26',Corallo:'#ff6154',Pesca:'#ffba99',
 Mattone:'#b74727',Arancio:'#ff8100',Limone:'#ffee32',Vaniglia:'#fff49b',
 Lime:'#a5ef29',Prato:'#3ba337',Oliva:'#727b32',Bosco:'#105337',
 Salvia:'#90b49a',Menta:'#92ffd1',Turchese:'#00e4dd',Petrolio:'#006770',
 Ghiaccio:'#bceaff',Cielo:'#41baff',Cobalto:'#203bc2',Notte:'#102451',
 Lilla:'#ceadff',Prugna:'#601864',Fucsia:'#ef11c4',Cipria:'#ffcae5'
}
export const shirts=Object.values(fabrics),fabricNames=Object.keys(fabrics)
hairs.push('#f83d6d','#979dac','#144a91')
export const backgrounds=['#4a2d8e','#025a77','#974569','#13554d','#283858','#98411d','#19302f','#3663a4','#74246e','#963b4b','#342146','#272631','#167985','#de805b','#739ec8','#b479ae'],eyes=['#663328','#368fd8','#40b789','#a677e4','#bf8a23','#201829','#95a3ba','#75e5ff','#107776','#203884','#83a238','#eb729e','#ba343a','#ffc660']
export function full(v=[1,0,4,0]){
if(v.length!==4)return v
const cut=(v[1]+v[2])%2
return [...v,0,0,cut,0,0,0]
}
// Existing eye values 0–4 retain the original shape.
export const eyeShapes=['Classici','Tondi','A mandorla']
export const eyeColor=value=>value<15?value%5:5+Math.floor((value-15)/3)
export const eyeShape=value=>value<15?Math.floor(value/5):(value-15)%3
export const eyeValue=(shape,color)=>color<5?shape*5+color:15+3*(color-5)+shape
export const limits=[6,8,shirts.length,14,2,9,15,13,backgrounds.length,eyeShapes.length*eyes.length]
export const styles=[
{3:['Nessuno','Rettangolari','Aviatore','Corona','Cuffie','Bandana','Fascia sport','Occhiali tondi'],5:['Classico','Morbido','Angolare'],6:['Spettinato','Riga laterale','Rasato','Riccio corto','Cresta','Pompadour','Tendina','Afro','Man bun'],7:['Felpa','College','Biker','Canotta','Smoking','Polo','Gilet']},
{3:['Nessuno','Tondi','Cat-eye','Tiara','Fiocco','Fiori','Cerchietto','Fermagli'],5:['Ovale','Tondo','Definito'],6:['Caschetto','Lunghi','Frangia','Mossi','Doppio chignon','Trecce','Pixie','Coda alta','Ricci voluminosi'],7:['Maglia a barca','Blusa','Blazer','Marinara','Abito','Dolcevita','Salopette']}
]
export function wardrobe(raw){
const active=full(raw)
if(active.length===20)return active
return [...active,...(active[4]===0?[active[0],1,7,0,1,0,1,1,2,active[9]]:[active[0],0,1,0,0,0,0,0,0,active[9]])]
}
export function edit(v,i,j){
if(i===4)return v[4]===j?v:v.slice(10).concat(v.slice(0,10))
return v.map((x,k)=>k===i?j:x)
}
export const chatColors=['#ffffff','#ffdb71','#7beeff','#98ffad','#ff9bcf','#cfbaff','#ffae87','#92baff']

for(const [g,extra] of [
 {3:['Monocolo','Cappellino','Cerotto','Occhiali sport','Fascia ninja blu','Fulmine'],5:['Barba','Sorriso','Pizzetto','Occhiolino','Baffi','Guerriero'],6:['Surf','Ciuffo alto','Fiamma','Skater','Cesare','Vento'],7:['Rugby','Bomber','Fazzoletto','Camicia','Marinaio','Uniforme']},
 {3:['Luna','Cappello cloche','Stelline','Lenti chic','Nastro','Farfalla'],5:['Lentiggini','Radiosa','Make-up','Occhiolino','Glamour','Amazzone'],6:['Carré','Ciuffo lungo','Principessa','Asimmetrico','Frangetta','Sirena'],7:['Righe','Cardigan','Foulard','Colletto','Fiocco','Uniforme']}
].entries())for(const k in extra)styles[g][k].push(...extra[k])

export function trimColor(hex){
 const [r,g,b]=hex.slice(1).match(/../g).map(pair=>{
  const n=parseInt(pair,16)/255
  return n<=.04045?n/12.92:((n+.055)/1.055)**2.4
 })
 return .2126*r+.7152*g+.0722*b>.21?'#17132b':'#fffdf6'
}
export function closetGroup(item,owned){
 if(item.base)return 'Base'
 if(owned.includes(item.id))return item.level?'Pass sbloccato':'Acquistati'
 return item.level?'Pass da sbloccare':'Negozio'
}

export function coversHair(hat,a){
 if(!hat)return a===9
 if(hat.wheel)return true
 if(hat.winter)return hat.g?[5,20,25].includes(hat.level):[4,5,13,18,20,23].includes(hat.level)
 if(hat.level)return !hat.g&&[12,30].includes(hat.level)
 return [2,6,9,12].includes(hat.variant)||(!hat.g&&hat.variant===13)
}
