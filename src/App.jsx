import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './pages/Login'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Register from './pages/Register'
import Userhome from './pages/Userhome'
import Myregistration from './pages/Myregistration'
import Leaderboard from './pages/Leaderboard'

function  App(){
  return (
    <BrowserRouter>
    <Routes>
      {/* <Route path='/login' element={<Login/>}></Route> */}
      {/* <Route path='/home' element={<Home/>}></Route> */}
      {/* <Route path='/reg' element={<Register/>}></Route> */}
      {/* <Route path='/userhome' element={<Userhome/>}></Route> */}
      {/* <Route path='/myreg' element={<Myregistration/>}></Route> */}
      <Route path='/' element={<Leaderboard/>}></Route>

    </Routes>
    </BrowserRouter>
  
  )
}

export default App
