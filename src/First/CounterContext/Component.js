/*import React from 'react'
 import { useState } from 'react';
 const Component = () => {
     const[state,setState]=useState("");
     const[edit,setEdit]=useState(null);
     const[data,setData]=useState([]);
     const handleSubmit=(e)=>{
          e.preventDefault();
        //  if(state!==""){
        //      setData([...data,state]);
        //      setState("");
        //      console.log(data); 
        // }
        if(edit!==null){
            setData(data.map((item)=>((item===edit)?state:item))); 
        }
        else{
            setData([...data,state]); 
        }
        setState(""); 
     }
     const Remove=(value)=>{
             setData([data.filter((item)=>item!==value)]);
     }
     const Update=(value)=>{
             setState(value);
             setEdit(value);
             
     }
   return (
   <>
     <div>
       <form onSubmit={handleSubmit}>
         <label>Name:</label>
         <input type="text" placeholder="Enter your name" value={state} onChange={(e)=>{setState(e.target.value)}}/>
         <button type="Submit">Submit</button>
       </form>
 </div>
 <div>
       <ol>{data.map((value,index)=>(
         <li key={index}>{value}
         <button onClick={()=>Remove(value)}>Remove</button>
         <button onClick={()=>Update(value)}>Update</button></li>
       ))}</ol>
     </div>
     </>
   )
 }

 export default Component
 */
import React, { useState } from "react";

const ProductApp = () => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [products, setProducts] = useState([]);

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (name.trim() === "" || price.trim() === "") {
      alert("Please fill all fields");
      return;
    }

    const newProduct = {
      id: Date.now(),
      name,
      price: parseFloat(price).toFixed(2),
    };

    setProducts([...products, newProduct]);
    setName("");
    setPrice("");
  };

  return (
    <div style={{ maxWidth: "400px", margin: "30px auto", fontFamily: "Arial" }}>
      <h2>🛍️ Product List</h2>

      <form onSubmit={handleAddProduct} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Enter product name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: "8px", marginBottom: "10px", width: "100%" }}
        />
        <input
          type="number"
          placeholder="Enter price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={{ padding: "8px", marginBottom: "10px", width: "100%" }}
        />
        <button type="submit" style={{ padding: "10px", width: "100%" }}>
          Add Product
        </button>
      </form>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {products.map((product) => (
          <li
            key={product.id}
            style={{
              padding: "10px",
              marginBottom: "8px",
              background: "#f4f4f4",
              borderRadius: "8px",
            }}
          >
            {product.name} - ₹{product.price}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductApp;
