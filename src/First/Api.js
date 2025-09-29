import React from 'react'
import axios from 'axios'; 
import { useState } from 'react';
const Api = () => {
    const[update,setUpdate]=useState([]);
    const[name,setName]=useState("");

    const handlePut=(id,newname)=>{
        axios.put(`https://jsonplaceholder.typicode.com/users/${id}`,{
            name: newname,
            email:`${newname}@gmail.com`
    }).then((result)=>{

        setUpdate(update.map((item)=>((item.id===id)?result.data:item)))
    })
    }
    const handlePost=()=>{
        // e.preventDefault();
       // eslint-disable-next-line 
        axios.post("https://jsonplaceholder.typicode.com/users/${id}",{
            name: name,
            email:`${name}@gmail.com`
        }).then((result)=>{
        setUpdate([...update,result.data]);
        setName("");
        }).catch((error)=>{
            console.log(error);
        })
        
         
    }
    
     const handleGet=()=>{
         axios.get("https://jsonplaceholder.typicode.com/users").then((result)=>{
            setUpdate(...update,result.data);
            //console.log(result.data);
         }).catch((error)=>{
             console.log(error);
        })
     }
    
  return (
    <>
    <div>
        <form onSubmit={handlePost}>
        <label>Name:</label>
        <input type="text" placeholder="Enter name" value={name} onChange={(e)=>setName(e.target.value)}></input>
        <button type="Submit">Add</button>
        </form>
       <button onClick={handleGet}>Get</button> 
       </div>
       <div>
       <ol>
        {
        update.map((data,index)=>(
            <li key={index}>
                <input type="text" defaultValue={data.name}onChange={(e)=>data.name=e.target.value}/>
                {data.name}{" "}{data.email}
            <button onClick={()=>handlePut(data.id,data.name)}>Update</button>
            </li>
        ))}
      </ol> 
    </div>
    </>
  )
}

export default Api