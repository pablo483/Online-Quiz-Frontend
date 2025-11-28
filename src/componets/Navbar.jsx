import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/authContext'
import { LogOut, LogIn, UserPlus, LayoutGrid, BookOpen, Home as HomeIcon, User, Users, X, Info } from 'lucide-react'
import api from '../utils/axiosInstance'
import { toast } from 'react-toastify'

const ADMIN_CONTACT = {
  name: 'Admin Support',
  phone: '+977-9800000000',
  email: 'admin@quizapp.com',
}

const Navbar = () => {
  const { refreshToken, logout, getRole, getUsername, getUserId } = useAuth()
  const navigate = useNavigate()


  
  const handelLogout = () => {
    logout()
    navigate('/login')
  }
  
  const username = getUsername && getUsername()
  const userId = getUserId && getUserId()
  const userRole = getRole && getRole()
  const isPrivileged = userRole === 'ROLE_ADMIN' || userRole === 'ROLE_SUPER_ADMIN'
  

  



  
  return (
    <nav className="bg-gray-700 shadow-md py-3 px-2 sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 text-white font-extrabold text-2xl tracking-tight hover:text-gray-200 transition">
          <BookOpen size={28} className="text-white" />
          <span>Online Quiz</span>
        </Link>
        <div className="flex items-center gap-2">
         
          {refreshToken ? (
            <>
              <Link to="/" className="flex items-center gap-1 text-white px-3 py-1 rounded hover:bg-gray-600 transition">
                <HomeIcon size={18} /> Home
              </Link>
              <Link
            to="/about"
            className="flex items-center gap-1 text-white px-3 py-1 rounded hover:bg-gray-600 transition font-semibold"
            title="About Us"
          >
            <Info size={18} /> About Us
          </Link>
              <Link to="/category" className="flex items-center gap-1 text-white px-3 py-1 rounded hover:bg-gray-600 transition">
                <LayoutGrid size={18} /> Category
              </Link>
              {/* User Manage button for admin and super admin */}
              {isPrivileged && (
                <Link to="/user-management" className="flex items-center gap-1 text-white px-3 py-1 rounded hover:bg-gray-600 transition font-semibold">
                  <Users size={18} /> User Manage
                </Link>
              )}
              {/* Username button - now opens dashboard */}
              {username && (
                <a href={`http://localhost:8501/?id=${userId}&role=${userRole}`} className="flex items-center gap-1 text-white px-3 py-1 rounded hover:bg-gray-600 transition font-semibold">
                  <LayoutGrid size={18} /> {username}
                </a>
              )}
              <button onClick={handelLogout} className="flex items-center gap-1 text-white px-3 py-1 rounded hover:bg-gray-600 transition">
                <LogOut size={18} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="flex items-center gap-1 text-white px-3 py-1 rounded hover:bg-gray-600 transition">
                <LogIn size={18} /> Login
              </Link>
              <Link to="/register" className="flex items-center gap-1 text-white px-3 py-1 rounded hover:bg-gray-600 transition">
                <UserPlus size={18} /> Register
              </Link>
            </>
          )}
        </div>
      </div>
   
    </nav>
  )
}

export default Navbar