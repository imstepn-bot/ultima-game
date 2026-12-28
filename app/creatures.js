// Posizioni stabili per gli acquisti già salvati.
export const species=[
 'Pig','Chicken','Baby Chicken','Panda','Wolf','Fox','Bee','Cat','Cow','Sheep','Axolotl','Turtle','Frog','Parrot','Bat','Camel','Llama','Sniffer','Armadillo',
 'Creeper','Enderman','Slime','Skeleton','Zombie','Witch','Blaze','Ghast','Piglin','Ravager','Creaking','Iron Golem','Snow Golem','Breeze',
 'Wither','Ender Dragon','Warden',
 'Blaze','Bogged','Breeze','Creaking','Creeper','Elder Guardian','Endermite','Evoker','Ghast','Guardian','Hoglin','Husk','Magma Cube','Phantom','Piglin Brute','Pillager','Ravager','Shulker','Silverfish','Skeleton','Slime','Stray','Vex','Vindicator','Warden','Witch','Wither Skeleton','Zoglin','Zombie','Zombie Villager','Ender Dragon','Wither'
]
export function wear(gear,g,id){
 const next={...gear}
 for(let i=4;i<=7;i++)delete next[g+'-'+i]
 if(id)next[g+'-4']=id
 return next
}
