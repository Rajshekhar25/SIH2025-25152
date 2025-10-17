import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCheckCircle, FaClock, FaIdCard, FaFileUpload, FaDatabase, FaBrain, FaMapMarkerAlt, FaAward } from 'react-icons/fa';

const StatusStepper = ({ documentsUploaded = false }) => {
  const navigate = useNavigate();

  const steps = [
    {
      id: 1,
      title: 'Aadhaar e-KYC',
      icon: FaIdCard,
      status: 'complete'
    },
    {
      id: 2,
      title: 'Document Scan',
      icon: FaFileUpload,
      status: documentsUploaded ? 'complete' : 'pending',
      hasButton: !documentsUploaded
    },
    {
      id: 3,
      title: 'Database Cross-Check',
      icon: FaDatabase,
      status: documentsUploaded ? 'complete' : 'pending'
    },
    {
      id: 4,
      title: 'AI Eligibility Score',
      icon: FaBrain,
      status: documentsUploaded ? 'complete' : 'pending'
    },
    {
      id: 5,
      title: 'Geo-Verification',
      icon: FaMapMarkerAlt,
      status: 'pending'
    },
    {
      id: 6,
      title: 'Final Decision',
      icon: FaAward,
      status: documentsUploaded ? 'approved' : 'pending'
    }
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'complete':
        return <FaCheckCircle className="text-green-500" />;
      case 'approved':
        return <FaCheckCircle className="text-green-500" />;
      default:
        return <FaClock className="text-gray-400" />;
    }
  };

  const getStepStyle = (status) => {
    switch (status) {
      case 'complete':
        return 'bg-green-50 border-green-200';
      case 'approved':
        return 'bg-green-50 border-green-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="space-y-4">
      {steps.map((step, index) => {
        const StepIcon = step.icon;
        return (
          <div
            key={step.id}
            className={`p-4 rounded-lg border-2 ${getStepStyle(step.status)} transition-all duration-200`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0">
                  <StepIcon className="text-2xl text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">{step.title}</h3>
                  <div className="flex items-center space-x-2 mt-1">
                    {getStatusIcon(step.status)}
                    <span className="text-sm text-gray-600">
                      {step.status === 'complete' ? 'Completed' : 
                       step.status === 'approved' ? 'Approved' : 'Pending'}
                    </span>
                  </div>
                </div>
              </div>
              
              {step.hasButton && (
                <button
                  onClick={() => navigate('/upload-documents')}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
                >
                  Upload Documents
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StatusStepper;