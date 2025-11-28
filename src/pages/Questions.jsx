import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../utils/axiosInstance'
import { toast } from 'react-toastify'
import { Plus, X, Pencil, Trash2, ArrowLeft } from 'lucide-react'
import { useAuth } from '../context/authContext'
import 'react-toastify/dist/ReactToastify.css'

const Questions = () => {
  const { subcategoryId } = useParams()
  const navigate = useNavigate()
  const [questions, setQuestions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [attempted, setAttempted] = useState({}) // Store selected answers
  const [modalOpen, setModalOpen] = useState(false)
  const [editMode, setEditMode] = useState(false)
  const [form, setForm] = useState({
    questionText: '',
    optionA: '',
    optionB: '',
    optionC: '',
    optionD: '',
    correctAnswer: '',
    explanation: ''
  })
  const [selectedId, setSelectedId] = useState(null)
  const { getRole } = useAuth()
  
  const role = getRole && getRole()
  const isPrivileged = role === 'ROLE_ADMIN' || role === 'ROLE_SUPER_ADMIN'

  useEffect(() => {
    if (!subcategoryId) return
    const fetchQuestions = async () => {
      try {
        const res = await api.get(`/api/questions/subcategory/${subcategoryId}`)
        setQuestions(res.data)
        setError('')
      } catch (err) {
        setError('Failed to load questions')
      } finally {
        setLoading(false)
      }
    }
    
    const fetchUserAnswers = async () => {
      try {
        const res = await api.get(`/api/attempts/subcategory/${subcategoryId}/user-answers`)
        // Convert backend format to frontend format
        const convertedAttempted = {}
        Object.keys(res.data).forEach(questionId => {
          const answer = res.data[questionId]
          convertedAttempted[questionId] = {
            selectedOption: answer.selectedOption,
            correct: answer.correct
          }
        })
        setAttempted(convertedAttempted)
      } catch (err) {
        // If user is not logged in or no answers, just continue
        console.log('No previous answers found')
      }
    }
    
    fetchQuestions()
    if (!isPrivileged) {
      fetchUserAnswers()
    }
  }, [subcategoryId, isPrivileged])

  const openAddModal = () => {
    setForm({
      questionText: '',
      optionA: '',
      optionB: '',
      optionC: '',
      optionD: '',
      correctAnswer: '',
      explanation: ''
    })
    setEditMode(false)
    setSelectedId(null)
    setModalOpen(true)
  }

  const openEditModal = (q) => {
    setForm({
      questionText: q.questionText,
      optionA: q.optionA,
      optionB: q.optionB,
      optionC: q.optionC,
      optionD: q.optionD,
      correctAnswer: q.correctAnswer,
      explanation: q.explanation || ''
    })
    setEditMode(true)
    setSelectedId(q.id)
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
    setForm({
      questionText: '',
      optionA: '',
      optionB: '',
      optionC: '',
      optionD: '',
      correctAnswer: '',
      explanation: ''
    })
    setEditMode(false)
    setSelectedId(null)
  }

  const handleFormChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    // Validate form
    if (!form.questionText || !form.optionA || !form.optionB || !form.optionC || !form.optionD || !form.correctAnswer) {
      toast.error('Please fill in all fields')
      return
    }
    if (!['A', 'B', 'C', 'D'].includes(form.correctAnswer.toUpperCase())) {
      toast.error('Correct answer must be A, B, C, or D')
      return
    }
    try {
      if (editMode) {
        await api.put(`/api/questions/${selectedId}`, {
          questionText: form.questionText,
          optionA: form.optionA,
          optionB: form.optionB,
          optionC: form.optionC,
          optionD: form.optionD,
          correctAnswer: form.correctAnswer.toUpperCase(),
          explanation: form.explanation
        })
        toast.success('Question updated successfully')
      } else {
        await api.post(`/api/questions/subcategory/${subcategoryId}`, {
          questionText: form.questionText,
          optionA: form.optionA,
          optionB: form.optionB,
          optionC: form.optionC,
          optionD: form.optionD,
          correctAnswer: form.correctAnswer.toUpperCase(),
          explanation: form.explanation
        })
        toast.success('Question added successfully')
      }
      closeModal()
      // Refresh questions list
      const res = await api.get(`/api/questions/subcategory/${subcategoryId}`)
      setQuestions(res.data)
    } catch (err) {
      const msg = (err?.response?.data?.message) || (typeof err?.response?.data === 'string' ? err.response.data : null) || 'Failed to save question'
      toast.error(msg)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this question?')) return
    try {
      await api.delete(`/api/questions/${id}`)
      // Refresh questions list
      const res = await api.get(`/api/questions/subcategory/${subcategoryId}`)
      setQuestions(res.data)
      toast.success('Question deleted successfully')
    } catch (err) {
      toast.error('Failed to delete question')
    }
  }

  const handleAnswer = async (questionId, selectedOption) => {
    const alreadyAttempted = attempted[questionId]
    // Prevent re-clicking the same wrong option, allow if retrying with a different option
    if (alreadyAttempted?.correct || alreadyAttempted?.selectedOption === selectedOption) return
    // Check if user is admin - admins cannot submit answers
    if (isPrivileged) {
      toast.info('Admins cannot submit answers to questions. You can only add and manage questions.')
      return
    }
    try {
      const res = await api.post(`/api/attempts/questions/${questionId}`, {
        selectedOption: selectedOption,
      })
      const { correct, message } = res.data
      setAttempted(prev => ({
        ...prev,
        [questionId]: { selectedOption, correct },
      }))
      if (correct) {
        toast.success(`✅ ${message}`)
      } else {
        toast.error(`❌ ${message}`)
      }
    } catch (err) {
      // Check if it's a 403 Forbidden error (admin trying to answer)
      if (err.response && err.response.status === 403) {
        toast.info('Admins cannot submit answers to questions. You can only add and manage questions.')
      } else {
        toast.error('Something went wrong while submitting your answer.')
      }
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[40vh]">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
        <span className="ml-3 text-blue-700 font-semibold text-md">Loading questions...</span>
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
        Questions
        {isPrivileged && (
          <button onClick={openAddModal} className="ml-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full p-2 transition" title="Add Question">
            <Plus size={24} />
          </button>
        )}
      </h2>
      <div className="max-w-3xl mx-auto space-y-8">
        {isPrivileged && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-blue-700">
                  <strong>Admin Mode:</strong> You can view and manage questions, but cannot submit answers. Use the + button to add new questions.
                </p>
              </div>
            </div>
          </div>
        )}
        {questions.map((q, idx) => (
          <div key={q.id} className="bg-white rounded-lg shadow-md p-6 relative">
            {isPrivileged && (
              <div className="absolute top-2 right-2 flex gap-2 z-10" onClick={e => e.stopPropagation()}>
                <button onClick={() => openEditModal(q)} className="bg-yellow-100 hover:bg-yellow-200 text-yellow-700 rounded-full p-1" title="Edit">
                  <Pencil size={18} />
                </button>
                <button onClick={() => handleDelete(q.id)} className="bg-red-100 hover:bg-red-200 text-red-700 rounded-full p-1" title="Delete">
                  <Trash2 size={18} />
                </button>
              </div>
            )}
            <div className="mb-2 text-lg font-semibold text-blue-800">Q{idx + 1}: {q.questionText}</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
              {['A', 'B', 'C', 'D'].map(opt => {
                const attempt = attempted[q.id]
                const isClickedOption = attempt?.selectedOption === opt
                const isCorrect = attempt?.correct

                return (
                  <button
                    key={opt}
                    className={`px-4 py-2 rounded transition text-left ${
                      isPrivileged 
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                        : isClickedOption && isCorrect
                          ? 'bg-green-100 text-green-700'
                          : isClickedOption && !isCorrect
                            ? 'bg-red-100 text-red-700'
                            : 'bg-blue-100 hover:bg-blue-200 text-blue-700'
                    }`}
                    onClick={() => handleAnswer(q.id, opt)}
                    disabled={isPrivileged || (isClickedOption && isCorrect)} // Disable for admins or if correct
                    title={isPrivileged ? 'Admins cannot answer questions' : ''}
                  >
                    {opt}. {q[`option${opt}`]}
                  </button>
                )
              })}
            </div>
            {/* Show explanation when user answers correctly */}
            {attempted[q.id]?.correct && q.explanation && (
              <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h4 className="text-sm font-medium text-green-800">Explanation</h4>
                    <p className="text-sm text-green-700 mt-1">{q.explanation}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Modal for Add/Edit */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-md max-h-[90vh] flex flex-col">
            <div className="flex-shrink-0 p-6 border-b border-gray-200">
              <button onClick={closeModal} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
                <X size={24} />
              </button>
              <h3 className="text-2xl font-bold text-blue-700 text-center">{editMode ? 'Edit Question' : 'Add New Question'}</h3>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-gray-700 mb-1">Question Text</label>
                  <textarea 
                    name="questionText" 
                    value={form.questionText} 
                    onChange={handleFormChange} 
                    className="w-full border rounded px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400" 
                    rows="3"
                    required 
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-1">Option A</label>
                  <input 
                    type="text" 
                    name="optionA" 
                    value={form.optionA} 
                    onChange={handleFormChange} 
                    className="w-full border rounded px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400" 
                    required 
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-1">Option B</label>
                  <input 
                    type="text" 
                    name="optionB" 
                    value={form.optionB} 
                    onChange={handleFormChange} 
                    className="w-full border rounded px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400" 
                    required 
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-1">Option C</label>
                  <input 
                    type="text" 
                    name="optionC" 
                    value={form.optionC} 
                    onChange={handleFormChange} 
                    className="w-full border rounded px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400" 
                    required 
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-1">Option D</label>
                  <input 
                    type="text" 
                    name="optionD" 
                    value={form.optionD} 
                    onChange={handleFormChange} 
                    className="w-full border rounded px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400" 
                    required 
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-1">Correct Answer (A, B, C, or D)</label>
                  <input 
                    type="text" 
                    name="correctAnswer" 
                    value={form.correctAnswer} 
                    onChange={handleFormChange} 
                    className="w-full border rounded px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400" 
                    placeholder="A, B, C, or D"
                    maxLength="1"
                    required 
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-1">Explanation</label>
                  <textarea 
                    name="explanation" 
                    value={form.explanation} 
                    onChange={handleFormChange} 
                    className="w-full border rounded px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400" 
                    rows="3"
                    placeholder="Provide an explanation for the correct answer (optional)"
                  />
                </div>
                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded transition-colors">
                  {editMode ? 'Update' : 'Add Question'}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Questions
