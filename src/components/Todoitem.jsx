import { useState } from "react"

const Todoitem = (props)=>{

    const newarr = props.newarr
    const setnewarr = props.setnewarr

    const [addarr,setaddarr] = useState("")
    const handlechange = (event)=>{

        setaddarr(event.target.value)

    }

    const addT = ()=>{
        setnewarr([...newarr,{id:newarr.length+1,activity : addarr}])
        setaddarr("")
    }

    

return(<>


<div className="flex flex-col">

<h1 className="font-medium text-2xl my-2">Manage Activities</h1>

<div>
<input type="text"  value={addarr} onChange={handlechange} placeholder="Enter Your Activity" className="border border-black px-3 py-1"></input>
<button className="bg-black text-white border border-black py-1" onClick={addT}>Add</button>
</div>
</div>

</>)


}

export default Todoitem