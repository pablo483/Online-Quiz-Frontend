import React, { useState } from 'react'
import { User, Mail, Lock } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import api from '../../utils/axiosInstance'
import { useAuth } from '../../context/authContext'

const Register = () => {
  const [form, setForm] = useState({ username: '', email: '', password: '' })
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { register } = useAuth()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      // Call backend API with axios
      const res = await api.post('/api/auth/register', form)
      const data = res.data
      console.log(data)
      if (data) {
        register(data.token)
        navigate('/login')
      } else {
        setError('Registration failed')
      }
    } catch (err) {
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message)
      } else {
        setError(err.message || 'Registration failed')
      }
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-blue-300 p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md bg-white rounded-lg shadow-lg p-8 space-y-6">
        <h2 className="text-2xl font-bold text-center text-blue-700 mb-4">Register</h2>
        {error && <div className="text-red-500 text-center">{error}</div>}
        <div className="flex items-center border rounded px-3 py-2 focus-within:ring-2 focus-within:ring-blue-400">
          <User className="text-blue-500 mr-2" size={20} />
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
            className="w-full outline-none bg-transparent"
            required
          />
        </div>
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
          Register
        </button>
      </form>
    </div>
  )
}

export default Register