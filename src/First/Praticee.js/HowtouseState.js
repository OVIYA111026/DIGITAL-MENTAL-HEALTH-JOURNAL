
/*import { useState } from 'react'

function HowtouseState(){
    const[count,setCount]=useState(0);
  return (
    <div>
        <p>{count}</p>
      <button onClick={()=> setCount(count+1)}>CLICK ME</button>
    </div>
  )
}

export default HowtouseState
*/
import React from 'react'
import { useState } from 'react';

function HowtouseState(){
    const[count,setCount]=useState(0);
    
  return (
    <div>
      <p>{count}</p>
    <button onClick={()=>setCount(count+1)}>INCRE</button>
    <button onClick={()=>setCount(count-1)}>Decre</button>
    </div>
  )
}

export default HowtouseState

