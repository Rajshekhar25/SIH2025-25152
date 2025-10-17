import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AadhaarPage from './pages/AadhaarPage';
import DashboardPage from './pages/DashboardPage';
import UploadPage from './pages/UploadPage';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/verify-aadhaar" element={<AadhaarPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/upload-documents" element={<UploadPage />} />
        </Routes>
        <WhatsAppButton />
      </div>
    </Router>
  );
}

export default App;