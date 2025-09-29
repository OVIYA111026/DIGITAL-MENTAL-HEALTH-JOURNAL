/*
import { useState } from 'react';
function HowtouseToggle(){
const[isOn,setIsOn]=useState(false);
  return (
    <div>
      <p>{isOn ? "ON":"OFF"}</p>
        <button onClick={()=>setIsOn(!isOn)}>Switch</button>
    </div>
  )
}

export default HowtouseToggle
*/
import React from 'react'

function HowtouseToggle(){
  const[visible,setVisible]=useState(true);
  return (
    <div>
      {visible && <p>HELLO IM VISIBLE!</p>
      <button onClick={()=>setVisible(!visible)}>{visible? "SHOW":"HIDE"}text</button>

    </div>
  )
}

export default HowtouseToggle
