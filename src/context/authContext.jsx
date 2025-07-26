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
    console.log(decoded)
    return decoded.role
  }

  // get username from token
  const getUsername = () => {
    const token = localStorage.getItem('accessToken')
    if (!token) return null
    const decoded = jwtDecode(token)
    return decoded.sub || decoded.username || decoded.email || null
  }

  return (
    <AuthContext.Provider value={{ accessToken, refreshToken, login, register, logout, getRole, getUsername }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
