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
  const { refreshToken, logout, getRole, getUsername } = useAuth()
  const navigate = useNavigate()
  const [userModalOpen, setUserModalOpen] = useState(false)
  const [aboutModalOpen, setAboutModalOpen] = useState(false)
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  
  const handelLogout = () => {
    logout()
    navigate('/login')
  }
  
  const username = getUsername && getUsername()
  const isAdmin = getRole && getRole() === 'ROLE_ADMIN'
  
  const fetchUsers = async () => {
    setLoading(true)
    try {
      const response = await api.get('/api/admin/users')
      setUsers(response.data)
    } catch (error) {
      toast.error('Failed to fetch users')
      console.error('Error fetching users:', error)
    } finally {
      setLoading(false)
    }
  }
  
  const handleUserManageClick = () => {
    setUserModalOpen(true)
    fetchUsers()
  }
  
  return (
    <nav className="bg-blue-700 shadow-md py-3 px-2 sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 text-white font-extrabold text-2xl tracking-tight hover:text-blue-200 transition">
          <BookOpen size={28} className="text-white" />
          <span>Online Quiz</span>
        </Link>
        <div className="flex items-center gap-2">
          <Link
            to="/about"
            className="flex items-center gap-1 text-white px-3 py-1 rounded hover:bg-blue-600 transition font-semibold border border-white/20"
            title="About Us"
          >
            <Info size={18} /> About Us
          </Link>
          {refreshToken ? (
            <>
              <Link to="/" className="flex items-center gap-1 text-white px-3 py-1 rounded hover:bg-blue-600 transition">
                <HomeIcon size={18} /> Home
              </Link>
              <Link to="/category" className="flex items-center gap-1 text-white px-3 py-1 rounded hover:bg-blue-600 transition">
                <LayoutGrid size={18} /> Category
              </Link>
              {/* User Manage button for admin */}
              {isAdmin && (
                <button
                  className="flex items-center gap-1 text-white px-3 py-1 rounded hover:bg-blue-600 transition font-semibold border border-white/20"
                  title="Manage Users"
                  onClick={handleUserManageClick}
                >
                  <Users size={18} /> User Manage
                </button>
              )}
              {/* Username button */}
              {username && (
                <button
                  className="flex items-center gap-1 text-white px-3 py-1 rounded hover:bg-blue-600 transition font-semibold border border-white/20"
                  title="View Profile"
                  onClick={() => { /* future: open profile modal or page */ }}
                >
                  <User size={18} /> {username}
                </button>
              )}
              <button onClick={handelLogout} className="flex items-center gap-1 text-white px-3 py-1 rounded hover:bg-blue-600 transition">
                <LogOut size={18} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="flex items-center gap-1 text-white px-3 py-1 rounded hover:bg-blue-600 transition">
                <LogIn size={18} /> Login
              </Link>
              <Link to="/register" className="flex items-center gap-1 text-white px-3 py-1 rounded hover:bg-blue-600 transition">
                <UserPlus size={18} /> Register
              </Link>
            </>
          )}
        </div>
      </div>
      {/* About Us Modal */}
      {aboutModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-40 z-50 flex items-center justify-center">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-lg p-8 relative">
            <button onClick={() => setAboutModalOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
              <X size={24} />
            </button>
            <h3 className="text-2xl font-bold text-blue-700 mb-4 text-center">About This Quiz App</h3>
            <div className="space-y-4 text-gray-700 text-base">
              <p>
                Welcome to the <span className="font-semibold text-blue-600">Online Quiz App</span>!<br/>
                This platform lets you create, manage, and take quizzes in unlimited categories and subcategories.
              </p>
              <ul className="list-disc pl-6">
                <li>Admins can add, edit, and delete categories, subcategories, and questions.</li>
                <li>Users can answer questions and see explanations after correct answers.</li>
                <li>Each question can only be answered once per user.</li>
                <li>New questions appear last (ascending order).</li>
                <li>Admins cannot answer questions or delete other admins.</li>
              </ul>
              <div className="bg-blue-50 border-l-4 border-blue-400 p-3 rounded">
                <span className="font-semibold text-blue-700">Want to become an admin?</span><br/>
                Please contact support below to request admin access.
              </div>
              <div className="bg-gray-50 border-l-4 border-gray-300 p-3 rounded">
                <span className="font-semibold text-gray-700">Contact Support:</span><br/>
                <span>Name: {ADMIN_CONTACT.name}</span><br/>
                <span>Phone: <a href={`tel:${ADMIN_CONTACT.phone}`} className="text-blue-600 underline">{ADMIN_CONTACT.phone}</a></span><br/>
                <span>Email: <a href={`mailto:${ADMIN_CONTACT.email}`} className="text-blue-600 underline">{ADMIN_CONTACT.email}</a></span>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* User Manage Modal */}
      {userModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-40 z-50">
          <div className="bg-white h-full overflow-y-auto scroll-smooth scrollbar-hide">
            {/* Header */}
            <div className="flex justify-between items-center p-4 sm:p-6 border-b border-gray-200 bg-white sticky top-0 z-10">
              <h3 className="text-xl sm:text-2xl font-bold text-blue-700">User Management</h3>
              <button 
                onClick={() => setUserModalOpen(false)} 
                className="text-gray-400 hover:text-gray-600 p-2"
              >
                <X size={20} className="sm:w-6 sm:h-6" />
              </button>
            </div>
            
            {/* Content */}
            <div className="p-4 sm:p-6">
              {loading ? (
                <div className="flex justify-center items-center min-h-64">
                  <div className="animate-spin rounded-full h-8 w-8 sm:h-12 sm:w-12 border-b-2 border-blue-600"></div>
                  <span className="ml-3 sm:ml-4 text-blue-700 font-semibold text-base sm:text-lg">Loading users...</span>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-3 sm:gap-4">
                    {users.map((user) => (
                      <div key={user.id} className="bg-gray-50 rounded-lg p-3 sm:p-4 border border-gray-200 hover:shadow-md transition-shadow flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between mb-2 sm:mb-3">
                            <h4 className="font-semibold text-gray-800 text-sm sm:text-lg truncate">{user.username}</h4>
                            <span className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium flex-shrink-0 ${
                              user.role === 'ADMIN' 
                                ? 'bg-red-100 text-red-700' 
                                : 'bg-green-100 text-green-700'
                            }`}>
                              {user.role}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-gray-600 mb-1 sm:mb-2 truncate">{user.email}</p>
                          <p className="text-xs text-gray-500">ID: {user.id}</p>
                        </div>
                        <div className="flex gap-2 mt-3">
                          <button
                            className={`flex-1 rounded px-2 py-1 text-xs sm:text-sm font-semibold transition ${
                              user.role === 'ADMIN' 
                                ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                                : 'bg-red-100 hover:bg-red-200 text-red-700'
                            }`}
                            onClick={async () => {
                              if (user.role === 'ADMIN') {
                                toast.info('Cannot delete another admin')
                                return
                              }
                              if (window.confirm(`Are you sure you want to delete user '${user.username}'?`)) {
                                try {
                                  await api.delete(`/api/admin/users/${user.id}`)
                                  toast.success('User deleted')
                                  fetchUsers()
                                } catch (err) {
                                  toast.error('Failed to delete user')
                                }
                              }
                            }}
                            disabled={user.role === 'ADMIN'}
                            title={user.role === 'ADMIN' ? 'Cannot delete another admin' : 'Delete user'}
                          >
                            Delete
                          </button>
                          {user.role !== 'ADMIN' && (
                            <button
                              className="flex-1 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded px-2 py-1 text-xs sm:text-sm font-semibold transition"
                              onClick={async () => {
                                try {
                                  await api.post(`/api/admin/users/${user.id}/promote`)
                                  toast.success('User promoted to admin')
                                  fetchUsers()
                                } catch (err) {
                                  toast.error('Failed to promote user')
                                }
                              }}
                            >
                              Promote to Admin
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  {users.length === 0 && !loading && (
                    <div className="text-center text-gray-500 py-8 sm:py-12">
                      <p className="text-base sm:text-lg">No users found</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar