import React from 'react'

const ADMIN_CONTACT = {
  name: 'Admin Support',
  phone: '+977-9800000000',
  email: 'admin@quizapp.com',
}

const About = () => (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-300 p-4">
    <div className="w-full max-w-2xl bg-white rounded-lg shadow-lg p-8 mx-auto">
      <h1 className="text-3xl sm:text-4xl font-bold text-blue-700 mb-6 text-center">About This Quiz App</h1>
      <div className="space-y-5 text-gray-700 text-base sm:text-lg">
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
        <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
          <span className="font-semibold text-blue-700">Want to become an admin?</span><br/>
          Please contact support below to request admin access.
        </div>
        <div className="bg-gray-50 border-l-4 border-gray-300 p-4 rounded">
          <span className="font-semibold text-gray-700">Contact Support:</span><br/>
          <span>Name: {ADMIN_CONTACT.name}</span><br/>
          <span>Phone: <a href={`tel:${ADMIN_CONTACT.phone}`} className="text-blue-600 underline">{ADMIN_CONTACT.phone}</a></span><br/>
          <span>Email: <a href={`mailto:${ADMIN_CONTACT.email}`} className="text-blue-600 underline">{ADMIN_CONTACT.email}</a></span>
        </div>
      </div>
    </div>
  </div>
)

export default About 