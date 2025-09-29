import React, {useContext } from 'react'
import CounterContext from './Countercontext';

const Decrement= () => {
    const {handleDecrement}=useContext(CounterContext);
  return (
    <div>
      <button onClick={handleDecrement}>Decrement</button>
    </div>
  )
}

export default Decrement