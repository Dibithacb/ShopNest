import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Products from './components/Products'
import Footer from './components/Footer'

const App = () => {

  const [searchTerm,setSearchTerm]=useState("")
  const handleSearch = (query)=>{
    setSearchTerm(query)
  }
  return (
    <div className='bg-gray-100 min-h-screen'>
      <Navbar onSearch={handleSearch}/>
      <Products searchTerm={searchTerm}/>
      <Footer/>
    </div>
  )
}

export default App