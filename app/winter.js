const names=[
 'Polar Fade|Blue Hawk|Steel Back|Blackout|Ranger|Fang|Black Ice · Pelle|Snowman Club|Cappotto Artico|Wolf Eyes|Blizzard|Howl|Iron Jarl|Frost Arm|Frost Warden|Halfpipe|Static|Rider|Studio Bass|Drop In|Slalom Pro|Summit|Arctic Wolf|Glacier Specs|Switch|Grind|Turbo|Off Piste|Fire Lens|King of Park',
 'Ice Blue|Snow White|Silver Frost|Polar|Pompon|Aurora|Stella|Miss Snow|Cappotto Aurora|Crystal Eyes|Snowfall|Crystals|Ice Crown|Borealis|Snow Legend|Icy Blonde|Glacier Blue|Alpine|Lunar Beats|Summit|Glacier Ride|Pelle Bordeaux|Aurora Bow|Slalom|Basco Paris|Powder|Ice Trail|Avalanche|Rose Glass|Snowboard Champion'
]
const slots=[
 [3,3,3,0,0,0,2,2,2,13,14,14,0,16,2,3,3,0,0,0,2,2,0,0,2,14,14,2,0,2],
 [1,1,1,0,0,0,0,2,2,13,14,14,0,2,2,1,1,0,0,0,2,2,0,0,0,14,14,2,0,2]
]
export const winter=names.flatMap((line,g)=>line.split('|').map((name,i)=>{
 const level=i+1,slot=slots[g][i]
 const tint=(g?['#8ad6ff','#fffcff','#b3b6d7']:['#e1efff','#124eb6','#aab8ca'])[i]||({16:'#f6d69d',17:g?'#008fdf':'#261d2a'})[level]
 return {id:'winter27-'+g+'-'+level,name,g,slot,level,winter:true,variant:slot===3?({1:2,2:4,3:5,16:0,17:3})[level]:0,color:tint||(g?'#a993ef':level>15?'#ff741b':'#36587d')}
}))
export const knit=[0,1].map(g=>({id:'lime-knit-'+g,g,name:'Natale alpino',wheel:true,slot:2,color:'#ba193b',variant:0}))
export const masks=[0,1].map(g=>({id:'grinch-mask-'+g,g,name:'Maschera del Grinch',wheel:true,slot:0,color:'#85bf36',variant:0}))
export const holidaySet=[...knit,...masks]
for(const g of [0,1])winter.push({id:'summit-crown-'+g,g,name:g?'Tiara Aurora':'Corona delle Vette',winter:true,level:30,slot:0,variant:0,color:g?'#a6eeff':'#ffce57'})
