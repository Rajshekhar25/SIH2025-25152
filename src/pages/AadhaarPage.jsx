import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaShieldAlt, FaSpinner } from 'react-icons/fa';

const AadhaarPage = () => {
  const [aadhaarNumber, setAadhaarNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleAadhaarChange = (e) => {
    const value = e.target.value.replace(/\D/g, ''); // Only allow digits
    if (value.length <= 12) {
      setAadhaarNumber(value);
    }
  };

  const handleVerifyOTP = () => {
    if (aadhaarNumber.length === 12) {
      setIsLoading(true);
      // Simulate 2-second loading
      setTimeout(() => {
        setIsLoading(false);
        navigate('/dashboard');
      }, 2000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800 flex items-center justify-center px-6">
      <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <FaShieldAlt className="text-5xl text-blue-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Begin Your Journey
          </h1>
          <p className="text-gray-600">
            with a Quick Verification
          </p>
        </div>

        {/* Form */}
        <div className="space-y-6">
          <div>
            <label htmlFor="aadhaar" className="block text-sm font-medium text-gray-700 mb-2">
              Aadhaar Number
            </label>
            <input
              type="text"
              id="aadhaar"
              value={aadhaarNumber}
              onChange={handleAadhaarChange}
              placeholder="Enter your 12-digit Aadhaar number"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200"
              maxLength={12}
            />
            <p className="text-xs text-gray-500 mt-1">
              {aadhaarNumber.length}/12 digits
            </p>
          </div>

          <button
            onClick={handleVerifyOTP}
            disabled={aadhaarNumber.length !== 12 || isLoading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 flex items-center justify-center"
          >
            {isLoading ? (
              <>
                <FaSpinner className="animate-spin mr-2" />
                Verifying...
              </>
            ) : (
              'Verify with OTP'
            )}
          </button>
        </div>

        {/* Security Note */}
        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-800">
            <FaShieldAlt className="inline mr-2" />
            Your information is secure and encrypted. We follow government data protection standards.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AadhaarPage;