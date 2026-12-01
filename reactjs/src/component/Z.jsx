import React from 'react'
import { useContext } from 'react'
import { userContext } from '../App' 
const Z = () => {
   let val =  useContext(userContext)
  return (
    <div>
      <h1>{val}</h1>
    </div>
  )
}

export default Z
