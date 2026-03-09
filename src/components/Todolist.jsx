
import Todo from "./Todo"
const Todolist = (props)=>{

    const newarr = props.newarr
    const setnewarr = props.setnewarr


    return(<>

<div className="bg-[#BDB4EA] flex-grow p-5">
    <h1 className="text-2xl font-medium">Today's Activity</h1>
    {newarr.length===0?<p>You haven't added anything yet</p>:""}

  {
    newarr.map((item)=>{
        return(
        <Todo id={item.id} activity={item.activity} newarr={newarr} setnewarr={setnewarr}/> 
        )
})
  }


    </div>
    </>)
}

export default Todolist