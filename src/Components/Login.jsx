import React,{useEffect, useState} from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const navigate=useNavigate();

    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
  
useEffect(()=>
{
  // localStorage.removeItem("token")
})
    const handleSubmit=(e)=>{
      // localStorage.removeItem("token")
        e.preventDefault();
        try{
            console.log(email,password);
            
             axios.post("http://localhost:3000/users/login",{email,password})
             .then(result=>{localStorage.setItem("token",result.data.token)})
            cleardata(); 
          navigate("/dashboard")

          
        }catch(err){
console.log("Invalid credentials");

        }
        

    }
    const cleardata=()=>{
      setEmail("");
      setPassword("");
    }
  return (
    <div className='d-flex justify-content-center align-items-center vw-100'>
     <div className='bg-blue-300 p-3 rounded-2xl w-25'>
<h2 style={{color:'red'}}>Login</h2>
<form onSubmit={handleSubmit} method='POST'>
<div className='mb-3'>
    <label><strong>Email</strong></label>
    <input type='text' placeholder='Enter email' name="email" className='form-control rounded-0'  onChange={(e)=>setEmail(e.target.value)} required/>
</div>
<div className='mb-3'>
    <label><strong>PAssword</strong></label>
    <input type='password' placeholder='Enter ur password' name='password' className='form-control rounded-4xl' onChange={(e) =>setPassword(e.target.value)} required/>
</div>
<button type='submit' className='btn btn-success w-100 rounded-0'>Login</button>
</form>
     </div>
    </div>
  )
}

export default Login
