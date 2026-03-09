import { useState } from "react"
import { Link } from "react-router-dom" 
import { useNavigate } from "react-router-dom"
 
 const Login = (props)=>{


  const[eusername,seteusername] = useState("")
  const[epassword,setpassword] = useState("")

  const[pname,setpname] = useState(true)

  const rname = props.rname
  const setrname = props.setrname
   const navigate = useNavigate()



const username=(evt)=>{

 seteusername(evt.target.value)

}

const password = (evt)=>{
  setpassword(evt.target.value)
}

const login = ()=>{

    let userfound = false


    rname.forEach((item)=>{
        if(item.username===eusername && item.password===epassword){
console.log(rname)
            console.log("Login Succesful")
            userfound = true

            navigate("/actodo",{state:{user:eusername}})

        }

    })

    if(userfound===false){
        console.log("Login failed")
        setpname(false)
    }


}



    return (
        <div className="bg-black p-10">
            <div className="bg-white p-10 border rounded-md">
                <h1 className="font-medium text-2xl">Hey Hi!</h1>

                {pname? <p>I help you managed you activities after you login:)</p>: <p className="text-red-400">Please Signup before you Login</p>}
          

<div>
                <input type="text"  placeholder="username" className="border my-2 rounded-md p-2" onChange={username}  />

                </div>

                <div>

                  <input type="text"  placeholder="password" className="border my-2 rounded-md p-2" onChange={password} />

                  </div>


                  <button className="bg-[#BDB4EA] p-2" onClick={login}>Login</button>

                  <p>Don't have a account? <Link to={"/signup"} className="underline">Signup</Link></p>



            </div>

        </div>
    )

}

export default Login