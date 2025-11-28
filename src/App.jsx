import { useState } from 'react'

import Register from './pages/auth/Register'
import Login from './pages/auth/Login'
import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './componets/Navbar'
import Home from './pages/auth/Home'
import { useAuth } from './context/authContext'
import Category from './pages/Category'
import SubCategory from './pages/SubCategory'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Questions from './pages/Questions'
import About from './pages/About'
import UserManagement from './pages/UserManagement'
import Dashboard from './pages/Dashboard'
function App() {
  const { refreshToken } = useAuth()

  return (
    <>
    
      
      <Navbar />
  
       <Routes>
       <Route path='/' element={refreshToken ? <Home /> : <Navigate to="/login" />} />
       <Route path='/category' element={refreshToken ? <Category /> : <Navigate to="/login" />} />
       <Route path='/login' element={refreshToken ? <Navigate to="/" /> : <Login />} />
     
       <Route path='/register' element={refreshToken ? <Navigate to="/" /> : <Register />} />
       <Route path='/subcategory/:categoryId' element={refreshToken ? <SubCategory /> : <Navigate to="/login" />} />
       <Route path='/questions/:categoryId/:subcategoryId' element={refreshToken ? <Questions /> : <Navigate to="/login" />} />
       <Route path='/about' element={<About />} />
       <Route path='/user-management' element={refreshToken ? <UserManagement /> : <Navigate to="/login" />} />
       <Route path='/dashboard' element={refreshToken ? <Dashboard /> : <Navigate to="/login" />} />
       </Routes>
      
        <ToastContainer position="top-right" autoClose={3000} />
   
    </>
  )
}

export default App
