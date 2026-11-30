import React from 'react'
import { useEffect, useState } from "react";
import {useNavigate } from 'react-router-dom';


function SignIn() {

    const navigate=useNavigate()
    

    const [data,setData ] = useState({
    password :"",
    email:""
  })

  const [users,setUsers]= useState([])

  useEffect(()=>{
    const getUser = async () => {
      try{
        const response =await fetch("http://localhost:3000/users")
        const result = await response.json();
        setUsers(result)
      }catch(error){
      console.log("api error : ", error)
    }
  };
  getUser()
  },[])

  const handleSubmit =  (e)=>{
    e.preventDefault();
    if (!data.email || !data.password){
      alert("please enter email and password")
      return; 
    }
    const user = users.find((u)=> u.email === data.email && u.password === data.password)
    if(user){
      localStorage.setItem("isLoggedIn",true);


      localStorage.setItem(
      "loggedInUser",
      JSON.stringify(user)
      );




      navigate("/dashboard")
    }else{  
      alert("re check your mail")
    }
  }

  return (

     <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-800 p-8 rounded-2xl shadow-xl">
        <h1 className="text-3xl font-bold text-white text-center">
          Welcome Back!
        </h1>
        <p className="text-slate-400 text-center mt-2">
          Please sign in to your account
        </p>
        <form className="mt-8" onSubmit={handleSubmit}>
          <div className="mb-5">
            <label className="block text-white mb-2">
              Email Address
            </label>
            <input
              type="email"
              value = {data.email}
              onChange={(e)=> setData({...data,email:e.target.value})}
              placeholder="Enter your email"
              className="w-full p-3 rounded-lg bg-slate-900 text-white border border-slate-600 outline-none focus:border-blue-500"
              />
          </div>
          <div className="mb-5">
            <label className="block text-white mb-2">
              Password
            </label>
            <input
              type="password"
              value= {data.password}
              onChange={(e)=> setData({...data,password:e.target.value})}
              placeholder="Enter your password"
              className="w-full p-3 rounded-lg bg-slate-900 text-white border border-slate-600 outline-none focus:border-blue-500"
            />
          </div>
          <button
            type="submit"
           
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold p-3 rounded-lg cursor-pointer" 
          >
            Sign In
          </button>
        </form>
        <p className="text-slate-400 text-center mt-6">
          Don't have an account?
          <span onClick={(c)=> navigate("/signup")}className="text-blue-400 ml-1 cursor-pointer">
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
}

export default SignIn