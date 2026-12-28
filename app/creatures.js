// Posizioni stabili per gli acquisti già salvati.
export const species=[
 'Pig','Chicken','Baby Chicken','Panda','Wolf','Fox','Bee','Cat','Cow','Sheep','Axolotl','Turtle','Frog','Parrot','Bat','Camel','Llama','Sniffer','Armadillo',
 'Creeper','Enderman','Slime','Skeleton','Zombie','Witch','Blaze','Ghast','Piglin','Ravager','Creaking','Iron Golem','Snow Golem','Breeze',
 'Wither','Ender Dragon','Warden',
 'Blaze','Bogged','Breeze','Creaking','Creeper','Elder Guardian','Endermite','Evoker','Ghast','Guardian','Hoglin','Husk','Magma Cube','Phantom','Piglin Brute','Pillager','Ravager','Shulker','Silverfish','Skeleton','Slime','Stray','Vex','Vindicator','Warden','Witch','Wither Skeleton','Zoglin','Zombie','Zombie Villager','Ender Dragon','Wither'
]
export const pieces=['Testa','Busto','Braccia','Gambe']
export function partIds(gear,g){
 const head=gear[g+'-4']
 return pieces.map((_,i)=>head&&(gear[g+'-'+(4+i)]||head))
}
export function wear(gear,g,id,part=-1){
 const ids=partIds(gear,g)
 const updated={...gear}
 for(let i=0;i<4;i++){
  const k=g+'-'+(4+i)
  if(!id)delete updated[k]
  else updated[k]=part<0||part===i?id:ids[i]||id
 }
 return updated
}
