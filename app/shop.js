import {full} from "./look.js"
export const slots=['Accessori','Capelli','Abiti']
export const catalog=[
 ['Visore laser','Orecchie cyber',100,'#36f5ff'],
 ['Corna di lava','Diadema lunare',280,'#ffa446'],
 ['Blu glaciale','Rosa confetto',120,'#46bcff','#ff67c2'],
 ['Fuoco vivo','Orchidea',210,'#ff5428','#bc50ff'],
 ['Cobalto','Smeraldo',160,'#2546c7','#009784'],
 ['Oro solare','Bordeaux reale',420,'#efa41c','#a61755']
].flatMap(([m,f,price,c,d],i)=>[m,f].map((name,g)=>({id:'v1-'+g+'-'+i,g,name,price,color:g&&d?d:c,slot:Math.floor(i/2),variant:i%2})))
export function dress(avatar,gear={}){
 avatar=full(avatar)
 const g=avatar[4]||0
 return [...avatar.slice(0,10),...slots.map((_,i)=>gear[g+'-'+i]||null)]
}
export function equipped(avatar,i){return catalog.find(x=>x.id===avatar?.[10+i]&&x.slot===i&&x.g===avatar[4])}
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
 ['Rame intenso','Pesca dorata',150,'#cb5027','#ffab79'],
 ['Bosco notturno','Malva',180,'#136350','#986098'],
 ['Argento lunare','Platino rosa',260,'#dae9ff','#ffe0ec'],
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
