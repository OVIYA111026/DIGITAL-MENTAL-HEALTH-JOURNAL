import React from 'react'

function Howtouseprops(){
function Person(props){
    return<h1>Hello{props.name}!</h1>

}

  return (
    <div>
      <Person name="OVIYA"/>
      <Person name="KANNAN"/>
    </div>
  )
}

export default Howtouseprops
