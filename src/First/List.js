import React from 'react'

const List = () => {
          let fruits=["Mango",259,"Apple","Orange",256];
           
  return (
    <div>
        <ol>{
            fruits.map((value,index)=>(
                <li key={index}>{value}</li>
            ))
        } 
        </ol>
    </div>

  )

}


export default List

