import React, { useState } from 'react'
import { Mail, Lock } from 'lucide-react'
import api from '../../utils/axiosInstance'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/authContext'

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { login } = useAuth()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const res = await api.post('/api/auth/login', form)
      const data = res.data
      if (data.token && data.refreshToken) {
        login(data.token, data.refreshToken)
        navigate('/')
      } else {
        setError('Login failed: Invalid response')
      }
    } catch (err) {
      if (err.response && err.response.data && err.response.data.error) {
        setError(err.response.data.error)
      } else {
        setError('Login failed')
      }
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-blue-300 p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md bg-white rounded-lg shadow-lg p-8 space-y-6">
        <h2 className="text-2xl font-bold text-center text-blue-700 mb-4">Login</h2>
        {error && <div className="text-red-500 text-center">{error}</div>}
        <div className="flex items-center border rounded px-3 py-2 focus-within:ring-2 focus-within:ring-blue-400">
          <Mail className="text-blue-500 mr-2" size={20} />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full outline-none bg-transparent"
            required
          />
        </div>
        <div className="flex items-center border rounded px-3 py-2 focus-within:ring-2 focus-within:ring-blue-400">
          <Lock className="text-blue-500 mr-2" size={20} />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="w-full outline-none bg-transparent"
            required
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded transition-colors"
        >
          Login
        </button>
      </form>
    </div>
  )
}

export default Login