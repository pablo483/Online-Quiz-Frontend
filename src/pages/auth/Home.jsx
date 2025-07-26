import React from 'react'
import { BookOpen, Flame, Users } from 'lucide-react'

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 -z-10 animate-gradient bg-gradient-to-br from-blue-200 via-blue-100 to-purple-200" style={{backgroundSize:'200% 200%'}} />
      <div className="bg-white bg-opacity-90 rounded-3xl shadow-2xl p-10 max-w-2xl w-full flex flex-col items-center relative overflow-hidden">
        <div className="z-10 flex flex-col items-center">
          {/* Animated Brain Emoji with Constant Movement */}
          <div className="text-7xl mb-4 animate-brain-movement drop-shadow-lg">🧠</div>
          {/* Animated Heading */}
          <h1 className="text-4xl sm:text-5xl font-extrabold text-blue-700 mb-2 text-center drop-shadow-lg animate-fade-in">
            Welcome to <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-gradient-text">Quiz Master!</span>
          </h1>
          <p className="text-lg sm:text-xl text-purple-700 mb-6 text-center font-semibold animate-slide-in">
            Test your knowledge. Have fun. Become a Quiz Master!
          </p>
          <div className="flex flex-wrap gap-4 justify-center mb-6">
            <span className="flex items-center gap-2 text-blue-600 bg-blue-50 px-3 py-1 rounded-full text-lg font-medium animate-fade-in-delay"><BookOpen size={22}/> Learn</span>
            <span className="flex items-center gap-2 text-pink-600 bg-pink-50 px-3 py-1 rounded-full text-lg font-medium animate-fade-in-delay2"><Flame size={22}/> Daily Fun</span>
            <span className="flex items-center gap-2 text-green-600 bg-green-50 px-3 py-1 rounded-full text-lg font-medium animate-fade-in-delay3"><Users size={22}/> Community</span>
          </div>
          <p className="text-md sm:text-lg text-gray-600 text-center mb-2 animate-fade-in-delay4">
            Ready to start? Pick a category and dive into the world of quizzes!
          </p>
        </div>
      </div>
      {/* Custom Animations */}
      <style>{`
        .animate-gradient {
          animation: gradientMove 8s ease-in-out infinite alternate;
        }
        @keyframes gradientMove {
          0% { background-position: 0% 50%; }
          100% { background-position: 100% 50%; }
        }
        .animate-brain-movement {
          animation: brainBounce 2s ease-in-out infinite;
        }
        @keyframes brainBounce {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-fade-in {
          animation: fadeIn 1.2s ease-in;
        }
        .animate-fade-in-delay {
          animation: fadeIn 1.2s 0.5s ease-in both;
        }
        .animate-fade-in-delay2 {
          animation: fadeIn 1.2s 0.8s ease-in both;
        }
        .animate-fade-in-delay3 {
          animation: fadeIn 1.2s 1.1s ease-in both;
        }
        .animate-fade-in-delay4 {
          animation: fadeIn 1.2s 1.4s ease-in both;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: none; }
        }
        .animate-slide-in {
          animation: slideIn 1.2s 0.3s cubic-bezier(.4,2,.6,1) both;
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(60px) scale(0.95); }
          to { opacity: 1; transform: none; }
        }
        .animate-gradient-text {
          background-size: 200% 200%;
          animation: gradientTextMove 4s ease-in-out infinite alternate;
        }
        @keyframes gradientTextMove {
          0% { background-position: 0% 50%; }
          100% { background-position: 100% 50%; }
        }
      `}</style>
    </div>
  )
}

export default Home