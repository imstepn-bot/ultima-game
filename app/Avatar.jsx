import Player from './Player'
import {full,backgrounds} from './look'
export default function Avatar({value}){
const v=full(value)
return <span className="portrait" role="img" aria-label="Avatar" style={{backgroundColor:backgrounds[v[8]]}}><Player avatar={v} portrait/></span>}
