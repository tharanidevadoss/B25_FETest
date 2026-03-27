import { useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import {Routes,Route, BrowserRouter} from 'react-router-dom';
import Home from './Components/Home';
import Login from './Components/Login';
import Dashboard from './Components/Dashboard';
import Userdetails from './Components/Userdetails';
import Register from './Components/Register';
import Protect from './Components/Protect';

function App() {

  return (
    // <h1>Hiii</h1>
  <BrowserRouter>
   <Routes>
    <Route path='/' element={<Home/>}></Route>
    <Route path='/register' element={<Register/>}></Route>
    <Route path='/login' element={<Login/>}></Route>
    <Route path='/dashboard' element={
      <Protect>
        <Dashboard/>
      </Protect>
    }></Route>
    <Route path='/userdetails' element={<Userdetails/>}></Route>
   </Routes>
   </BrowserRouter>
  )
}

export default App
