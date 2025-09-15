import React from 'react'
import { Routes, Route } from 'react-router-dom';
import Homepage from './pages/Homepage'
import Registerpage from './pages/Registaerpage'
import Blogpage from './pages/Blogpage'
import Allblogpage from './pages/Allblogpage'
import './App.css'

function App() {
 

  return (
    <>
    <Routes>
      <Route path="/" element={<Homepage />} />
     <Route path="/Homepage" element={<Homepage />} />
        <Route path="/Registerpage" element={   <Registerpage/>}/>
        <Route path="/Blogpage" element={<Blogpage />} />
        <Route path="/Allblogpage" element={<Allblogpage />} /> 
      </Routes>
    
    
     
    </>
  )
}

export default App
