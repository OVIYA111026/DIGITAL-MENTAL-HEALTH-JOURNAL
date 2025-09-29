import {useState} from 'react';
import React from 'react'
import Functionallc from './Functionallc';
const Toggle = () => {
    const[anand,setAnand]=useState(false);
    
  return (
    <div>
        <h1>{anand}</h1>
      
      <button onClick={()=>setAnand((!anand))}>{anand ? "light":"dark"}button</button>
      {anand && <Functionallc/>}
    </div>
  )
}

export default Toggle
