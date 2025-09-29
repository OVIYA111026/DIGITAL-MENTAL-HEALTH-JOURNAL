import React, { useEffect } from 'react'
import {useState} from 'react'

const Functionallc = () => {
  const[state,setState]=useState(0);
    useEffect(() => {
    console.log("Initialized Sucessfully");
    },[])
    useEffect(() => {
        if(state>0){
    console.log("Value Updated Sucessfully",state);
 }
 }, [state])

    useEffect(() => {
      
      return () => {
    console.log("element is removed");
      }
    }, [])
    const handleIncrement=()=>{
        setState(state+1);
    }
    const handleDecrement=()=>{
      setState(state-1);
    }
    
    
    return (
    <div style={{backgroundColor:"green",textAlign:"center", poadding:"10px",margin:"10px"}}>
            <h1>{state}</h1>
            <button onClick={handleIncrement}>Increment</button>
    <button onClick={handleDecrement}>Decrement</button>
    </div>
  )
}

export default Functionallc
