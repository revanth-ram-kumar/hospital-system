import { useState } from 'react'

import Login from './Login'
import Doctors from './Doctors'
import Patients from './Patients'
import Home from './Home'
import Navbar from './Navbar'
import NotFound from './NotFound'
import SinglePatient from './SinglePatient'
import SingleDoctor from './SingleDoctor'
import ProtectedRoute from './ProtectededRoute'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {

  return(
    <>
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/doctors' element={
          <ProtectedRoute>
            <Doctors/>
          </ProtectedRoute>
        }/> 
        <Route path='/patients' element={
          <ProtectedRoute>
            <Patients/>
          </ProtectedRoute>
        }/>
        <Route path='/patients/:id' element={<SinglePatient/>}/>
        <Route path='/doctors/:id' element={<SingleDoctor/>}/>
        <Route path='*' element={<NotFound/>}/>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
