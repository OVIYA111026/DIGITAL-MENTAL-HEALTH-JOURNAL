import React, {useContext } from 'react'
import CounterContext from './Countercontext';
const Personname = () => {
    const {personname}=useContext(CounterContext);
  return (
    <div>
      <h2>{personname}</h2>
    </div>
  )
}

export default Personname