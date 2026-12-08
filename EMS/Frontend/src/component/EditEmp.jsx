import React from "react";
import axios from "axios";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const EditEmp = () => {
  let [name, setName] = useState("");
  let [email, setEmail] = useState("");
  let [contact, setContact] = useState("");
  let [age, setAge] = useState("");
  let [salary, setSalary] = useState("");
  let { id } = useParams();
  let navigator = useNavigate();

  let getdata = async () => {
    let response = await axios.get(`https://employee-management-system-1etx.onrender.com/api/v1/emp/${id}`);
    let emp = response.data.data;
    setName(emp.name);
    setEmail(emp.email);
    setContact(emp.contact);
    setAge(emp.age);
    setSalary(emp.salary);
  };

  useEffect(() => {
    try {
      getdata();
    } catch (err) {
      console.log(err);
    }
  },[]);

  let editHandler = async (e) => {
    e.preventDefault();
    let payload = { name, email, contact, age, salary };
    // console.log(name, email, contact, age, salary);
    await axios.put(`https://employee-management-system-1etx.onrender.com/api/v1/emp/${id}`, payload);
    navigator("/employees");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <form
        action=""
        onSubmit={editHandler}
        className="w-full max-w-md bg-white p-8 rounded-lg shadow-md"
      >
        <label
          htmlFor=""
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Name
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
          }}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />{" "}
        <br />
        <label
          htmlFor=""
          className="block text-sm font-medium text-gray-700 mt-4 mb-1"
        >
          Email
        </label>
        <input
          type="text"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
          }}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />{" "}
        <br />
        <label
          htmlFor=""
          className="block text-sm font-medium text-gray-700 mt-4 mb-1"
        >
          Contact
        </label>
        <input
          type="text"
          value={contact}
          onChange={(e) => {
            setContact(e.target.value);
          }}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />{" "}
        <br />
        <label
          htmlFor=""
          className="block text-sm font-medium text-gray-700 mt-4 mb-1"
        >
          Age
        </label>
        <input
          type="text"
          value={age}
          onChange={(e) => {
            setAge(e.target.value);
          }}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />{" "}
        <br />
        <label
          htmlFor=""
          className="block text-sm font-medium text-gray-700 mt-4 mb-1"
        >
          Salary
        </label>
        <input
          type="text"
          value={salary}
          onChange={(e) => {
            setSalary(e.target.value);
          }}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />{" "}
        <br />
        <button className="w-full mt-6 bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 transition duration-200">
          Edit
        </button>
      </form>
    </div>
  );
};

export default EditEmp;
