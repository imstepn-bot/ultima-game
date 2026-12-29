// Pick a single rhythm for mixed outfits, keeping both layers of hair in phase.
export function skinMotion(face,hair,head,body,effect){
 const item=face||hair||head||body||effect
 return item?'skinMotion '+(item.kitty?'bowMotion':item.eternia?'powerMotion':'hunterMotion')+' beat'+item.hero:undefined
}
