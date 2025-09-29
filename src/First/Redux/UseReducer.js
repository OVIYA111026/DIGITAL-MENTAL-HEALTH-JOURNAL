//import React from 'react'
import{ADD_TO_CART,REMOVE_FROM_CART} from './CartAction'
const initial= {
    item:[]
  };
  const UseReducer=(state=initial,action)=>{
    switch(action.type){
        case ADD_TO_CART:
            return {
          ...state,item:[...state.item,action.playload]
            }
             case REMOVE_FROM_CART:
            return {
          ...state,item:state.item.filter((p)=>p.id!==action.playload)
            }
            default:
            return state;
    }
  }
   
  

export default UseReducer
