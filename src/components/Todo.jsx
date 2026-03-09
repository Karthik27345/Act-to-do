const Todo = (props)=>{

const newarr = props.newarr
const setnewarr = props.setnewarr


function handledelete(deleteid){

   const temparr = newarr.filter((item)=>{
       if(item.id===deleteid){
        return false
       }

       else{
        return true}
    })


    setnewarr(temparr)


}


    return(
    
        <div className="flex justify-between">
    <p key={props.id}>{props.id}.{props.activity}</p>
    <button className="text-red-500" onClick={()=>handledelete(props.id)}>Delete</button>
</div>

    )

}


export default Todo