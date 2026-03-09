import Todoitem from "./Todoitem"
import Todolist from "./Todolist"
import { useState } from "react"

const Todocontainer = ()=>{

     const[newarr,setnewarr] = useState([
{
    id:1,
    activity:"Wake up at 6"
},

{
    id:2,
    activity:"Take a Bath"
},


{
    id:3,
    activity:"Go for a Walk"
}
,
{
    id:4,
    activity:"Go for a Jog"
}

  ])

    return(
<>

<div className="flex flex-wrap gap-7">
<Todoitem newarr={newarr} setnewarr={setnewarr}/>
    <Todolist newarr={newarr} setnewarr={setnewarr}/>

    </div>

</>


    )

    

}

export default Todocontainer