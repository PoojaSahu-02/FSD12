import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Nav from './component/Nav'
import Home from './component/Home'
import CreateEmp from './component/CreateEmp'
import AllEmp from './component/AllEmp'
import Login from './component/Login'
import Signup from './component/Signup'
import Footer from './component/Footer'
const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Nav></Nav>
      <Routes>
        <Route path='/' element={<Home></Home>}></Route>
        <Route path='/create' element={<CreateEmp></CreateEmp>}></Route>
        <Route path='/employees' element={<AllEmp></AllEmp>}></Route>
        <Route path='/login' element={<Login></Login>}></Route>
        <Route path='/signup' element={<Signup></Signup>}></Route>
      </Routes>
      <Footer></Footer>
      </BrowserRouter>
    </div>
  )
}

export default App
