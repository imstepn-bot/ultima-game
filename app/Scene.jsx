'use client'
import {useEffect,useRef} from 'react'
import Player from './Player'


import * as T from 'three'
export const colors=['#fc365e','#267cff','#ffb900','#06c796','#9954ff','#161033']
export function art(c,v){
let a=document.createElement('canvas');a.width=360;a.height=506
let g=a.getContext('2d')
function box(d,col){g.fillStyle=col;g.beginPath();g.roundRect(d,d,360-d*2,506-d*2,32);g.fill()}
box(0,'#fff');box(12,colors[c])
g.translate(180,253)
const mark=({S:'⊘',R:'⇄','★':'◉'})[v]||v
if(c!==5){g.fillStyle='#fffc';g.beginPath();g.roundRect(-148,-155,296,310,64);g.fill()}
if(c===5&&v!=='✦'){
for(let i=0;i<5;i++){g.beginPath();g.moveTo(0,0);g.arc(0,0,142,i*2*Math.PI/5,(i+1)*2*Math.PI/5);g.fillStyle=colors[i];g.fill()}
if(v.startsWith('+')){g.beginPath();g.arc(0,0,107,0,7);g.fillStyle='#120925';g.fill()}}
g.textAlign='center';g.textBaseline='middle'
for(let [x,y,s] of [[0,0,222],[-113,-195,65],[113,195,65]]){
if(!x&&v==='★')continue
g.font='italic 1000 '+(mark.length===3?s*.43:mark.length>1?s*.6:s)+'px Arial'
g.lineWidth=x?3:8;g.strokeStyle='#1f103e';g.strokeText(mark,x,y+5)
g.fillStyle=x||c===5?'white':colors[c];g.fillText(mark,x,y)
if(!x&&['6','9'].includes(v))g.fillRect(-40,102,90,9)}
if(v==='✦'){g.strokeStyle='#bf86ff';g.lineWidth=7;g.beginPath();g.ellipse(0,0,104,181,.52,0,7);g.stroke()}
return a}
export default function Scene({players=[],seated=false}){
let ref=useRef(),n=players.length
useEffect(()=>{
let el=ref.current,renderer
try{renderer=new T.WebGLRenderer({alpha:true,antialias:true})}catch{
if(!n){['R','7','+2'].forEach((v,i)=>{let canvas=art([1,0,2][i],v);canvas.style.cssText='position:absolute;height:70%;left:'+(27+23*i)+'%;top:'+(i===1?4:17)+'%;transform:translateX(-50%) rotate('+((i-1)*23)+'deg);filter:drop-shadow(0 10px 12px #16003299);z-index:'+(i===1?1:0);el.append(canvas)})}
else el.classList.add('felt')
return ()=>el.replaceChildren()}
let scene=new T.Scene(),cam=new T.OrthographicCamera(-6,6,5,-5,.1,80)
cam.position.z=20;renderer.setPixelRatio(Math.min(2,devicePixelRatio));el.append(renderer.domElement)
function mesh(parent,geo,color,x,y,z){let obj=new T.Mesh(geo,new T.MeshStandardMaterial({color,roughness:.48}));parent.add(obj);obj.position.set(x,y,z);return obj}
function ball(group,color,x,y,z,w,h=w,d=w){let o=mesh(group,new T.SphereGeometry(1,32,20),color,x,y,z);o.scale.set(w,h,d);return o}
let light=new T.DirectionalLight(0xffe6ff,2.2);light.position.set(-4,7,9);scene.add(light,new T.HemisphereLight(0xffffff,0xefbcff,1.8))
let faces=[],cards=[]
function card(parent,c,v,x,y,z,scale,rot){
let a=art(c,v),map=new T.CanvasTexture(a);map.colorSpace=T.SRGBColorSpace
let o=mesh(parent,new T.BoxGeometry(2.6,3.65,.055),0xffffff,x,y,z)
let front=new T.MeshBasicMaterial({map,transparent:true,alphaTest:.5})
o.material=[o.material,o.material,o.material,o.material,front,front];o.scale.setScalar(scale);o.rotation.z=rot;return o}
if(!n){
for(let i=0;i<3;i++)cards.push(card(scene,[1,0,2][i],['R','7','+2'][i],(i-1)*2.42,i===1?.7:.06,i===1?2:0,1.37,(1-i)*.42))
for(let j of [-1,1]){let ring=mesh(scene,new T.TorusGeometry(5.45,.026,10,140),0xc7a3ff,0,0,-1);ring.rotation.set(1.24,0,j*.22,'ZXY')}
for(let i=0;i<15;i++)ball(scene,[0xffbd36,0xfb87ff,0x68edff][i%3],5.3*Math.cos(i*4),3.7*Math.sin(i*4),1,.055+i%4*.042)
}else{
for(let [z,w,h,c] of [[-4,5.75,3.42,0x1e094a],[-3,5.72,3.22,0x9d58ff],[-2,5.62,3.15,0x481194],[-1,5.34,2.97,0xe29cff],[0,5.29,2.92,0x702ada]]){
let table=mesh(scene,new T.CylinderGeometry(1,1,.25,128),c,0,-.44,z);table.rotation.x=Math.PI/2;table.scale.set(w*.86,1,h*1.14)}
for(let j=0;j<2;j++){
let ring=mesh(scene,new T.TorusGeometry(2.15,.048,10,70,1.05),0xc484ff,0,-.44,.2)
ring.scale.y=.82;ring.rotation.z=.25+j*Math.PI
let tip=mesh(scene,new T.ConeGeometry(.17,.43,20),0xc484ff,(j?-1:1)*2.1,-.44+(j?-1:1)*.52,.23);tip.rotation.z=.25+j*Math.PI+Math.PI
}}
function resize(){let w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;renderer.setSize(w,h);cam.top=n?5.4:Math.max(4.6,6*h/w);cam.bottom=-cam.top;cam.updateProjectionMatrix()}
let obs=new ResizeObserver(resize);obs.observe(el);resize()
let id
function loop(t){id=requestAnimationFrame(loop);cards.forEach((o,i)=>{o.rotation.y=.18*Math.sin(t*.001+i);o.position.y=(i===1?.7:.06)+.13*Math.sin(t*.002+i)});faces.forEach((o,i)=>o.rotation.z=.036*Math.sin(i+t*.002));renderer.render(scene,cam)}
loop(0)
return ()=>{cancelAnimationFrame(id);obs.disconnect();scene.traverse(o=>{o.geometry?.dispose();if(o.material)[o.material].flat().forEach(m=>{m.map?.dispose();m.dispose()})});renderer.dispose();el.replaceChildren()}
},[n,JSON.stringify(players.map(x=>x.avatar))])
return <><div className="scene" ref={ref}/>{players.map((x,j)=>{if(!j&&seated)return null;let a=j*2*Math.PI/n;return <div key={j} className="actor" style={{left:j?50-(n>5?42:39)*Math.sin(a)+'%':'10%',top:j?(n>5?49+27*Math.cos(a):52+29*Math.cos(a))+'%':'84%'}}><Player count={x.count} index={j} avatar={x.avatar}/></div>})}</>}
