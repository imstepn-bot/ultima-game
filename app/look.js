export const tones=['#ffe0bd','#ffc392','#d98b59','#99512f','#663526','#45251f'],hairs=['#23182e','#673320','#fac65c','#8d2023','#9e5cff'],shirts=['#f83262','#3078ff','#ffb900','#06c796','#9954ff']
hairs.push('#f83d6d','#979dac','#144a91')
shirts.push('#fff4da','#38394b','#fa769a')
export const backgrounds=['#4a2d8e','#025a77','#974569','#13554d','#283858','#98411d'],eyes=['#663328','#368fd8','#40b789','#a677e4','#bf8a23']
export function full(v=[1,0,4,0]){
if(v.length!==4)return v
const cut=(v[1]+v[2])%2
return [...v,0,0,cut,0,0,0]
}
export const limits=[6,8,8,14,2,9,15,13,6,5]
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
