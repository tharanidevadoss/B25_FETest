import React from 'react'
import { Navigate } from 'react-router-dom';

const Protect = ({children}) => {
    // alert("Hi")
    // const navigate=useNavigate();
    // localstorage.setitem("token")="sathya"
    const token=localStorage.getItem("token");
    console.log({children});
    
    return token?children:<Navigate to="/login"/>
 
}

export default Protect;
