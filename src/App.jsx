import React, { useState } from 'react'

import './App.css'
import Navbar from './Components/Navbar/Navbar'
import Home from './Components/Home/Home';

function App() {
  const [sideNavbar,setSideNavbar] = useState(true);

    const setSideNavbarfunc =(value)=>{
       setSideNavbar(value)
  }
 

  return (
   <div>
    <Navbar setSideNavbarfunc={setSideNavbarfunc} sideNavbar={sideNavbar}/>
    <Home sideNavbar={sideNavbar}/>
   </div>
  )
}

export default App
