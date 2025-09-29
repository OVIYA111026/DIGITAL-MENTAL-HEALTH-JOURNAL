
import React,{useState} from 'react'

const Cia2 = () => {
    const[state,setState]=useState("");
    const[data,setData]=useState([]);
    const handleSubmit=(e)=>{
        e.preventDefault();
        if(state!==""){
            setData([...data,state]);
            setState("");
                console.log(data);
            
        }
    }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input type="text" placeholder="Enter the name"  value={state} onChange={(e)=>{setState(e.target.value)}}/>
      <button type="submit">Add</button>
      </form>
      <p>{data.map((value,index)=>(
        <li key={index}>{value}</li>))}</p>
    </div>
  )
}

export default Cia2
