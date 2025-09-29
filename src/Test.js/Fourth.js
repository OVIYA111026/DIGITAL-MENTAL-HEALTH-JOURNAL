import React,{useState,useContext} from 'react'
import Context from './Context'
const Fourth = () => {
    const {user,setUser,isLoggedIn,setIsLoggedIn} = useContext(Context)
    const [msg,setMsg]=useState("")
    const handlesub = (e)=>{
e.preventDefault()

if(user==='Alice'){
    setIsLoggedIn((!isLoggedIn))
setMsg(`Welcome, ${user}`)
}else{
      setIsLoggedIn((isLoggedIn))
    setMsg("Please Login Again")
}
    }
  return (
    <div style={{color:'crimson',backgroundColor:'aquamarine',margin:'30px',padding:'20px',border:'5px solid brown',borderRadius:'10px'}}>
     <center> <form onSubmit = {handlesub}>
        <h1>LOGIN FORM</h1><br/>
        <label>USERNAME: </label>
<input type='text' value={user} onChange={(e)=>setUser(e.target.value)}/><br/>  <br/>
<button type='submit' >
    LOGIN</button>
<h1 style={{color:'goldenrod'}}>{msg}</h1>
      </form></center>
    </div>
  )
}

export default Fourth

