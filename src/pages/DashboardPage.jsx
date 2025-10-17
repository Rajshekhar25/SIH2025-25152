import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import StatusStepper from '../components/StatusStepper';
import SchemeSuggestion from '../components/SchemeSuggestion';
import { FaArrowLeft, FaUser } from 'react-icons/fa';

const DashboardPage = () => {
  const [documentsUploaded, setDocumentsUploaded] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if documents were uploaded
    const uploadStatus = localStorage.getItem('documentsUploaded');
    if (uploadStatus === 'true') {
      setDocumentsUploaded(true);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate('/')}
              className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 transition-colors duration-200"
            >
              <FaArrowLeft />
              <span>Back to Home</span>
            </button>
            <div className="text-2xl font-bold text-gray-800">
              VanBandhu
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="bg-white rounded-xl shadow-sm border p-6 mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <FaUser className="text-2xl text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-800">
              Welcome, Priya Sharma!
            </h1>
          </div>
          <p className="text-gray-600">
            Track your application progress and discover eligible schemes.
          </p>
        </div>

        {/* Application Status */}
        <div className="bg-white rounded-xl shadow-sm border p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Application Progress
          </h2>
          <StatusStepper documentsUploaded={documentsUploaded} />
        </div>

        {/* Scheme Suggestion - Only show when approved */}
        {documentsUploaded && <SchemeSuggestion />}

        {/* Help Section */}
        <div className="bg-blue-50 rounded-xl border border-blue-200 p-6 mt-8">
          <h3 className="text-lg font-semibold text-blue-800 mb-2">
            Need Help?
          </h3>
          <p className="text-blue-700 mb-4">
            Our support team is here to assist you throughout the process.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200">
              Call Support: 1800-XXX-XXXX
            </button>
            <button className="bg-white border border-blue-600 text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200">
              Email Support
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;