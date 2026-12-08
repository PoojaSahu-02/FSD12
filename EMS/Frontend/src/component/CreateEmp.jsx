import React, { useEffect } from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
const CreateEmp = () => {
  let [name, setName] = useState("");
  let [email, setEmail] = useState("");
  let [contact, setContact] = useState("");
  let [age, setAge] = useState("");
  let [salary, setSalary] = useState("");
  let navigator = useNavigate();
  let postData = async () => {
    let payload = { name, email, contact, age, salary };
    try {
      await axios.post("https://employee-management-system-1etx.onrender.com/api/v1/emp", payload);
    } catch (err) {
      console.log(err);
    }
  };
  let btnHandler = (e) => {
    e.preventDefault();
    // console.log(name,email,contact,age,salary)
    postData();
    setName("");
    setEmail("");
    setAge("");
    setSalary("");
    setContact("");
    navigator("/employees");
  };
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <form
        action=""
        className="w-full max-w-md bg-white p-6 rounded-xl shadow-md border border-gray-100"
      >
        <label
          htmlFor=""
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Name
        </label>
        <input
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
          }}
        />
        <br />
        <label
          htmlFor=""
          className="block text-sm font-medium text-gray-700 mt-3 mb-1"
        >
          Email
        </label>
        <input
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          type="text"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
          }}
        />
        <br />
        <label
          htmlFor=""
          className="block text-sm font-medium text-gray-700 mt-3 mb-1"
        >
          Contact
        </label>
        <input
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          type="text"
          value={contact}
          onChange={(e) => {
            setContact(e.target.value);
          }}
        />
        <br />
        <label
          htmlFor=""
          className="block text-sm font-medium text-gray-700 mt-3 mb-1"
        >
          Age
        </label>
        <input
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          type="text"
          value={age}
          onChange={(e) => {
            setAge(e.target.value);
          }}
        />
        <br />
        <label
          htmlFor=""
          className="block text-sm font-medium text-gray-700 mt-3 mb-1"
        >
          Salary
        </label>
        <input
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          type="text"
          value={salary}
          onChange={(e) => {
            setSalary(e.target.value);
          }}
        />
        <br />
        <button
          onClick={btnHandler}
          className="w-full mt-5 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-4 rounded-lg shadow-sm transition-colors cursor-pointer"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default CreateEmp;
