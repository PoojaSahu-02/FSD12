import React from 'react'
const NavBar = () => {
  return (
    <div className='bg-blue-300'>
      <ul className='flex justify-around items-center w-full h-10 '>
        <li className='text-xl'><a className='hover:text-2xl' href="">Home</a></li>
        <li  className='text-xl'><a href="">About</a></li>
        <li className='text-xl'><a href="">Contact</a></li>
        <li className='text-xl'><a href="">Service</a></li>
        <li className='text-xl'
        
        ><a href="">login</a></li>
        <li className='text-xl'><a href="">Signup</a></li>
      </ul>
    </div>
  )
}
export default NavBar
