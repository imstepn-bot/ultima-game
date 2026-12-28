// Testa, corpo, dettagli, occhi, piedi
const palettes={
 Pig:'f59b9d ef858d ffced0 25162b 914e51',Chicken:'fff9e7 eeece1 ffa126 271e29 e3a335','Baby Chicken':'ffda46 ffc536 ff9128 38202b f88916',
 Panda:'fffdf7 252332 161522 111222 27222b',Wolf:'c6c6c6 a6a5a9 fafaf9 251c2c e3ded6',Fox:'eb702f dc5821 fff1cf 362237 482c32',
 Bee:'ffbf15 f39817 4d3025 192843 3e272e',Cat:'fff1d2 ef9e4c f5b061 3baae8 fff4de',Cow:'553530 653d35 fff4e3 130f1b 33262b',
 Sheep:'fffdf5 f4eee6 c9957b 241b24 76503a',Axolotl:'ffa4c7 ff85b6 d7388b 42264a e45b9c',Turtle:'5eac45 277b4d c6e277 173427 76ba4a',
 Frog:'86c640 7cb531 e9d374 352423 52862e',Parrot:'eb4142 c73645 fcca2f 151628 3589dd',Bat:'583c40 3b2b36 995986 ffe281 392330',
 Camel:'e2a04b cf9044 ffd181 3e252a 905231',Llama:'aa5e2e 93411e ffe0ad 382531 512d20',Sniffer:'a03c32 26764a ffd248 181029 3b2932',Armadillo:'d77664 b0544d e79878 2e1826 824438',
 Creeper:'5cb745 469e3a 95dd66 101819 203821',Enderman:'21182c 15111e 7b3989 ff65ec 13111d',Slime:'78cd4a 6bbc44 a2eb76 255b23 65ad42',
 Skeleton:'c4c0bf b1adae e7e4dc 302c35 939095',Zombie:'579342 20969f 84bb5c 142e15 483d9f',Witch:'9a8072 562477 93df58 8e33b2 291e32',
 Blaze:'ffb624 9e4713 fff06b 461c13 f28817',Ghast:'f4f3f1 e6e6e9 b4b2b5 55535b f9f7f3',Piglin:'e6a079 673927 ffd679 61332e 4e3329',
 Ravager:'605657 584848 8fc6bd 8eef92 392e32',Creaking:'534e49 3b3739 a49f89 ff992e 514338',
 'Iron Golem':'d4c8b3 b6ae97 698943 b52528 807b69','Snow Golem':'e38218 ffffff 74381c 31181b e7f1f9',
 Breeze:'978ec5 544e87 e5ecff ffed85 bdb6f0',Wither:'302e36 25232d 56515d e7f3ff 292633','Ender Dragon':'201b32 171523 988fac ee66ff 110e1d',Warden:'10343b 09232d 29c1be 49faff 081d29',
 Bogged:'667545 494830 97af68 251817 343728','Elder Guardian':'a69b81 91836b 656080 a72e46 666075',Endermite:'472f62 2e223a 9858ba e747ff 211830',
 Evoker:'868883 282227 ffd448 70b26a 221e20',Guardian:'43857e 306d62 ff8035 b43226 f97622',Hoglin:'cd805d 995838 ffe7af 251921 392523',
 Husk:'a8956c 716754 c6b791 271e19 473e2b','Magma Cube':'540e13 39070b ff5416 ffd639 9a2112',Phantom:'3f5485 233466 bfc8ce 86ff29 192947',
 'Piglin Brute':'c57a58 342428 fbc238 3d2423 291c1c',Pillager:'838284 692537 55ada7 7bd18b 34282a',Shulker:'915289 653963 e5df91 301b38 6a4069',
 Silverfish:'8f9294 6d7175 c1bfbb 191d22 474950',Stray:'758989 3f5255 9eaeae e0fbfe 2e4141',Vex:'b4d1e6 7f96b2 e0edff 304d70 567188',Vindicator:'747573 4a3f3c 2b8788 7ec1ae 195459',
 'Wither Skeleton':'302f36 212126 535059 08080b 18151f',Zoglin:'de958d b47064 92ac71 1c111c 503737','Zombie Villager':'647936 573f32 97aa4f 3a1c24 42352c'
}
export function tone(color,n){
 return '#'+color.slice(1).match(/../g).map(x=>Math.max(0,Math.min(255,parseInt(x,16)+n)).toString(16).padStart(2,'0')).join('')
}
export function palette(item){
 const colors=palettes[item.name].split(' ').map(x=>'#'+x)
 if(item.group===3)for(const i of [0,1,4])colors[i]=tone(colors[i],-14)
 if(item.index===34)colors[0]='#353286'
 return colors
}
