// import Nav from "./component/Nav"
import Home from "./component/Home"
import About from "./component/About.jsx"
import Contact from "./component/Contact.jsx"
import Service from "./component/Service.jsx"
import Login from "./component/Login.jsx"
import Signup from "./component/Signup.jsx"
import Footer from "./component/Footer"
// import Props from "./component/Props"
// import A from "./component/A"
// import Counter from "./component/Counter"
// import Card1 from "./component/Card1"
import './App.css'
import NavBar from "./component/NavBar"
// import FetchData from "./component/FetchData"
// import FetchData1 from "./component/FetchData1"
// import Uncontrolled from "./component/Uncontrolled"
// import Controlled from "./component/Controlled"
// import X from './component/X.jsx'
// import { createContext } from 'react'
// export const userContext = createContext()
import {BrowserRouter,Routes,Route} from 'react-router-dom'
function App(){

//   let users =  [
//   {
//     id: 1,
//     name: "Aarav Sharma",
//     email: "aarav.sharma@example.com",
//     age: 28,
//     isActive: true
//   },
//   {
//     id: 2,
//     name: "Priya Patel",
//     email: "priya.patel@example.com",
//     age: 34,
//     isActive: false
//   },
//   {
//     id: 3,
//     name: "Rohan Verma",
//     email: "rohan.verma@example.com",
//     age: 24,
//     isActive: true
//   },
//   {
//     id: 4,
//     name: "Ananya Singh",
//     email: "ananya.singh@example.com",
//     age: 31,
//     isActive: true
//   },
//   {
//     id: 5,
//     name: "Vikram Nair",
//     email: "vikram.nair@example.com",
//     age: 42,
//     isActive: false
//   }
// ];
// let data = [
//   {
//     "id": 1,
//     "name": "Aarav Sharma",
//     "username": "aarav_s",
//     "email": "aarav.sharma@example.com",
//     "age": 29,
//     "role": "admin",
//     "isActive": true,
//     "joinedDate": "2024-03-12"
//   },
//   {
//     "id": 2,
//     "name": "Elena Rostova",
//     "username": "erostova",
//     "email": "elena.rostova@example.com",
//     "age": 34,
//     "role": "editor",
//     "isActive": true,
//     "joinedDate": "2024-06-19"
//   },
//   {
//     "id": 3,
//     "name": "Marcus Vance",
//     "username": "mvance92",
//     "email": "marcus.vance@example.com",
//     "age": 32,
//     "role": "user",
//     "isActive": false,
//     "joinedDate": "2025-01-08"
//   },
//   {
//     "id": 4,
//     "name": "Priya Patel",
//     "username": "priya_codes",
//     "email": "priya.patel@example.com",
//     "age": 26,
//     "role": "moderator",
//     "isActive": true,
//     "joinedDate": "2025-05-23"
//   },
//   {
//     "id": 5,
//     "name": "Liam O'Connor",
//     "username": "liam_oc",
//     "email": "liam.oconnor@example.com",
//     "age": 41,
//     "role": "user",
//     "isActive": true,
//     "joinedDate": "2026-02-14"
//   }
// ]

  return(
    <div>

<BrowserRouter>
<NavBar></NavBar>
<Routes>
<Route path='/' element={<Home></Home>}></Route>
<Route path='/about' element={<About></About>}></Route>
<Route path='/contact' element={<Contact></Contact>}></Route>
<Route path='/service' element={<Service></Service>}></Route>
<Route path='/login' element={<Login></Login>}></Route>
<Route path='/signup' element={<Signup></Signup>}></Route>
</Routes>
<Footer></Footer>
</BrowserRouter>




      {/* <userContext.Provider value={"hii"}>
      <X ></X>
      </userContext.Provider> */}



      {/* <Nav data = "hii" name="john"></Nav> 
      <Home></Home>
       <Footer></Footer> */}
      {/* number,string,array,object,array of object,boolean,JSON */}
      {/* <Props num1 = {10}></Props> */}
      {/* <Props arr = {[10,20,30]}></Props> */}
      {/* <Props user = {{username:"john",password:"john@123"}}></Props> */}
        {/* <Props data = {users}></Props> */}
        {/* <Props users = {data}></Props> */}
      {/* <A data = "hello"></A> */}
      {/* <Counter></Counter> */}
       {/* <NavBar></NavBar> */}
      
     {/* <Card1></Card1> */}
      {/* <FetchData></FetchData> */}
      {/* <FetchData1></FetchData1> */}
      {/* <Uncontrolled></Uncontrolled> */}
      {/* <Controlled></Controlled> */}
    </div>
  )
}
export default App

