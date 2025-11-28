import React, { useState, useEffect } from 'react'
import api from '../utils/axiosInstance'
import { toast } from 'react-toastify'
import { X } from 'lucide-react'
import { useAuth } from '../context/authContext'

const UserManagement = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const { getUsername, getUserId, getRole } = useAuth()
  
  
    const userRole = getRole && getRole()
    const isSuperAdmin = userRole === 'ROLE_SUPER_ADMIN'
  
  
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
    useEffect(() => {
      fetchUsers()
    }, [])
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 z-40" style={{ top: '64px' }}>
           <div className="bg-white h-full overflow-y-auto scroll-smooth" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
             <style jsx>{`
               div::-webkit-scrollbar {
                 display: none;
               }
             `}</style>
            {/* Header */}
            <div className="flex justify-between items-center p-4 sm:p-6 border-b border-gray-200 bg-white sticky top-0 z-10">
              <h3 className="text-xl sm:text-2xl font-bold text-blue-700">User Management</h3>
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
                              user.role === 'ADMIN' || user.role === 'SUPER_ADMIN'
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
                              (user.role === 'SUPER_ADMIN' || (user.role === 'ADMIN' && !isSuperAdmin))
                                ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                                : 'bg-red-100 hover:bg-red-200 text-red-700'
                            }`}
                            onClick={async () => {
                              if (user.role === 'SUPER_ADMIN' || (user.role === 'ADMIN' && !isSuperAdmin)) {
                                toast.info('You do not have permission to delete this user')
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
                            disabled={user.role === 'SUPER_ADMIN' || (user.role === 'ADMIN' && !isSuperAdmin)}
                            title={(user.role === 'SUPER_ADMIN' || (user.role === 'ADMIN' && !isSuperAdmin)) ? 'Not allowed to delete this user' : 'Delete user'}
                          >
                            Delete
                          </button>
                          {user.role !== 'ADMIN' && user.role !== 'SUPER_ADMIN' && (
                            <button
                              className="flex-1 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded px-2 py-1 text-xs sm:text-sm font-semibold transition"
                              onClick={async () => {
                                if (window.confirm(`Are you sure you want to promote '${user.username}' to admin? This will give them full admin privileges.`)) {
                                  try {
                                    await api.post(`/api/admin/users/${user.id}/promote`)
                                    toast.success('User promoted to admin')
                                    fetchUsers()
                                  } catch (err) {
                                    toast.error('Failed to promote user')
                                  }
                                }
                              }}
                            >
                              Promote to Admin
                            </button>
                          )}
                          {isSuperAdmin && user.role !== 'SUPER_ADMIN' && (
                            <button
                              className="flex-1 bg-purple-100 hover:bg-purple-200 text-purple-700 rounded px-2 py-1 text-xs sm:text-sm font-semibold transition"
                              onClick={async () => {
                                if (window.confirm(`Are you sure you want to promote '${user.username}' to SUPER ADMIN?`)) {
                                  try {
                                    await api.post(`/api/admin/users/${user.id}/promote-super`)
                                    toast.success('User promoted to SUPER ADMIN')
                                    fetchUsers()
                                  } catch (err) {
                                    toast.error('Failed to promote to SUPER ADMIN')
                                  }
                                }
                              }}
                            >
                              Promote to Super Admin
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
  )
}

export default UserManagement