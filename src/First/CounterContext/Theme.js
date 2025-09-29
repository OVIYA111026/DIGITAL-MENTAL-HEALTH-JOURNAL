import React from 'react'
import CounterContext from './Countercontext';
import { useContext } from 'react';
const Theme = () => {
   const {theme}=useContext(CounterContext);
   const {setTheme}=useContext(CounterContext);
   
  return (
    <><style>
    {`
     .dark{
       background-color:black;
    }
     .light{
    background-color:rgb(243, 243, 186);
    }`}

   </style>
    <body className={theme?"dark":"light"}>
      <button onClick={()=>setTheme((!theme))}>{theme ? "dark":"light"}button</button>
    </body>
    </>
  )
}

export default Theme
