import React from 'react'
import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { Link } from 'react-router-dom'
import axios from 'axios'

const AllEmp = () => {
  let [employees, setEmployees] = useState([])
let {id} = useParams()
  let getData = (async () => {
    let response = await axios.get('https://employee-management-system-1etx.onrender.com/api/v1/emp')
    setEmployees(response.data.data)
    // console.log(response.data.data)
  })

  useEffect(() => {
    try {
      getData()
    }
    catch (err) {
      console.log(err)
    }
  })

  let deleteHandler = async(id)=>{
    await axios.delete(`https://employee-management-system-1etx.onrender.com/api/v1/emp/${id}`)
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8 flex flex-wrap justify-center items-start gap-6">
      {
        employees.map((ele) => {
          return (
            <div key={ele._id} className="w-80 bg-white shadow-lg rounded-xl p-6 border border-gray-200 hover:shadow-xl transition-shadow duration-200">
              <table className="w-full flex flex-col">
                <tbody>
                <tr className="hidden">
                  <td>Name</td>
                  <td>Email</td>
                  <td>Contact</td>
                  <td>Age</td>
                  <td>Salary</td>
                </tr>
                <tr className="flex flex-col gap-2 text-gray-700 text-sm mb-4">
                  <td className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-2 mb-1">{ele.name}</td>
                  <td className="flex justify-between"><span className="text-gray-400 font-medium">Email:</span> {ele.email}</td>
                  <td className="flex justify-between"><span className="text-gray-400 font-medium">Contact:</span> {ele.contact}</td>
                  <td className="flex justify-between"><span className="text-gray-400 font-medium">Age:</span> {ele.age}</td>
                  <td className="flex justify-between"><span className="text-gray-400 font-medium">Salary:</span> <span className="font-semibold text-green-600">{ele.salary}</span></td>
                </tr>
                <tr className="flex gap-3 pt-4 border-t border-gray-100">
                  <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-4 rounded-lg transition duration-150 cursor-pointer">
                    <Link to={`/edit/${ele._id}`}>Edit</Link>
                  </button>
                  <button className="flex-1 bg-red-600 hover:bg-red-700 text-white text-sm font-medium py-2 px-4 rounded-lg transition duration-150 cursor-pointer"
                    onClick={()=>{deleteHandler(ele._id)}}>
                    Delete
                  </button>
                </tr>
                </tbody>
              </table>
            </div>
          )
        })
      }
    </div>
  )
}

export default AllEmp
