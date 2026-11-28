import React from "react";
import axios from "axios";
import { useState, useEffect } from "react";
const FetchData = () => {
     let[post,setPost] =  useState([])

//   useEffect(() => {
//     axios.get("https://jsonplaceholder.typicode.com/posts")
//       .then((response) => {
//         // console.log(response.data);
//         setPost(response.data)
//       })
//       .catch((err) => {
//         console.log(err);
//       });
//   });;;

let getPosts = async()=>{
   let response =  await axios.get("https://jsonplaceholder.typicode.com/posts")
    setPost(response.data)
    }
useEffect(() => {
    getPosts()
  },[]);
  return <div className="flex flex-wrap gap-6 ">
    {
        post.map((ele)=>{
            return(
                <div className="h-80 w-60 border bg-amber-100">
                    <h1>{ele.id} = {ele.title}</h1>
                    <p>{ele.body}</p>
                </div>
            )
        })
    }
  </div>;
};

export default FetchData;
