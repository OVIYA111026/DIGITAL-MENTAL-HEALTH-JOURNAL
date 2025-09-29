// import {useState} from "react";
//import React from 'react'
/*const Count = () => {
    const[state,setState]=useState(0);
    const[name,setName]=useState("Oviya");
  const handleIncrement=()=>{
    setState(state+1);
  }
    const handleDecrement=()=>{
        setState(state-1);
    }
  const changeName=()=>{
    setName("Oviya.T");
  }

  
    return (
    <div>
      <h1>{state}</h1>
      <h1>{name}</h1>
      <button onClick={changeName}>My Name</button>
      <button onClick={handleIncrement}>Increment</button>
    <button onClick={handleDecrement}>Decrement</button>
    </div>

  )
}

export default Count
*/

 /* import React from 'react'
const Count=()=>{
const handleOtp=()=>{
    clearTimeout(time);
    alert('OTP is Verified');
}
const time=setTimeout(() => {
    alert("Otp Expired");
}, 5000);
  const[data,setData]=useState(" ");
  return (
    <div>
      <input type="text" placeholder='enter the name'
      onBlur={()=>{console.log("this  is not focus input")}}
      onFocus={()=>{console.log("Focus the input")}}
      value={data}
      onChange={(e)=>setData(e.target.value)}>

      </input>
<p>{data}</p>
<button onClick={handleOtp}>Click</button>

</div>
  )
}

export default Count


import {useState} from "react";
import React from 'react'

const Count = () => {
  const[user,setUser]=useState("");
  const handleSubmit=(e)=>{
    e.preventDefault()'
    if(!user){
    console.log("UserName is required");
  }
  else{
    console.log(user)
  }
    
  }
  return (
    <div>
      <form onSubmit={handleInput}>
      <label>Username:</label>
      <input type="text" placeholder="your wish from god" value={user}

      onChange={(e)=>setUser(e.target.value)}></input>
      <button type="submit">Submit</button>
      </form>
    </div>

    
  )
}

export default Count
*/