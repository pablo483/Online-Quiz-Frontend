import React, { useEffect, useState } from 'react'
import api from '../utils/axiosInstance'
import { FolderOpen, Hash, Layers, Pencil, Trash2, Plus, X, ArrowLeft } from 'lucide-react'
import { useParams } from 'react-router-dom'
import { useAuth } from '../context/authContext'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const SubCategory = () => {
  const [subcategories, setSubcategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editMode, setEditMode] = useState(false)
  const [form, setForm] = useState({ name: '' })
  const [selectedId, setSelectedId] = useState(null)
  const { categoryId } = useParams()
  const { getRole } = useAuth()
  const navigate = useNavigate()
  
  const role = getRole && getRole()
  const isPrivileged = role === 'ROLE_ADMIN' || role === 'ROLE_SUPER_ADMIN'

  const fetchSubcategories = async () => {
    setLoading(true)
    try {
      const res = await api.get(`/api/categories/${categoryId}/subcategories`)
      setSubcategories(res.data)
      setError('')
    } catch (err) {
      setError('Failed to load subcategories')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!categoryId) return
    fetchSubcategories()
  }, [categoryId])

  const openAddModal = () => {
    setForm({ name: '' })
    setEditMode(false)
    setSelectedId(null)
    setModalOpen(true)
  }

  const openEditModal = (sub) => {
    setForm({ name: sub.name })
    setEditMode(true)
    setSelectedId(sub.id)
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
    setForm({ name: '' })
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
        await api.put(`/api/categories/${categoryId}/subcategories/${selectedId}`, {
          name: form.name
        })
        toast.success('Subcategory updated successfully')
      } else {
        await api.post(`/api/categories/${categoryId}/subcategories`, {
          name: form.name
        })
        toast.success('Subcategory added successfully')
      }
      closeModal()
      fetchSubcategories()
    } catch (err) {
      const msg = (err?.response?.data?.message) || (typeof err?.response?.data === 'string' ? err.response.data : null) || 'Failed to save subcategory'
      toast.error(msg)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this subcategory?')) return
    try {
      await api.delete(`/api/categories/${categoryId}/subcategories/${id}`)
      fetchSubcategories()
      toast.success('Subcategory deleted successfully')
    } catch (err) {
      toast.error('Please, delete questions first')
    }
  }

  if (!categoryId) {
    return <div className="text-center text-gray-500 mt-8">No category selected.</div>
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[40vh]">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
        <span className="ml-3 text-blue-700 font-semibold text-md">Loading subcategories...</span>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[40vh]">
        <span className="text-red-500 text-md font-semibold mb-2">{error}</span>
        <button onClick={() => window.location.reload()} className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition">Retry</button>
      </div>
    )
  }

  return (
    <div className="min-h-[60vh] bg-gradient-to-br from-blue-50 to-blue-200 py-6 px-2">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-blue-700 hover:text-blue-900 font-semibold mb-4 px-2 py-1 rounded transition"
        title="Go Back"
      >
        <ArrowLeft size={20} />
        Back
      </button>
      <h2 className="text-2xl font-bold text-blue-700 text-center mb-6 flex items-center justify-center gap-4">
        Subcategories
        {isPrivileged && (
          <button onClick={openAddModal} className="ml-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full p-2 transition" title="Add Subcategory">
            <Plus size={24} />
          </button>
        )}
      </h2>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 max-w-4xl mx-auto">
        {subcategories.map((sub) => (
          <div key={sub.id} className="bg-white rounded-lg shadow-md p-5 flex flex-col items-center hover:scale-105 transition-transform cursor-pointer border border-blue-100 relative" onClick={() => navigate(`/questions/${categoryId}/${sub.id}`)}>
            <FolderOpen className="text-blue-400 mb-2" size={32} />
            <div className="flex items-center mb-1">
              <Layers className="text-gray-400 mr-2" size={16} />
              <span className="text-lg font-bold text-blue-600">{sub.name}</span>
            </div>
            {isPrivileged && (
              <div className="absolute top-2 right-2 flex gap-2 z-10" onClick={e => e.stopPropagation()}>
                <button onClick={() => openEditModal(sub)} className="bg-yellow-100 hover:bg-yellow-200 text-yellow-700 rounded-full p-1" title="Edit">
                  <Pencil size={18} />
                </button>
                <button onClick={() => handleDelete(sub.id)} className="bg-red-100 hover:bg-red-200 text-red-700 rounded-full p-1" title="Delete">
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
            <h3 className="text-2xl font-bold text-blue-700 mb-4 text-center">{editMode ? 'Edit Subcategory' : 'Add Subcategory'}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-1">Name</label>
                <input 
                  type="text" 
                  name="name" 
                  value={form.name} 
                  onChange={handleFormChange} 
                  className="w-full border rounded px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400" 
                  required 
                />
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

export default SubCategory