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
import Profile from './pages/Profile'
import Viedetails from './pages/Viedetails'
import Faceart from './pages/Faceart'
import Fashion from './pages/Fashion'
import Violin from './pages/Violin'
import Singing from './pages/Singing'
import Regdetails from './pages/Regdetails'
import Admindashboard from './pages/Admindashboard'
import Analytics from './pages/Analytics'
import Allevents from './pages/Allevents'
import Manageevents from './pages/Manageevents'
import Addevents from './pages/Addevents'
import Eventtemplate from './pages/Eventtemplate'
import Viewevents from './pages/Viewevents'
import Forgotpassword from './pages/Forgotpassword'

function  App(){
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/login' element={<Login/>}></Route>
      <Route path='/home' element={<Home/>}></Route>
      <Route path='/reg' element={<Register/>}></Route>
      <Route path='/userhome' element={<Userhome/>}></Route>
      <Route path='/myreg' element={<Myregistration/>}></Route>
      <Route path='/leaderboard' element={<Leaderboard/>}></Route>
      <Route path='/prof' element={<Profile/>}></Route>
      <Route path='/bharat' element={<Viedetails/>}></Route>
      <Route path='/faceart' element={<Faceart/>}></Route>
      <Route path='/fashion' element={<Fashion/>}></Route>
      <Route path='/violin' element={<Violin/>}></Route>
      <Route path='/sing' element={<Singing/>}></Route>
      <Route path='/regd' element={<Regdetails/>}></Route>
      <Route path='/admin' element={<Admindashboard/>}></Route>
      <Route path='/analytics' element={<Analytics/>}></Route>
      <Route path='/allevents' element={<Allevents/>}></Route>
      <Route path='/manageevents' element={<Manageevents/>}></Route>
      <Route path='/addevent' element={<Addevents/>}></Route>
      <Route path='/event/:eventId' element={<Eventtemplate />} />
      <Route path='/viewevents' element={<Viewevents />} />
      <Route path='/forgot' element={<Forgotpassword />} />


    </Routes>
    </BrowserRouter>
  
  )
}

export default App
