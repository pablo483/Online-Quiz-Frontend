import React, { useEffect, useState } from 'react'
import api from '../utils/axiosInstance'
import { Folder, Tag, Hash, Pencil, Trash2, Plus, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/authContext'
import { toast } from 'react-toastify'


const Category = () => {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editMode, setEditMode] = useState(false)
  const [form, setForm] = useState({ name: '', type: '' })
  const [selectedId, setSelectedId] = useState(null)
  const navigate = useNavigate()
  const { getRole } = useAuth()
  
  const role = getRole && getRole()
  const isPrivileged = role === 'ROLE_ADMIN' || role === 'ROLE_SUPER_ADMIN'

  const fetchCategories = async () => {
    setLoading(true)
    try {
      const res = await api.get('/api/categories')
      setCategories(res.data)
      setError('')
    } catch (err) {
      setError('Failed to load categories')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCategories()
  }, [])

  const openAddModal = () => {
    setForm({ name: '', type: '' })
    setEditMode(false)
    setSelectedId(null)
    setModalOpen(true)
  }

  const openEditModal = (cat) => {
    setForm({ name: cat.name, type: cat.type })
    setEditMode(true)
    setSelectedId(cat.id)
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
    setForm({ name: '', type: '' })
    setSelectedId(null)
    setEditMode(false)
  }

  const handleFormChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editMode) {
        await api.put(`/api/categories/${selectedId}`, {
          name:form.name,
          type:form.type.toUpperCase()
        })
        toast.success('Category updated successfully')
      } else {
        //uppercase the type
        
        await api.post('/api/categories', {
            name:form.name,
            type:form.type.toUpperCase()
        })
        toast.success('Category added successfully')
      }
      closeModal()
      fetchCategories()
    } catch (err) {
      const msg = (err?.response?.data?.message) || (typeof err?.response?.data === 'string' ? err.response.data : null) || 'Failed to save category'
      toast.error(msg)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this category?')) return
    try {
      await api.delete(`/api/categories/${id}`)
      fetchCategories()
      toast.success('Category deleted successfully')
    } catch (err) {
      toast.error('Please, delete subcategory first')
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <span className="ml-4 text-blue-700 font-semibold text-lg">Loading categories...</span>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <span className="text-red-500 text-lg font-semibold mb-2">{error}</span>
        <button onClick={() => window.location.reload()} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">Retry</button>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-8 px-4 bg-white">
      <h2 className="text-3xl font-bold text-gray-800 text-center mb-8 flex items-center justify-center gap-4">
        Categories
        {isPrivileged && (
          <button onClick={openAddModal} className="ml-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full p-2 transition" title="Add Category">
            <Plus size={24} />
          </button>
        )}
      </h2>
      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-w-6xl mx-auto">
        {categories.map((cat) => (
          <div key={cat.id} className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center hover:scale-105 transition-transform cursor-pointer border border-gray-200 relative" onClick={() => navigate(`/subcategory/${cat.id}`)}>
            <Folder className="text-blue-600 mb-3" size={40} />
            {/* <div className="flex items-center mb-2">
              <Hash className="text-gray-400 mr-2" size={18} />
              <span className="text-lg font-semibold text-blue-800">{cat.id}</span>
            </div> */}
            <div className="flex items-center mb-2">
              <Tag className="text-gray-400 mr-2" size={18} />
              <span className="text-xl font-bold text-gray-800">{cat.name}</span>
            </div>
            <div className="flex items-center mb-2">
              <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-medium uppercase tracking-wide">{cat.type}</span>
            </div>
            {isPrivileged && (
              <div className="absolute top-2 right-2 flex gap-2 z-10" onClick={e => e.stopPropagation()}>
                <button onClick={() => openEditModal(cat)} className="bg-yellow-100 hover:bg-yellow-200 text-yellow-700 rounded-full p-1" title="Edit">
                  <Pencil size={18} />
                </button>
                <button onClick={() => handleDelete(cat.id)} className="bg-red-100 hover:bg-red-200 text-red-700 rounded-full p-1" title="Delete">
                  <Trash2 size={18} />
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
      {/* Modal for Add/Edit */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md relative">
            <button onClick={closeModal} className="absolute top-2 right-2 text-gray-400 hover:text-gray-600">
              <X size={24} />
            </button>
            <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">{editMode ? 'Edit Category' : 'Add Category'}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-1">Name</label>
                <input type="text" name="name" value={form.name} onChange={handleFormChange} className="w-full border rounded px-3 py-2 outline-none focus:ring-2 focus:ring-blue-600" required />
              </div>
              <div>
                <label className="block text-gray-700 mb-1">Type</label>
                <input type="text" name="type" value={form.type} onChange={handleFormChange} className="w-full border rounded px-3 py-2 outline-none focus:ring-2 focus:ring-blue-600" required />
              </div>
              <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded transition-colors">
                {editMode ? 'Update' : 'Add'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Category