import React from 'react'
import {useState} from "react";
//import '../First/Style.Module.css';
import style from '../First/Style.module.css'
const Register = () => {
    const[email,setEmail]=useState("");
    const[password,setPassword]=useState("");
    const[error,setError]=useState("");
    const[emailerror,setEmailerror]=useState("");
    const[message,setMessage]=useState("");
    const emailcheck=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const handleSubmit=(e)=>{
        e.preventDefault();
        if((!email) && (!password)){
            setMessage("Form id Empty...");
    
        }else if(!emailcheck.test(email)){
            setEmailerror("Email Must be valid");
        }else if(password.length<=6){
            setError("Must be 6 Characters");
        }
        else{
            alert(`Register Sucessfully:${email} and ${password}`);
        }
    }
  return (
    <div className={style.container}>
      <form onSubmit={handleSubmit}>
         <center>
        <h1>REGISTRATION FORM</h1>
       
        {message && <p style={{color:"red"}}>{message}</p>}
        <label>Username</label>
        <input type="email" placeholder="Enter email" value={email} onChange={(e)=>setEmail(e.target.value)}/><br></br>
{emailerror && <p style={{color:"red"}}>{emailerror}</p>}
        <label>Password</label>
        <input type="password" placeholder="Enter password" value={password} onChange={(e)=>setPassword(e.target.value)}/><br></br>
{error && <p style={{color:"red"}}>{error}</p>}
       <button type="submit">Click me</button> 
        </center>
      </form>

    </div>

  )
}

export default Register
