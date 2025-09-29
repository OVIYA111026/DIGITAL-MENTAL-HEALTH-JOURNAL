import React from 'react'
import {useState} from 'react'
import {useRef} from 'react'
const Cia1 = () => {
        const[hours,setHours]=useState(0);
         const[minute,setMinute]=useState(0);
    const[second,setSecond]=useState(0);
    const inputRef=useRef(null);
    const Start=()=>{
        inputRef.current=setInterval(()=>{
           setSecond((current)=>current+1);
        }, 1000);
        inputRef.current=setInterval(()=>{
           setMinute((current)=>current+1);
        }, 60000);
        inputRef.current=setInterval(()=>{
           setHours((current)=>current+1);
        }, 3600000);

    }
    const Stop=()=>{
clearInterval(inputRef.current);
//inputRef.current= null;

    }
    const Reset=()=>{
setSecond(0);
setMinute(0);
setHours(0);

    }

  return (
    <div><center>
        <h1>{hours}:{minute}:{second}</h1>
      <button onClick={Start}>Start</button>
      <button onClick={Stop}>Stop</button>
      <button onClick={Reset}>Reset</button>
      </center>
    </div>
  )
}

export default Cia1
