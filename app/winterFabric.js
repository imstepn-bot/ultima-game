// Fabric, contrast panel, piping, cuff.
const palettes=[
 {7:['#20273a','#444f68','#b1e6ff','#121828'],8:['#e9f8ff','#b72842','#fff4d0','#bb2947'],9:['#164452','#dab889','#ffdd8f','#2b6873'],15:['#243964','#7bb6dc','#90faff','#18223d'],21:['#077f85','#ffb438','#f7fcff','#093f54'],22:['#263e65','#426390','#ff973d','#141e36'],25:['#eb571c','#192642','#fff4d9','#192642'],28:['#ff793d','#152339','#b4fdff','#192942'],30:['#151c3d','#773bee','#48ffe2','#fa8338']},
 {8:['#fff5fb','#c93e83','#ffde87','#e680b3'],9:['#9060bd','#fff3ff','#ffdf9e','#f6e5ff'],14:['#654aca','#c29aff','#86fff3','#3d3087'],15:['#e4f6ff','#ad82ea','#fff','#8766cb'],21:['#3942a8','#64f5ee','#ff8ccb','#292764'],22:['#76243f','#b44262','#ffdaab','#451a35'],28:['#e7fcff','#6656bc','#ff7cab','#51448d'],30:['#423699','#ebafff','#fff2ad','#8ceeff']}
]
export const winterFabric=item=>item?.winter&&item.slot===2?palettes[item.g]?.[item.level]:null
