import { useReducer } from "react";
 
const Reducer = () => {
    
   const reducer=(state,action)=>{
      switch(action.type){
case "Sunday":
  return "Sunday";
case "Monday":
    return "Monday";
case "Tuesday":
    return "Tuesday";
case "Wednesday":
    return "Wednesday";
case "Thursday":
    return "Thursday";
case "Friday":
    return "Friday";
case "Saturday":
    return "Saturday";
default:
      return "SELECT DAY";

    }
  }
  const[state,dispatch]=useReducer(reducer,0);
  
  return (
    <div>
      <p>{state}</p>
  <button onClick={()=>dispatch({type:"Sunday"})}>Sunday</button>
  <button onClick={()=>dispatch({type:"Monday"})}>Monday</button>
  <button onClick={()=>dispatch({type:"Tuesday"})}>Tuesday</button>
  <button onClick={()=>dispatch({type:"Wednesday"})}>Wednesday</button>
  <button onClick={()=>dispatch({type:"Thursday"})}>Thursday</button>
  <button onClick={()=>dispatch({type:"Friday"})}>Friday</button>
  <button onClick={()=>dispatch({type:"Saturday"})}>Saturday</button>

    </div>
  )
}

export default Reducer
