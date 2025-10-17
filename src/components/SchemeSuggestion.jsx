import React from 'react';
import { FaCheckCircle, FaGraduationCap } from 'react-icons/fa';

const SchemeSuggestion = () => {
  return (
    <div className="bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-200 rounded-xl p-6 mt-6">
      {/* Success Header */}
      <div className="flex items-center space-x-3 mb-4">
        <FaCheckCircle className="text-3xl text-green-500" />
        <h2 className="text-2xl font-bold text-green-800">
          Congratulations! You are Eligible.
        </h2>
      </div>

      {/* Description */}
      <p className="text-gray-700 mb-6">
        Based on your profile, you are a strong candidate for the following scheme:
      </p>

      {/* Scheme Card */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0">
            <FaGraduationCap className="text-3xl text-blue-600" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              Advanced Tailoring Skill Development Program
            </h3>
            <div className="space-y-2 text-gray-600">
              <p><strong>Duration:</strong> 6 months</p>
              <p><strong>Stipend:</strong> ₹5,000 per month</p>
              <p><strong>Certificate:</strong> Government recognized</p>
              <p><strong>Placement Support:</strong> Job guarantee upon completion</p>
            </div>
            
            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>What you'll learn:</strong> Advanced stitching techniques, fashion design basics, 
                pattern making, and entrepreneurship skills to start your own tailoring business.
              </p>
            </div>
          </div>
        </div>

        {/* Enroll Button */}
        <div className="mt-6 text-center">
          <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl">
            Enroll Now
          </button>
        </div>
      </div>

      {/* Additional Info */}
      <div className="mt-4 text-center">
        <p className="text-sm text-gray-600">
          Training starts next month. Limited seats available!
        </p>
      </div>
    </div>
  );
};

export default SchemeSuggestion;