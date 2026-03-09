const Card = (props)=>{


    return(<>
<div style={{backgroundColor:props.bgcolor}} 
className="border rounded-md flex-grow py-5 px-10 text-center">

    <h1 className="text-2xl font-medium">{props.title}</h1>
    <p>{props.subtitle}</p>

   
    </div>
    </>)


}

export default Card