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
