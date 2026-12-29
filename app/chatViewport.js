// Fixed elements use the layout viewport. A phone keyboard can shrink just
// the visual viewport, so move only the chat and its toggle above the keyboard.
export function followChat(panel,win){
 const view=win.visualViewport
 const root=panel.parentElement
 const mobile=win.matchMedia('(max-width:900px)')
 const clear=()=>{
  root.style.removeProperty('--chat-inset')
  root.style.removeProperty('--chat-height')
 }
 function sync(){
  if(!mobile.matches||!view||Math.abs(view.scale-1)>.02){clear();return}
  const gap=Math.max(0,win.document.documentElement.clientHeight-view.height-view.offsetTop)
  root.style.setProperty('--chat-inset',Math.round(gap)+'px')
  root.style.setProperty('--chat-height',Math.floor(view.height)+'px')
 }
 sync()
 view?.addEventListener('resize',sync)
 view?.addEventListener('scroll',sync)
 win.addEventListener('resize',sync)
 return ()=>{
  view?.removeEventListener('resize',sync)
  view?.removeEventListener('scroll',sync)
  win.removeEventListener('resize',sync)
  clear()
 }
}
