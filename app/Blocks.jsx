import {useState,memo} from 'react'
import {Ornament} from './Diamond'
import {catalog,creatures,visibleMobs} from './shop'
import {tone,palette} from './atlas'
import {ears,snouts,wings,villagers,bones} from './hostile'
const dark='#1a1424',white='#fffdf8'
function tile(x,y,w,h,c){return <rect x={x} y={y} width={w} height={h} fill={c}/>}
function box(x,y,w,h,c,d=6){
 return <g><path fill={tone(c,-36)} d={'M'+x+' '+y+'l'+d+' -'+d+'h'+w+'v'+h+'l-'+d+' '+d+'Z'}/><path fill={tone(c,24)} d={'M'+x+' '+y+'l'+d+' -'+d+'h'+w+'l-'+d+' '+d+'Z'}/>{tile(x,y,w,h,c)}</g>
}
const twin=el=><>{el}<g transform="translate(208 0) scale(-1 1)">{el}</g></>
function grain(item,c){
 const busy=['Creeper','Zombie','Bogged','Creaking','Husk','Zoglin','Guardian'].includes(item.name)
 return Array.from({length:busy?48:12},(_,i)=>{
 const j=(i*53+item.index*13)%108
 return <rect key={i} x={52+(j%12)*8.6667} y={32+Math.floor(j/12)*9.5} width="8.8" height="9.6" fill={tone(c,((j+i)%2?1:-1)*(busy?36:14))}/>
 })
}
function Head({item,back}){
 const n=item.name,[h,b,a,e]=palette(item),has=(...l)=>l.includes(n),skull=bones.includes(n),ill=villagers.includes(n)
 const pig=has('Pig','Piglin','Piglin Brute','Hoglin','Zoglin')
 const tall=has('Llama','Camel','Cat','Bat','Fox','Wolf')
 const side=has('Wither')?<>{twin(<>{box(5,60,44,40,h,4)}{!back&&<>{tile(10,73,11,7,e)}{tile(30,73,11,7,e)}{tile(14,86,24,5,e)}</>}</>)}</>:null
 let face
 if(n==='Creeper')face=<>{twin(tile(65,53,26,23,e))}<path fill={e} d="M92 76H116V86H128V114H116V104H92V114H80V86H92Z"/></>
 else if(n==='Warden')face=<>{tile(67,63,74,41,'#06131e')}{twin(<path fill={a} d="M56 77H70V86H80V94H67V88H56ZM77 41H88V51H77Z"/>)}{tile(87,99,34,8,a)}</>
 else if(has('Guardian','Elder Guardian'))face=<>{tile(68,53,72,48,white)}{tile(87,60,32,34,e)}{tile(93,67,20,20,dark)}{tile(105,64,10,9,white)}</>
 else if(n==='Creaking')face=<>{tile(65,48,19,18,e)}{tile(94,77,18,14,e)}{tile(121,52,21,18,e)}{twin(tile(57,88,10,28,b))}</>
 else if(n==='Shulker')face=<>{tile(52,59,104,50,dark)}{tile(70,66,68,43,a)}{twin(tile(76,84,12,9,e))}</>
 else if(n==='Enderman')face=<>{twin(<>{tile(52,71,40,12,'#edafff')}{tile(66,71,14,12,e)}{tile(54,85,32,3,'#9b33d6')}{tile(41,58,5,5,e)}</>)}</>
 else face=<>
 {has('Panda','Breeze','Stray','Bogged','Phantom','Sheep','Vex')&&tile(61,56,86,59,n==='Panda'?white:n==='Sheep'?a:b)}
 {has('Blaze','Magma Cube','Phantom','Breeze')&&tile(52,58,104,30,tone(b,-25))}
 {has('Frog')&&twin(box(56,24,30,30,h))}
 {twin(<>
 {n==='Panda'&&<path d="M56 70H64V61H87V88H77V97H56Z" fill={a}/>}
 {skull?tile(65,62,27,19,e):has('Ghast','Slime','Silverfish')?tile(67,62,15,20,e):ill?<>{tile(64,65,28,12,white)}{tile(78,65,14,12,e)}{tile(59,55,45,10,dark)}</>:<>
 {tile(61,66,26,16,has('Chicken','Baby Chicken','Ender Dragon','Blaze','Pig','Cow','Zombie','Bee','Magma Cube','Phantom')?e:white)}
 {tile(69,66,14,16,e)}
 {!has('Zombie','Husk','Blaze','Magma Cube','Phantom')&&tile(70,66,6,6,white)}
 {has('Fox','Cat','Wolf')&&tile(55,88,26,28,a)}
 </>}
 {n==='Ghast'&&<>{tile(68,82,6,25,a)}{tile(78,82,5,15,a)}</>}
 {n==='Axolotl'&&tile(58,85,25,9,a)}
 </>)}
 {skull?<>{tile(96,83,16,10,e)}{tile(72,101,64,8,e)}{twin(tile(82,96,7,18,e))}</>:ill?box(93,76,21,45,tone(h,-20),5):has('Chicken','Baby Chicken','Parrot')?<>{n==='Chicken'&&tile(92,100,24,24,'#c82f2a')}{box(79,86,47,19,n==='Parrot'?dark:a)}{tile(79,100,47,5,'#c46c17')}</>:snouts.includes(n)?<>
 {box(77,88,49,26,pig?'#e98b87':n==='Sniffer'?'#ffcd31':a,7)}
 {pig||has('Cow','Ender Dragon','Sniffer')?twin(tile(82,95,10,11,tone(h,-68))):tile(94,89,18,11,dark)}
 {has('Piglin','Hoglin','Piglin Brute','Zoglin')&&twin(box(69,92,9,23,white,3))}
 </>:n==='Snow Golem'?<path fill={e} d="M67 92H80V99H98V94H111V99H130V92H141V104H130V110H80V104H67Z"/>:tile(94,96,20,8,has('Slime','Ghast')?e:tone(h,-62))}
 </>
 return <g>
 {side}
 {wings.includes(n)&&n==='Ender Dragon'&&twin(box(63,7,13,35,a))}
 {box(52,32,104,86,h,11)}{grain(item,h)}
 {ears.includes(n)&&twin(<>{box(tall?50:39,tall?12:30,tall?24:26,tall?39:25,n==='Panda'?dark:h,5)}
 {tile(tall?55:43,tall?18:35,14,tall?24:13,pig?'#bd626b':n==='Panda'?dark:tone(h,-42))}</>)}
 {has('Cow','Ravager','Hoglin','Zoglin')&&twin(box(63,12,13,25,'#d7c6a9'))}
 {has('Axolotl','Warden','Guardian','Elder Guardian','Breeze')&&twin(<path d={n==='Warden'?'M52 63H36V42H28V17H18V9H38V25H48V44H53Z':'M52 49H31V37H21V51H34V64H15V75H34V85H22V101H34V95H52Z'} fill={a}/>)}
 {has('Chicken','Parrot')&&box(92,9,21,33,'#da2e30')}
 {n==='Witch'&&<>{box(38,39,132,11,dark)}{box(66,22,78,19,'#312836')}{box(80,10,50,13,dark)}{box(93,5,23,8,dark)}{tile(66,31,78,9,'#824aae')}{tile(99,28,13,13,a)}</>}
 {n==='Bogged'&&<>{box(116,14,22,14,'#b52e26')}{tile(52,35,67,15,'#48602d')}</>}
 {has('Creaking','Snow Golem')&&box(97,11,14,14,'#67533a')}
 {n==='Blaze'&&twin(<>{box(30,38,10,33,h)}{box(16,87,12,42,h)}</>)}
 {has('Sniffer','Turtle')&&box(51,30,105,20,'#458341')}
 {n==='Bee'&&twin(<>{tile(74,7,9,25,dark)}{tile(62,7,12,9,dark)}</>)}
 {!back&&face}
 </g>
}
function Mark({item,back}){
 const n=item.name,[h,b,a,e]=palette(item),has=(...types)=>types.includes(n)
 if(has('Pig','Wolf','Cat','Fox','Panda','Bat','Cow','Sheep','Axolotl','Llama','Camel','Baby Chicken','Chicken','Frog','Parrot','Sniffer','Polar Bear')){
  if(back)return has('Pig')?<path fill="none" stroke={a} strokeWidth="5" d="M92 150H114V134H99V142H108"/>:twin(tile(78,128,12,16,tone(b,-25)))
  if(n==='Cow')return <path d="M76 118H97V134H88V142H76ZM127 130V149H112V141H102V130ZM91 160H106V178H91Z" fill={a}/>
  return <>
  <path d="M85 120H123V150H117V164H91V150H85Z" fill={n==='Pig'||n==='Axolotl'?a:has('Panda','Bat','Wolf','Cat','Fox','Sheep','Chicken')?white:tone(h,28)}/>
  {n==='Chicken'&&tile(94,117,20,19,'#cf2733')}
  {has('Wolf','Cat','Llama')&&<>{tile(75,119,59,9,n==='Wolf'?'#d33537':'#21a694')}{tile(98,125,12,12,'#ffc946')}</>}
  {n==='Sheep'&&twin(tile(76,155,15,20,white))}
  </>
 }
 if(has('Blaze','Breeze','Ghast','Vex','Endermite','Silverfish'))return <>
 {[0,1,2].map(j=><g key={j}>{box(70+j*5,121+j*21,70-j*7,12,j===1?b:a,4)}</g>)}
 {n==='Ghast'&&twin(tile(80,140,10,40,white))}
 </>
 if(has('Zombie','Husk','Zombie Villager','Piglin','Piglin Brute','Pillager','Vindicator','Evoker','Witch','Iron Golem','Ravager'))return <>
 <path fill={h} d="M89 118H119V128H112V135H98V128H89Z"/>
 {n!=='Zombie'&&<>{tile(75,153,59,10,dark)}{tile(95,152,18,12,a)}</>}
 {n==='Piglin Brute'&&<path d="M75 143H90V130H100V119H115V134H103V147H90V155H75Z" fill={a}/>}
 {n==='Iron Golem'&&<path d="M120 120H130V144H118V168H109V141H120Z" fill={a}/>}
 {n==='Zombie'&&<path d="M76 164H86V155H98V168H117V161H133V180H76Z" fill="#227884"/>}
 </>
 if(n==='Slime')return <>{tile(84,123,40,43,'#407c3766')}{tile(90,128,10,10,'#eeffc277')}</>
 if(n==='Enderman')return <>{tile(84,141,7,7,a)}{tile(113,131,5,5,e)}{tile(97,161,7,7,e)}</>
 if(has('Guardian','Elder Guardian','Creaking','Phantom','Ender Dragon','Zoglin','Hoglin'))return twin(<><path d="M76 122H95V134H104V144H87V136H76Z" fill={a}/>{tile(75,155,12,23,tone(b,-30))}</>)
 return <>{tile(91,119,26,51,tone(b,12))}{tile(76,162,58,8,tone(b,-34))}{tile(99,129,10,10,a)}{tile(99,146,10,10,a)}</>
}
function Feet({item}){
 const [h,b,a,,foot]=palette(item),n=item.name
 if(['Chicken','Baby Chicken','Parrot'].includes(n))return twin(<>{box(83,175,10,32,foot,3)}{box(72,203,26,11,foot,4)}</>)
 if(['Skeleton','Wither Skeleton','Stray','Enderman','Wither','Creaking'].includes(n))return twin(<>{box(83,174,14,39,foot,4)}{tile(83,189,14,6,h)}</>)
 if(['Blaze','Breeze','Vex','Phantom'].includes(n))return <>{box(78,180,51,9,a)}{box(92,201,23,9,b,4)}</>
 if(['Slime','Magma Cube','Shulker'].includes(n))return box(74,180,61,29,foot,7)
 if(n==='Ghast')return twin(<>{box(74,177,9,38,foot,4)}{box(92,177,9,23,h,4)}</>)
 return twin(<>{box(76,175,27,39,foot)}{tile(76,201,27,12,tone(foot,-28))}{tile(76,176,27,13,n==='Zombie'?foot:h)}{n==='Creeper'&&box(66,195,33,20,b,5)}{n==='Warden'&&tile(76,191,25,5,a)}</>)
}
function Body({body,arms,legs,back}){
 const [h,b,a]=palette(body),[skin,sleeve,trim]=palette(arms),[,,accent,,foot]=palette(legs)
 const n=body.name,slim=['Enderman','Skeleton','Wither Skeleton','Creaking'].includes(arms.name)
 return <g>
 {wings.includes(n)&&twin(<path d="M84 135L45 96H4V142H24V160H48V175H75Z" fill={n==='Bee'?'#d4f9ff':a} stroke={b} strokeWidth="6"/>)}
 <Feet item={legs}/>
 {box(75,116,59,64,b,8)}
 {n==='Bee'||n==='Magma Cube'?[128,148,168].map(y=><rect key={y} x="75" y={y} width="59" height="9" fill={a}/>):n==='Turtle'||n==='Armadillo'||n==='Shulker'?box(82,125,43,43,a):n==='Creeper'?<>{tile(75,133,18,20,a)}{tile(93,152,19,15,h)}{tile(115,120,18,23,tone(h,-50))}</>:bones.includes(n)||n==='Warden'?twin(<path d="M76 126H97V134H77V143H101V150H79V159H95V166H76Z" fill={a}/>):<Mark item={body} back={back}/>}
 {twin(<>{box(slim?58:47,122,slim?15:25,57,sleeve,5)}
 {tile(slim?58:47,140,slim?15:25,8,trim)}{box(slim?58:47,164,slim?15:25,17,skin,4)}</>)}
 </g>
}
const Model=memo(function Model({ornament,item,back=false,playing=false}){
 return <g className="mobFigure" aria-label={item.name} transform={back?'translate(6 -7) scale(.92)':playing?'translate(4 -4) scale(.97)':item.index===2?'translate(28 43) scale(.74)':undefined} stroke="none" style={{filter:'drop-shadow(0 3px 2px #10071f55)'}}>
 <Body body={item} arms={item} legs={item} back={back}/>
 <g className="mobNod"><Head item={item} back={back}/><Ornament item={ornament} back={back}/></g>

 </g>
})
export function BlockHands({item,count,back=false}){
 const [skin,sleeve]=palette(item)
 const offset=back?0:Math.min(16,Math.max(0,count-1)*4)
 return <g stroke="none" className="blockGrip">{[0,1].map(side=><g key={side} transform={side?'translate(220 0) scale(-1 1)':''}>
 {back?<g>{box(37,130,31,24,sleeve,4)}{box(26,118,22,22,skin,4)}{tile(30,113,7,9,skin)}{tile(40,114,6,9,skin)}</g>:<g transform={'translate('+(-offset)+' 0)'}>
 {box(60,166,15,28,sleeve,4)}{box(60,181,25,18,sleeve,4)}{box(77,169,22,24,skin,4)}
 {box(75,163,10,14,skin,3)}
 {[0,1,2].map(j=><g key={j}>{tile(88,169+j*7,16-j*2,7,tone(skin,-30))}{tile(88,169+j*7,15-j*2,5,tone(skin,18))}</g>)}
 </g>}</g>)}</g>
}
export default Model
export function CreatureShop({w,send,gender,busy,B,owned,O,group,W,customize}){
 const [side,S]=useState(0)
 const ornament=catalog.find(x=>x.id===w.gear[gender+'-12'])
 const active=creatures.find(x=>x.id===w.gear[gender+'-4'])
 const [search,Q]=useState('')
 const query=search.trim().toLowerCase()
 const unique=visibleMobs(w.owned,active?.id)
 const shown=unique.filter(x=>(query?x.name.toLowerCase().includes(query):group===0||x.group===group-1)&&(!owned||w.owned.includes(x.id)))
 return <div className="bestiary">
 <div className="mobMaker">
 {active&&<svg viewBox="0 0 220 222"><Model ornament={ornament} item={active} back={side===2} playing={side===1}/>{side===1&&[-2,-1,0,1,2].map(i=><g key={i} transform={'rotate('+i*13+' 110 223)'}><rect x="85" y="129" width="50" height="72" rx="5" fill="#481883" stroke="white" strokeWidth="3"/></g>)}</svg>}
 <div><b>{active?'Skin al tavolo':'Scegli una skin'}</b>
 {active&&<><div className="angleTabs">{['Fronte','Al tavolo','Retro'].map((l,i)=><button key={i} aria-pressed={i===side} onClick={()=>S(i)}>{l}</button>)}</div><small>{active.name} · {ornament?.name||'Nessun accessorio'}</small><button onClick={customize}>Accessori testa</button><button disabled={busy} onClick={()=>{send('remove',{item:active.id})}}>Rimuovi skin</button></>}
 </div></div>
 <div className="filters">{['Tutte','Animali','Mostri','Boss','Mob ostili'].map((l,i)=><button key={i} aria-pressed={!query&&i===group} onClick={()=>{Q('');W(i)}}>{l}</button>)}</div>
 <input type="search" aria-label="Cerca skin" placeholder={`Cerca tra le ${unique.length} skin…`} value={search} onChange={e=>Q(e.target.value)}/>
 <label><input type="checkbox" checked={owned} onChange={()=>O(!owned)}/> Solo skin possedute</label>
 <small>Ogni skin è intera. Puoi aggiungere un accessorio sulla testa.</small>
 {!shown.length&&<p>Nessuna skin trovata.</p>}
 <div className="goods">{shown.map(x=>{
 const has=w.owned.includes(x.id),on=active?.id===x.id
 return <div key={x.id} data-tier={x.price>=500?"Epico":x.price>=250?"Raro":"Comune"} style={{'--tint':['#66d47c','#946aff','#fd8b41','#db535b'][x.group]}}>
 <svg className="toon" viewBox="0 0 220 222"><Model ornament={ornament} item={x}/></svg><b>{x.name}</b>{query&&<small>{['Animali','Mostri','Boss','Mob ostili'][x.group]}</small>}
 <button disabled={on||busy||(!has&&w.coins<x.price)} onClick={async()=>{B(true);try{await send(has?'equip':'buy',{item:x.id})}finally{B(false)}}}>{on?'✓ Attiva':has?'Indossa':(w.coins<x.price?'🔒 ':'Compra ')+x.price+' 🪙'}</button></div>
 })}</div></div>
}
