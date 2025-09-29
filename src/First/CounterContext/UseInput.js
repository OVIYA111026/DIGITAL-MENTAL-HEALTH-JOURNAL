//import React from 'react'
import { useState } from 'react';
const UseInput = (name=" ") => {
    const[data,setData]=useState(name);
    const handleChange=(e)=>{
        setData(e.target.value);
    }
    const reset =()=>{
        setData(name);
    }
  return{
    data,
    handleChange,
    reset
  }
}

export default UseInput
