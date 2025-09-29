import React from 'react'
import '../First/style.css';
import {useState} from "react";
const Project = () => {
    const[user,setUser]=useState(" ");
    const[psw,setPsw]=useState(" ");
    const handleSubmit=()=>{
      alert(`UserName:${user}
        Password:${psw}`)
    }
  return (
    <div>
      <center>
      <form>
        <label htmlFor='pass'>UserName:</label>
        <input type="text" placeholder="Enter your Name" value={user} onChange={(e)=>setUser(e.target.value)}></input>
         <br/>
      
        <label htmlFor='pass'>Password:</label>
        <input type="text" placeholder="Enter your Password" value={psw} onChange={(e)=>setPsw(e.target.value)}></input>  
<br></br>        <button type="submit">Submit</button>
      
        
      
     </form>
     </center>
    </div>
     
  )
}

export default Project
