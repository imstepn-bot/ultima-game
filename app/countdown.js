const midnightHour=new Intl.DateTimeFormat('it-IT',{timeZone:'Europe/Rome',hour:'2-digit',hourCycle:'h23'})
export function nextMidnight(day){
 const utc=Date.parse(day+'T00:00:00Z')+86400000
 // At 00 UTC Rome is still on the same offset as at local midnight.
 return utc-Number(midnightHour.format(utc))*3600000
}
export const winterDeadline=nextMidnight('2027-01-31')
const two=n=>String(n).padStart(2,'0')
export function remainingWinter(now){
 const minutes=Math.max(0,Math.ceil((winterDeadline-now)/60000))
 return Math.floor(minutes/1440)+'g '+two(Math.floor(minutes/60)%24)+'h '+two(minutes%60)+'m'
}
export function remainingSpin(seconds){
 return [Math.floor(seconds/3600),Math.floor(seconds/60)%60,seconds%60].map(two).join(':')
}
