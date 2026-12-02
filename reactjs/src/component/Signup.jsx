import React from 'react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
const Signup = () => {
    let [username,setUsername] = useState("")
    let [password,setPassword] = useState("")
    let usernameHandler  =(e)=>{
        setUsername(e.target.value)
    }
    let passwordHandler  =(e)=>{
        setPassword(e.target.value)
    }
    let btnHandler = (e)=>{
        e.preventDefault()
        console.log(username,password)
    }
  return (
    <div>
      <form action="">
        <label htmlFor="">Username</label>
        <input className='border rounded' type="text" value={username} onChange={usernameHandler} placeholder='Enter your username' />
        <br /><br />
        <label htmlFor="">Password</label>
        <input className='border rounded' type="text" value={password} onChange={passwordHandler} placeholder='Enter your Password' />
        <br /><br />
        <button onClick={btnHandler} className='border rounded'><Link to='/'>Signup</Link></button>
      </form>
    </div>
  )
}

export default Signup
