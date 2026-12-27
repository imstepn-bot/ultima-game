import {useEffect,useState} from 'react'
import {validName,nameHint} from '../account/rename'
async function request(action,name,previous,signal){
 const res=await fetch('/account',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,name,previous}),signal})
 return res.json()
}
export default function Username({name,onChange,busy}){
 const [edit,E]=useState(false),[value,V]=useState(name),[checked,C]=useState(''),[msg,M]=useState(''),[saving,S]=useState(false)
 useEffect(()=>{
  if(!edit||value===name||!validName(value))return
  const controller=new AbortController()
  const t=setTimeout(async()=>{
   try{
    const r=await request('checkName',value,name,controller.signal)
    if(controller.signal.aborted)return
    if(r.available){C(value);M('✓ Nome disponibile')}
    else M(r.error||'Nome già utilizzato')
   }catch{if(!controller.signal.aborted)M('Verifica non riuscita. Riprova.')}
  },350)
  return ()=>{clearTimeout(t);controller.abort()}
 },[edit,value,name])
 async function apply(){
  if(saving||checked!==value)return
  S(true)
  try{
   const r=await request('rename',value,name)
   if(r.error){C('');M(r.error);return}
   onChange(r.name);E(false);M('Nome aggiornato. Al prossimo accesso usa '+r.name+'.')
  }catch{M('Salvataggio non confermato. Ricarica il profilo.')}
  finally{S(false)}
 }
 return <div className="usernameBox">
 <div className="row"><h2>{name}</h2><button type="button" disabled={saving||busy} onClick={()=>{V(name);C('');M('');E(!edit)}}>{edit?'Annulla':'Cambia nome'}</button></div>
 {edit&&<><label htmlFor="newName">Nuovo nome utente</label><div className="row">
 <input id="newName" autoFocus autoComplete="off" disabled={saving} value={value} maxLength={16} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();if(!busy)apply()}}} onChange={e=>{V(e.target.value);C('');M('')}}/>
 <button type="button" disabled={busy||saving||checked!==value||!value} onClick={apply}>{saving?'Salvo…':'Conferma'}</button></div></>}
 <div role="status" className={checked===value||!edit?'ok':''}>{edit?(value===name?'Scegli un nome diverso':!validName(value)?nameHint:msg||'Verifico disponibilità…'):msg}</div>
 {edit&&<small>Account, amici e progressi restano gli stessi. Il vecchio nome torna disponibile.</small>}
 </div>
}
