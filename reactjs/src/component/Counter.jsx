import { useState } from "react"
const Counter = ()=>{
let [count,setCount] = useState(0)
    return(
        <div>
            <h1>{count}</h1>
            {/* <button onClick={()=>{setCount(count++)}}>Count {count}</button> */}
            <button onClick={()=>{setCount(count++)}}>Add</button>
            <button onClick={()=>{setCount(count--)}}>Sub</button>
            <button onClick={()=>{setCount(0)}}>Reset</button>
        </div>
    )
}
export default Counter