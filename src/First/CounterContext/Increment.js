import React, {useContext } from 'react'
import CounterContext from './Countercontext';

const Increment= () => {
    const {handleIncre}=useContext(CounterContext);
  return (
    <div>
      <button onClick={handleIncre}>Increment</button>
    </div>
  )
}

export default Increment
