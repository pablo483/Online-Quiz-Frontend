import { createContext, useContext, useState } from 'react'
import { jwtDecode } from 'jwt-decode'; 



const AuthContext = createContext()

function getTokensFromStorage() {
  const accessToken = localStorage.getItem('accessToken')
  const refreshToken = localStorage.getItem('refreshToken')
  return accessToken ? { accessToken, refreshToken } : { accessToken: null, refreshToken: null }
}

export function AuthProvider({ children }) {
  const [accessToken, setAccessToken] = useState(getTokensFromStorage().accessToken)
  const [refreshToken, setRefreshToken] = useState(getTokensFromStorage().refreshToken)
  

  // Call this after successful register (only accessToken)
  const register = (token) => {
    setAccessToken(token)
    setRefreshToken(null)
    localStorage.setItem('accessToken', token)
    localStorage.removeItem('refreshToken')
  }

  // Call this after successful login (accessToken and refreshToken)
  const login = (token, refresh) => {
    setAccessToken(token)
    setRefreshToken(refresh)
    localStorage.setItem('accessToken', token)
    localStorage.setItem('refreshToken', refresh)
  }

  // Logout clears everything
  const logout = () => {
    setAccessToken(null)
    setRefreshToken(null)
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
 
  }
  // role is admin or user detcode from token
  const getRole = () => {
    const token = localStorage.getItem('accessToken')
    if (!token) {
      return null
    }
    const decoded = jwtDecode(token)
    console.log('JWT decoded for role:', JSON.stringify(decoded, null, 2))
    return decoded.role
  }

  // get username from token
  const getUsername = () => {
    const token = localStorage.getItem('accessToken')
    if (!token) return null
    const decoded = jwtDecode(token)
    console.log('JWT decoded:', JSON.stringify(decoded, null, 2)) // Debug log
    
    // Try different possible username fields
    let username = decoded.username || decoded.sub || decoded.email || null
    
    // If username is 'S' or seems invalid, try to get from other fields
    if (username === 'S' || username === null) {
      console.log('Invalid username detected, trying alternative fields:', JSON.stringify(decoded, null, 2))
      // Try to get from other possible fields
      username = decoded.name || decoded.user || decoded.userId || decoded.id || null
    }
    
    console.log('Final username:', username)
    return username
  }

  // get user ID from token
  const getUserId = () => {
    const token = localStorage.getItem('accessToken')
    if (!token) return null
    const decoded = jwtDecode(token)
    console.log('JWT decoded for userId:', JSON.stringify(decoded, null, 2)) // Debug log
    console.log('Available fields in token:', Object.keys(decoded))
    console.log('User ID from token:', decoded.id)
    return decoded.id || null
  }

  return (
    <AuthContext.Provider value={{ accessToken, refreshToken, login, register, logout, getRole, getUsername, getUserId }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
