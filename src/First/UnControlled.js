import { useRef } from 'react';
import React from 'react'

const UnControlled = () => {
    const UserRef=useRef(null);
    const PassRef=useRef(null);

    const handleSubmit=()=>{
        alert(`${UserRef.current.value} and
             ${PassRef.current.value}`);
    }
  return (
  
        <form onSubmit={handleSubmit}>
              <div>
    
        <input type="text" ref={UserRef} id='email' placeholder='Enter the name'></input><br></br>
        <input type="text" ref={PassRef} id='pass' placeholder="Enter your Password"></input>  
        <button type="submit">SUBMIT</button>
    </div>
 </form>
  )
}

export default UnControlled
