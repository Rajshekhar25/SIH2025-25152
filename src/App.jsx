import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <div className="hero-content">
          <h1 className="hero-title">
            SIH 2025 Project
          </h1>
          <p className="hero-subtitle">
            Smart India Hackathon 2025 - Innovation for India
          </p>
          <div className="hero-description">
            <p>
              Building tomorrow's solutions today. Our team is working on innovative 
              technology solutions to address real-world challenges and contribute 
              to India's digital transformation.
            </p>
          </div>
          <div className="cta-buttons">
            <button className="cta-button primary">
              Learn More
            </button>
            <button className="cta-button secondary">
              View Demo
            </button>
          </div>
        </div>
      </header>
      
      <section className="features-section">
        <div className="container">
          <h2>Our Solution</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>🚀 Innovation</h3>
              <p>Cutting-edge technology solutions designed for real-world impact</p>
            </div>
            <div className="feature-card">
              <h3>🎯 Problem Solving</h3>
              <p>Addressing critical challenges with creative and practical approaches</p>
            </div>
            <div className="feature-card">
              <h3>🌟 Impact</h3>
              <p>Creating meaningful change for communities and society</p>
            </div>
          </div>
        </div>
      </section>
      
      <footer className="App-footer">
        <p>&copy; 2025 SIH Team. Building the future of India.</p>
      </footer>
    </div>
  );
}

export default App;