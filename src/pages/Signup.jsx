import { Link } from "react-router-dom"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

const Signup = (props)=>{

 const[eusername,seteusername] = useState("")
  const[epassword,setpassword] = useState("")


  const rname = props.rname
  const setrname = props.setrname

const navigate = useNavigate()



const username=(evt)=>{

 seteusername(evt.target.value)

}

const password = (evt)=>{
  setpassword(evt.target.value)
}


const adduser = ()=>{

  setrname([...rname,{username: eusername,password:epassword}])
  navigate("/")

}






  return (
        <div className="bg-black p-10">
            <div className="bg-white p-10 border rounded-md">
                <h1 className="font-medium text-2xl">Hey Hi!</h1>
                <p>I help you managed you activities after you login:)</p>

<div>
                <input type="text"  placeholder="username" className="border my-2 rounded-md p-2" onChange={username} />

                </div>

                <div>

                  <input type="text"  placeholder="password" className="border my-2 rounded-md p-2" onChange={password}/>

                  </div>


                   <div>

                  <input type="text"  placeholder=" confirm password" className="border my-2 rounded-md p-2"/>

                  </div>


                  <button className="bg-[#b5d687] p-2" onClick={adduser}>Signup</button>

                  <p>Already have an account? <Link to={"/"} className="underline">Login</Link></p>



            </div>

        </div>
    )

}

export default Signup