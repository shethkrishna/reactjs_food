import React from 'react'
import logo from "./assets/logo.png"

function Header() {
  return (
   <div className='container'>
    <div className='header row justify-content-between align-items-center p-4'>
      <div className='logo col-2'>
         <img src={logo} alt='Logo' />
      </div>
      <div className='menu col-8'>
        <a href="#"> Home </a>
        <a href="#"> Shop </a>
        <a href="#"> About </a>
        <a href="#"> Contact </a>
      </div>


    </div>
    </div>
  )
}

export default Header
