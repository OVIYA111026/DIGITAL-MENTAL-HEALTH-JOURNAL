import React from 'react'
import Child from './Child';
const Parent = () => {
    const handleParent=()=>{
    alert(`This is Parent Function`);
    }
    const handleChild=()=>{
    alert(`This is Child Function`);
    }
  return (
    <div>
        <h1>This is Parent Component</h1>
        <button onClick={handleParent}>Parent Button</button>
    <Child greet= {handleChild} name="Oviya" age="100" mobile="9597811595"></Child>
    </div>
  )
}

export default Parent
