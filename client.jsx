import {createRoot} from 'react-dom/client'
import Game from './app/page'
import Profile from './app/profilo/page'
import '@fontsource-variable/nunito'
import './app/globals.css'
createRoot(document.querySelector('#game')).render(location.pathname.startsWith('/profilo')?<Profile/>:<Game/>)
