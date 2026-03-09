
import './index.css';

import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Landing from './pages/Landing';
import { useState } from 'react';




const App = ()=>{


      const[rname,setrname] = useState([
        {
            username:"karthik",
            password:"123"
        }
      ])


    return(<>

    <BrowserRouter>
<Routes>
    <Route path={"/"} element={<Login rname={rname} setrname={setrname}/>}> </Route>
    <Route path={"/signup"} element={<Signup rname={rname} setrname={setrname}/>}> </Route>
    <Route path={'/actodo'} element={<Landing/>}></Route>
</Routes>

</BrowserRouter>
    
    
    
    </>)

    

}

export default App
