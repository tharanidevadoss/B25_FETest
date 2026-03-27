import React, { useEffect } from 'react'

const Home = () => {
  useEffect(()=>{
    localStorage.removeItem("token")
  })
  return (
    <div>
      <h1 className='bg-amber-500'>Home</h1>
    </div>
  )
}

export default Home
