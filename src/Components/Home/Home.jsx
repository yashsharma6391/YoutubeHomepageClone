import React from 'react'

import './Home.css'
import HomePage from '../HomePage/HomePage'
import SideNavbar from '../Sidebar/SideNavbar'

const Home = ({sideNavbar,setSideNavbarfunc}) => {
  return (
    <div className='home'>
        <SideNavbar sideNavbar={sideNavbar}/>
        <HomePage sideNavbar={sideNavbar}/>
    </div>
  )
}

export default Home