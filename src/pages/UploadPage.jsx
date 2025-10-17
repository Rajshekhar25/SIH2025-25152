import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCloudUploadAlt, FaFileAlt, FaArrowLeft, FaCheckCircle } from 'react-icons/fa';

const UploadPage = () => {
  const [casteFile, setCasteFile] = useState(null);
  const [incomeFile, setIncomeFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const navigate = useNavigate();

  const handleFileChange = (e, type) => {
    const file = e.target.files[0];
    if (type === 'caste') {
      setCasteFile(file);
    } else {
      setIncomeFile(file);
    }
  };

  const handleSubmit = () => {
    if (casteFile && incomeFile) {
      setIsUploading(true);
      
      // Simulate upload process
      setTimeout(() => {
        // Set flag in localStorage
        localStorage.setItem('documentsUploaded', 'true');
        setIsUploading(false);
        navigate('/dashboard');
      }, 2000);
    }
  };

  const FileDropzone = ({ title, file, onChange, type }) => (
    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors duration-200">
      <input
        type="file"
        id={type}
        onChange={(e) => onChange(e, type)}
        className="hidden"
        accept=".pdf,.jpg,.jpeg,.png"
      />
      <label htmlFor={type} className="cursor-pointer">
        <div className="flex flex-col items-center space-y-4">
          {file ? (
            <FaCheckCircle className="text-4xl text-green-500" />
          ) : (
            <FaCloudUploadAlt className="text-4xl text-gray-400" />
          )}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">{title}</h3>
            {file ? (
              <p className="text-green-600 font-medium">{file.name}</p>
            ) : (
              <p className="text-gray-600">
                Click to upload or drag and drop<br />
                <span className="text-sm">PDF, JPG, PNG (Max 5MB)</span>
              </p>
            )}
          </div>
        </div>
      </label>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-2xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate('/dashboard')}
              className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 transition-colors duration-200"
            >
              <FaArrowLeft />
              <span>Back to Dashboard</span>
            </button>
            <div className="text-2xl font-bold text-gray-800">
              VanBandhu
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-6 py-8">
        <div className="bg-white rounded-xl shadow-sm border p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <FaFileAlt className="text-4xl text-blue-600 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Upload Your Documents
            </h1>
            <p className="text-gray-600">
              Please upload the required documents to continue your application
            </p>
          </div>

          {/* Upload Areas */}
          <div className="space-y-6 mb-8">
            <FileDropzone
              title="Caste Certificate"
              file={casteFile}
              onChange={handleFileChange}
              type="caste"
            />
            
            <FileDropzone
              title="Income Certificate"
              file={incomeFile}
              onChange={handleFileChange}
              type="income"
            />
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button
              onClick={handleSubmit}
              disabled={!casteFile || !incomeFile || isUploading}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 disabled:cursor-not-allowed"
            >
              {isUploading ? (
                <div className="flex items-center space-x-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                  <span>Uploading...</span>
                </div>
              ) : (
                'Submit Documents'
              )}
            </button>
          </div>

          {/* Requirements */}
          <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <h3 className="font-semibold text-yellow-800 mb-2">Document Requirements:</h3>
            <ul className="text-sm text-yellow-700 space-y-1">
              <li>• Documents must be clear and legible</li>
              <li>• Accepted formats: PDF, JPG, PNG</li>
              <li>• Maximum file size: 5MB per document</li>
              <li>• Ensure all information is visible and not cropped</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
};

export default UploadPage;