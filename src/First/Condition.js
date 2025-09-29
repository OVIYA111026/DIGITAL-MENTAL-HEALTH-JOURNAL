import React from 'react'
import'../First/style.css';
const Condition = () => {
    const age=56;

  return (
    <div>
      <h1>{
      age>18?"Eligible":"Not Eligible"
      }

      </h1>
    </div>
  )
}

export default Condition
