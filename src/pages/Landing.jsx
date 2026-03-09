import { useLocation } from "react-router-dom"
import Header from "../components/Header";
import Card from "../components/Card";
import Todocontainer from "../components/Todocontainer";


const Landing = ()=>{

    const data = useLocation()

    return( <>

      <div className="bg-black p-16">
        <div className="bg-[#EFEFEF] p-10 border rounded-md">
          <Header name={data.state.user} />

          <div className="flex justify-between my-5 gap-7 flex-wrap">

            <Card bgcolor={"#8272DA"} title={"23"} subtitle={"Chennai"} />

            <Card bgcolor={"#FD6663"} title={"December 20"} subtitle={"14:23:48"} />

            <Card bgcolor={"#FCA201"} title={"Built Using"} subtitle={"React"} />

          </div>

          <Todocontainer/>



    
        </div>
      </div>


    </>)

}

export default Landing