import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaBusinessTime, FaGraduationCap, FaHome } from 'react-icons/fa';

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800">
      {/* Header */}
      <header className="flex justify-between items-center p-6 text-white">
        <div className="text-2xl font-bold">
          VanBandhu
        </div>
        <button 
          onClick={() => navigate('/dashboard')}
          className="text-blue-200 hover:text-white transition-colors duration-200"
        >
          Check Application Status
        </button>
      </header>

      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center px-6 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-8 leading-tight">
          Unlock Your Future: <br />
          <span className="text-yellow-300">Find the Right Support</span> <br />
          with VanBandhu
        </h1>
        
        <button 
          onClick={() => navigate('/verify-aadhaar')}
          className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-4 px-8 rounded-full text-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
        >
          Check Eligibility & Find Schemes
        </button>
      </div>

      {/* Information Cards */}
      <div className="px-6 pb-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 text-center text-white hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2">
            <div className="flex justify-center mb-4">
              <FaBusinessTime className="text-4xl text-yellow-300" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Income Generation</h3>
            <p className="text-blue-100">Support for starting your business</p>
          </div>

          {/* Card 2 */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 text-center text-white hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2">
            <div className="flex justify-center mb-4">
              <FaGraduationCap className="text-4xl text-yellow-300" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Skill Development</h3>
            <p className="text-blue-100">Training for better job opportunities</p>
          </div>

          {/* Card 3 */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 text-center text-white hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2">
            <div className="flex justify-center mb-4">
              <FaHome className="text-4xl text-yellow-300" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Infrastructure Support</h3>
            <p className="text-blue-100">Improving your community</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;