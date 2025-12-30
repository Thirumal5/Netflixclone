import React from 'react'
import logo from '../../assets/Netflix/logo.png'
import searchIcon from '../../assets/Netflix/search_icon.svg'
import bell_Icon from '../../assets/Netflix/bell_icon.svg'
import profile_img from '../../assets/Netflix/profile_img.png'
import caret_icon from '../../assets/Netflix/caret_icon.svg'
import './Navbar.css'
import { useState } from 'react'
import { logout } from '../../Firebase'
export default function Navbar() {
  const[drop,Setdrop]=useState(false)
  return (
    <div className='Navbar-left flex gap-2 py-10 px-2 mb-4 ml-10 items-center text-xs z-10 '>
      <div className='flex  '>
        <img src={logo} alt="" className='w-[120px] h-[25px] '/>
        <ul className='flex gap-4 justify-center text-white ml-15'>
          <li>Home</li>
          <li>TvShows</li>
          <li>Movies</li>
          <li>New & popular</li>
          <li>My List</li>
          <li>Browse By Languages</li>
        </ul>
      </div>
      <div className='Navbar-right flex gap-2 items-center ml-100 '>
       <img src={searchIcon} alt="" className='icons w-10 h-5' />
       <p>Children</p>
       <img src={bell_Icon} alt="" className='icons w-10 h-5'/>
       <div className='Navbar-Profile flex px-2 relative' onClick={()=>Setdrop(prev=>!prev)}>
          <img src={profile_img} alt="" className='profile  '/>
          <img src={caret_icon} alt className='w-4 h-4 mt-4 '/>
           {drop && 
  <div className="absolute right-0 top-10 mt-2 w-48 bg-[#141414] text-white rounded-md shadow-lg py-2 z-50">
    <p
      className="px-4 py-2 hover:bg-gray-700 cursor-pointer"
      onClick={logout}
    >
      Sign Out of Netflix
    </p>
  </div>
}


       </div>
      </div>
    </div>
  )
}
