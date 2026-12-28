import {species} from './creatures.js'
import {full,styles} from "./look.js"
export const slots=['Accessori','Tinte','Abiti','Tagli','Skin',null,null,null,'Casco','Corazza',null,'Occhiali','Testa skin']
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
export const relics=[
 [1,'Onda ionica','Velo polare','#083a91','#30ffef'],
 [2,'Pilota Nova','Pilota Vega','#27375d','#5affd6'],
 [0,'Visore Pulsar','Maschera Lyra','#24f2fe','#be68ff'],
 [1,'Eruzione','Alba cosmica','#7c115f','#ffca41'],
 [2,'Ronin solare','Sacerdotessa solare','#8b1238','#ffce50'],
 [0,'Corna di ossidiana','Ali di zaffiro','#8366ff','#80efff'],
 [2,'Mantello del vuoto','Abito della nebulosa','#311556','#e782ff'],
 [0,'Sovrano dell’eclissi','Regina dell’eclissi','#ffd664','#fff5a8'],
 [1,'Veleno stellare','Giada lunare','#143c2b','#a1ff39'],
 [0,'Lenti di plasma','Occhi di cometa','#6c1496','#ff55f4'],
 [2,'Guardia glaciale','Rosa di ghiaccio','#124571','#8cefff'],
 [0,'Elmo di Marte','Tiara di Marte','#a63226','#ffb478'],
 [1,'Tempesta di sabbia','Miele siderale','#8f4212','#fff083'],
 [2,'Corsaro astrale','Ammiraglia astrale','#222138','#ffcf59'],
 [0,'Lupo spettrale','Volpe artica','#477488','#c5f8ff'],
 [1,'Marea oscura','Corallo profondo','#182d54','#fe686b'],
 [2,'Cavaliere di giada','Oracolo di giada','#125344','#73ffbe'],
 [0,'Maschera del caos','Maschera di Venere','#7c1157','#ffc8eb'],
 [2,'Falco di rame','Fenice di rame','#652d24','#ffa657'],
 [0,'Drago siderale','Drago di ametista','#492991','#ffa0ff'],
 [1,'Singolarità','Vortice boreale','#100e32','#17fbd2'],
 [2,'Sentinella rossa','Valchiria cremisi','#7d123b','#ff6585'],
 [0,'Aureola magnetica','Anelli di Saturno','#3567a6','#a2edff'],
 [2,'Comandante solare','Duchessa solare','#55234d','#ffec7c'],
 [0,'Chimera dorata','Chimera di perla','#6b3428','#ffd152'],
 [1,'Polvere di quasar','Seta di Andromeda','#44199b','#ffe3e3'],
 [2,'Spettro quantico','Danza quantica','#112e56','#62f8ff'],
 [0,'Diadema del tempo','Corona del tempo','#161951','#eae5ff'],
 [2,'Imperatore cosmico','Imperatrice cosmica','#321255','#ffe074'],
 [0,'Titano della supernova','Dea della supernova','#e44159','#fff19a']
].flatMap(([slot,m,f,color,accent],i)=>[m,f].map((name,g)=>({id:'s1-'+g+'-'+i,g,name,slot,color,accent,level:i+1,variant:20+i})))
export const creatures=species.map((name,index)=>{
 const group=index<19?0:index<33?1:index<36?2:3
 return {name,group,index,id:'mob-'+index,price:[180,350,700,index>=66?700:400][group],slot:4,creature:true}
})
export const equipment=[
 ['helmet','Diamond Helmet',8,350],['armor','Diamond Chestplate',9,500],
 ['glasses','Pixel Glasses',11,150]
].map(([kind,name,slot,price])=>({id:'mc-'+kind,kind,name,slot,price,mc:true,headOnly:slot===8||slot===11}))
export function fits(x,g,i){
 if(x.creature)return i===4
 if(x.classic)return i===12
 if(i===12)return !!x.headOnly||x.slot===0&&x.g===g
 return x.slot===i&&(x.mc||x.g===g)
}
export function putOn(gear,g,item,mob){
 const next={...gear}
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
catalog.push(...creatures,...classics,...equipment,...relics)
