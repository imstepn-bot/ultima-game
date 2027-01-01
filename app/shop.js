import {winter,holidaySet} from './winter.js'
import {species} from './creatures.js'
import {full,styles} from "./look.js"
export const slots=['Accessori','Tinte','Abiti','Tagli','Skin',null,null,null,'Casco','Corazza',null,'Occhiali','Testa skin','Occhi','Effetti',null,'Guanti']
export const catalog=[
 ['Visore laser','Orecchie cyber',100,'#36f5ff'],
 ['Corna di lava','Diadema lunare',280,'#ffa446'],
 ['Blu glaciale','Rosa confetto',120,'#46bcff','#ff9ee3'],
 ['Fuoco vivo','Orchidea',210,'#ff3911','#b521cb'],
 ['Cobalto','Smeraldo',160,'#2546c7','#009784'],
 ['Oro solare','Bordeaux reale',420,'#efa41c','#a61755']
].flatMap(([m,f,price,c,d],i)=>[m,f].map((name,g)=>({id:'v1-'+g+'-'+i,g,name,price,color:g&&d?d:c,slot:Math.floor(i/2),variant:i%2})))
export function dress(avatar,gear={}){
 avatar=full(avatar)
 const g=avatar[4]||0
 return [...avatar.slice(0,10),...slots.slice(0,4).map((_,i)=>gear[g+'-'+i]||null),gear[g+'-4']||null,null,null,null,...slots.slice(8).map((_,i)=>gear[g+'-'+(8+i)]||null)]
}
export function equipped(avatar,i){return catalog.find(x=>x.id===avatar?.[10+i]&&fits(x,avatar[4],i))}
;[
 [
 ['Berretto Bronx','Basco parigino',130,'#f1434f','#e8629b'],
 ['Occhiali pixel','Lenti a cuore',190,'#282048','#ff3775'],
 ['Fascia ninja','Fascia sakura',240,'#4754db','#e271c0'],
 ['Cuffie DJ','Cuffie stellari',320,'#39ebad','#cf74ff'],
 ['Elmo vichingo','Ali di Valchiria',560,'#8596b2','#ffcf69'],
 ['Corona abissale','Corona di cristallo',850,'#23edff','#e89dff']
 ],[
 ['Menta polare','Acqua marina',100,'#63ecc5','#23dbd6'],
 ['Rame intenso','Pesca dorata',150,'#c56828','#ffab79'],
 ['Bosco notturno','Malva',180,'#136350','#986098'],
 ['Argento lunare','Platino rosa',260,'#e8fbff','#ffe0ec'],
 ['Fiamma blu','Aurora boreale',390,'#2247e7','#5632cc','#61faff','#39ffba'],
 ['Eclissi rossa','Tramonto tropicale',520,'#31142b','#ef337a','#ff3846','#ffce46']
 ],[
 ['Felpa lime','Maglia lavanda',140,'#85c82c','#b296ff'],
 ['Biker scarlatto','Blazer corallo',220,'#b52246','#ff7762'],
 ['Canotta Miami','Marinara oceano',270,'#01acc2','#2d80ee'],
 ['College viola','Blusa ciliegia',340,'#703fd1','#cb1467'],
 ['Giacca da gara','Blazer da gara',460,'#ff632b','#24b4a1'],
 ['Smoking imperiale','Abito di mezzanotte',750,'#222950','#35256c']
 ]
].forEach((list,slot)=>list.forEach(([m,f,price,c,d,u,v],i)=>[m,f].forEach((name,g)=>catalog.push({id:'v2-'+g+'-'+slot+'-'+i,g,name,price,color:g?d:c,accent:g?v:u,slot,variant:i+2}))))
;[
 [['Benda corsara','Maschera di Venezia',230,'#312041','#ca3cdc'],['Cappello da mago','Cappello da strega',390,'#3345b1','#76299c'],['Aureola di fuoco','Aureola astrale',610,'#ff912a','#85f9ff']],
 [['Lime elettrico','Pistacchio',180,'#b3ef06','#80c153'],['Petrolio','Lampone',260,'#03536a','#b4004f'],['Tempesta viola','Cielo stellato',480,'#360d73','#181448','#ff60eb','#79bdff']],
 [['Canotta tramonto','Marinara dorata',240,'#de4760','#e89924'],['Felpa stellare','Maglia celeste',370,'#285ca2','#5787cd'],['Biker al neon','Blazer elettrico',620,'#192e33','#5b2274']]
].forEach((list,slot)=>list.forEach(([m,f,price,c,d,u,v],i)=>[m,f].forEach((name,g)=>catalog.push({id:'v3-'+g+'-'+slot+'-'+i,g,name,price,color:g?d:c,accent:g?v:u,slot,variant:i+8}))))
for(const [slot,list] of [
 [3,[['Ciuffo ribelle','Coda laterale',170,'#4e8fff'],['Treccine','Doppie code',260,'#e567ff'],['Mullet rock','Onde rétro',350,'#ffb137'],['Picchi di ghiaccio','Treccia a corona',480,'#36e8db']]],
 [0,[['Maschera da sci','Occhiali farfalla',190,'#27bbed','#dd52ce'],['Cappello western','Cappello Riviera',310,'#ba6e35','#fdba64'],['Elmo del drago','Corona solare',570,'#d44042','#ffcb30']]],
 [2,[['Polo da pista','Salopette denim',180,'#cc303a','#3774b3'],['Gilet di velluto','Dolcevita perla',330,'#51276d','#d5a5bb'],['Divisa galattica','Abito boreale',680,'#273461','#176267']]]
])list.forEach(([m,f,price,c,d],i)=>[m,f].forEach((name,g)=>catalog.push({id:'v4-'+g+'-'+slot+'-'+i,g,name,price,color:g&&d?d:c,slot,variant:i+(slot===3?9:11)})))
export function previewHair(base,gear,cut,dye,hide){
 const v=base.slice(0,10),g=v[4],items={...gear}
 if(cut!==''){
  if(cut.startsWith('base-')){v[6]=Number(cut.slice(5));delete items[g+'-3']}
  else items[g+'-3']=cut
 }
 if(dye!==''){
  if(dye.startsWith('base-')){v[1]=Number(dye.slice(5));delete items[g+'-1']}
  else items[g+'-1']=dye
 }
 if(hide){v[3]=0;delete items[g+'-0']}
 return dress(v,items)
}
export const creatures=species.map((name,index)=>{
 const group=index<19?0:index<33?1:index<36?2:3
 return {name,group,index,id:'mob-'+index,price:[180,350,700,index>=66?700:400][group],slot:4,creature:true}
})
// Keep all historic IDs valid for outfits, but display one variant per species.
export function visibleMobs(owned=[],active){
 const choices=new Map()
 for(const x of creatures)if(!choices.has(x.name))choices.set(x.name,x)
 for(const id of [...owned].reverse().concat(active)){
  const x=creatures.find(m=>m.id===id)
  if(x&&owned.includes(id))choices.set(x.name,x)
 }
 return [...choices.values()]
}
export function ownsMob(owned,item){
 return item.id.startsWith('mob-')&&creatures.some(x=>x.name===item.name&&owned.includes(x.id))
}
export const equipment=[
 ['helmet','Diamond Helmet',8,350],['armor','Diamond Chestplate',9,500],
 ['glasses','Pixel Glasses',11,150]
].map(([kind,name,slot,price])=>({id:'mc-'+kind,kind,name,slot,price,mc:true,headOnly:slot===8||slot===11}))
export function fits(x,g,i){
 if(x.anime||x.ebrelin||x.eternia||x.hunter||x.kitty)return x.slot===i
 if(x.detail)return x.slot===i&&(!x.feminine||g===1)
 if(x.creature)return i===4
 if(x.classic)return i===12
 if(i===12)return !!x.headOnly||x.slot===0&&x.g===g
 return x.slot===i&&(x.mc||x.g===g)
}
export function putOn(gear,g,item,mob){
 const next={...gear}
 if(!mob){
  const conflict={0:30,8:30,3:30,2:31,9:31,13:29,14:32,32:14}
  if(conflict[item.slot])delete next[g+'-'+conflict[item.slot]]
  if([0,8,30].includes(item.slot))delete next[g+'-33']
  if([3,30].includes(item.slot)&&next[g+'-29']?.startsWith('kitty-'))delete next[g+'-29']
  if(item.slot===33&&/^(anime|eternia|ebrelin)-/.test(next[g+"-30"]))delete next[g+"-30"]
  if(item.id?.startsWith("kitty-")&&item.slot===29)delete next[g+"-30"]
  if([30,33].includes(item.slot)){delete next[g+'-0'];delete next[g+'-8']}
 }
 if(!mob&&item.slot===0){delete next[g+'-8'];delete next[g+'-11']}
 if(!mob&&item.slot===2)delete next[g+'-9']
 if(item.slot!=null)next[g+'-'+(mob?12:item.slot)]=item.id||null
 return next
}
// Classic head accessories have their own slot so the human look is untouched.
export const classics=styles.flatMap((style,g)=>style[3].slice(1).map((name,i)=>({
 id:'classic-'+g+'-'+(i+1),name,classic:true,g,a:i+1,slot:12,price:0
})))
export const ornaments=(g,w)=>catalog.filter(x=>fits(x,g,12)&&(x.classic||x.mc||w.owned.includes(x.id)))
catalog.push(...creatures,...classics,...equipment,...winter,...holidaySet)

export const racingTeams=['Ferrari','Mercedes','McLaren','Red Bull Racing','Aston Martin','Alpine','Williams','Racing Bulls','Haas','Audi','Cadillac'].map((name,index)=>({
 name,index,slot:4,creature:true,racing:true,id:'gp26-'+index,price:500,
 color:['#ed1432','#212535','#ff8610','#172253','#057361','#1261db','#1741bb','#f4f6ff','#eeeeee','#a7adb7','#272836'][index],
 trim:['#ffce24','#14e0bc','#242534','#ff353d','#baff33','#fa89c1','#36cdff','#183dcc','#de1131','#ff321b','#f2ca73'][index]
}))
catalog.push(...racingTeams)

// Append-only slots, separate from paid items.
export const details=[
 ['Sfumature',['Alba rosa','Laguna','Ametista','Rame','Ghiaccio'],['#ff699f','#24e6bf','#b17aff','#fb8134','#bde9ff']],
 ['Mèches',['Platino','Miele','Cobalto','Ciliegia','Lilla'],['#fff2e4','#ffc24c','#48a9ff','#ff3c62','#d894ff']],
 ['Tatuaggi',['Lampo','Stelle','Luna']],
 ['Piercing',['Cerchio oro','Doppio argento','Punto luce']],
 ['Barbe',['Pizzetto','Barba corta','Baffi rétro']],
 ['Cicatrici',['Sopracciglio','Guancia','Doppio taglio']]
]
for(const [i,[name,variants,colors]] of details.entries()){
 const slot=17+i
 slots.push(name)
 variants.forEach((name,variant)=>catalog.push({id:'detail-'+slot+'-'+variant,slot,variant,classic:true,detail:true,name,color:colors?.[variant],price:0}))
}

const feminine=[
 ['Rossetti',['Rosa nude','Ciliegia','Prugna','Corallo','Gloss fragola'],['#c76d79','#d81941','#842253','#ff6551','#ee4882']],
 ['Ombretti',['Champagne','Orchidea','Oceano','Smeraldo','Smoky'],['#ffbc63','#bc68ee','#55a9ff','#20c7ad','#514064']],
 ['Eyeliner',['Cat eye','Cacao','Viola elettrico','Doppia ala','Stelle'],['#20142f','#723924','#7a2fde','#111023','#32224a']],
 ['Blush',['Pesca','Petalo','Frutti rossi','Aurora','Cuoricini'],['#ff8463','#ff74a4','#ce3557','#ff94c0','#f5416e']],
 ['Orecchini',['Perle','Cerchi dorati','Gocce zaffiro','Cuori rubino','Stelle pendenti']],
 ['Collanine',['Perle','Cuore d’oro','Cristallo','Choker luna','Doppia catena']]
]
feminine.forEach(([label,names,colors],i)=>{
 const slot=23+i
 slots.push(label)
 names.forEach((name,variant)=>catalog.push({id:'jewel-'+slot+'-'+variant,slot,variant,classic:true,detail:true,feminine:true,name,color:colors?.[variant],price:0}))
})

export function purchasedDyes(owned,g){
 return catalog.filter(x=>x.g===g&&x.slot===1&&!x.winter&&!x.wheel&&!x.level&&owned.includes(x.id))
}

export const hunterEffects=['Aura selvaggia','Scarica elettrica','Eclissi scarlatta','Illusione rosa']
export const hunterParts=['Viso','Capelli','Busto','Effetti']
slots.push(...hunterParts)
export const hunters=['Gon','Killua','Kurapika','Hisoka'].flatMap((name,hero)=>hunterParts.map((part,piece)=>({
 id:'hunter-'+hero+'-'+piece,hunter:true,hero,piece,slot:29+piece,name:name+' · '+(piece===3?hunterEffects[hero]:part),price:[150,200,175,100][piece]
})))
catalog.push(...hunters)

export const kittySets=['Classica','Fragolina','Lunare'],kittyParts=['Viso','Testa','Busto','Effetto']
slots[29]='Viso speciale'
slots[31]='Busto speciale'
slots[32]='Effetto speciale'
slots.push('Fiocco / Tiara')
export const kitties=kittySets.flatMap((name,hero)=>kittyParts.map((part,piece)=>({
 id:'kitty-'+hero+'-'+piece,kitty:true,hero,piece,slot:[29,33,31,32][piece],name:'Hello Kitty · '+name+' · '+part,price:[150,125,175,100][piece]
})))
catalog.push(...kitties)

export const heroSets=['He-Man','Skeletor','Teela']
export const heroes=heroSets.flatMap((name,hero)=>kittyParts.map((part,piece)=>({
 id:'eternia-'+hero+'-'+piece,eternia:true,hero,piece,slot:29+piece,name:name+' · '+part,price:[150,125,175,100][piece]
})))
slots[30]='Testa speciale'
catalog.push(...heroes)

export const ebrelin=['Viso','Cappello','Busto'].map((part,piece)=>({
 id:'ebrelin-'+piece,ebrelin:true,hero:0,piece,slot:29+piece,name:'Ebrelin · '+part,price:[150,125,175][piece]
}))
catalog.push(...ebrelin)

export const pirateNames=['Luffy','Zoro','Nami','Sanji','Ace','Law','Shanks','Chopper','Robin','Luffy Gear 5']
export const animeNames=['Gintoki','Ichigo','Zaraki','David',...pirateNames]
export const animeParts=['Viso','Capelli','Busto','Effetto']
export const anime=animeNames.flatMap((name,hero)=>animeParts.map((part,piece)=>({
 id:'anime-'+hero+'-'+piece,anime:true,onePiece:hero>=4,legendary:hero===13,hero,piece,slot:29+piece,
 name:name+' · '+(piece===3?['Onde azzurre','Getsuga Tenshō','Energia spirituale','Sandevistan','Haki rosso','Fendenti smeraldo','Tempesta elettrica','Fiamme blu','Anello di fuoco','ROOM','Haki del Re','Fiori di ciliegio','Petali viola','Nuvole divine'][hero]:piece===1&&hero>=4?'Testa':part),
 price:[150,125,175,100][piece]
})))
catalog.push(...anime)
