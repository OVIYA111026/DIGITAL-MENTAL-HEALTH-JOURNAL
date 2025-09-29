import Display from './Display';
import { useState } from 'react';
import CounterContext from './Countercontext';
import Increment from './Increment';
import Personname from './Personname';
import Decrement from './Decrement';
import Theme from './Theme';
const Provider = () => {
    const[count,setCount]=useState(0);
    const[theme,setTheme]=useState("");
    const personname="Oviya";
    const handleIncre=()=>{
        setCount(count+1);
    }
    const handleDecrement=()=>{
        setCount(count-1);
    }

  return (
    
      <CounterContext.Provider value={{count,handleIncre,personname,handleDecrement,theme,setTheme}}>
  <Display/>
  <Increment/>
  <Personname/>
  <Decrement/>
  <Theme/>

      </CounterContext.Provider>
  )
}

export default Provider
