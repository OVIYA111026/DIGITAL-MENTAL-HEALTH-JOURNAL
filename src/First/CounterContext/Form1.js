//import React from 'react'
import UseInput from'./UseInput';
const Form1 = () => {
   const handleSubmit=()=>{
    alert("Register Successful");
   }
   const user=UseInput("");
   const pass=UseInput("");
    
  return (
    <div>
        <form onSubmit={handleSubmit}>
            <label>UserName:</label>
      <input type="text" placeholder="Enter user name" value={user.data} onChange={user.handleChange}/><br></br>
      <label>Password:</label>
      <input type="Password" placeholder="Enter the password" value={pass.data} onChange={pass.handleChange}/><br></br>
      <button type="submit">Submit</button>
   
      </form>
         <button onClick={()=>{user.reset();pass.reset()}}>Reset</button>
    </div>
  )
}

export default Form1

