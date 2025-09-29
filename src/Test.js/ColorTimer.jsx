import React from 'react'
import { useState } from 'react'
import { useRef } from 'react';
const Timer = () => {
    const[state,setState]=useState(0);
    const[hour,setHour]=useState(0);
    const[minutes,setMinutes]=useState(0);
    const inputRef=useRef(null);
    const start=()=>{
     inputRef.current = setInterval(()=>{
        if(inputRef.current<60){
          setState((current)=>current+1);
        }
      },1000);
      inputRef.current = setInterval(()=>{
          setHour((current)=>current+1);
      },3600000);
      inputRef.current = setInterval(()=>{
          setMinutes((current)=>current+1);
      },60000);
    }
    const Stop=()=>{
       clearInterval(inputRef.current);
    }
    const Reset=()=>{
         setState(0);
         setHour(0);
         setMinutes(0);
    }
  return (
    <div>
        <center>
       <h1>{hour}:{minutes}:{state}</h1>

      <button onClick={start}>Start</button>
      <button onClick={Stop}>Stop</button>
      <button onClick={Reset}>Reset</button>
      </center>
    </div>
  )
}

export default Timer

