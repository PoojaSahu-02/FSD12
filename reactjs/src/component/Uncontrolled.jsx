import React from 'react'
import { useRef } from 'react'
const Uncontrolled = () => {
    let username = useRef()
    let password = useRef()
    let btnHandler = (e)=>{
        e.preventDefault()
        console.log(username.current.value,password.current.value)
    }
  return (
    <div>
      <form action="">
        <label htmlFor="">Username</label>
        <input ref={username} className='border rounded' type="text" placeholder='Enter your username' />
        <br /><br />
        <label htmlFor="">Password</label>
        <input ref={password} className='border rounded' type="text" placeholder='Enter your Password' />
        <br /><br />
        <button onClick={btnHandler} className='border rounded'>Submit</button>
      </form>
    </div>
  )
}
export default Uncontrolled
