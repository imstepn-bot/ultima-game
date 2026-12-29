import {useEffect,useState} from 'react'
export function useClock(offset=0){
 const [now,set]=useState(Date.now)
 useEffect(()=>{
  const tick=()=>set(Date.now())
  tick()
  const timer=setInterval(tick,1000)
  document.addEventListener('visibilitychange',tick)
  return ()=>{clearInterval(timer);document.removeEventListener('visibilitychange',tick)}
 },[])
 return now+offset
}
