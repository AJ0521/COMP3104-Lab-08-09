// Name: Shayan Pourahmad
// Student ID: 101474651
// Lab 08 - COMP3123

import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    email: '',
    fullName: '',
    address: '',
    city: '',
    province: '',
    postalCode: ''
  });

  const [submittedData, setSubmittedData] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission with animation
    setTimeout(() => {
      setSubmittedData(formData);
      setIsSubmitting(false);
      setShowSuccess(true);
      
      // Scroll to submitted data
      setTimeout(() => {
        const element = document.querySelector('.submitted-data');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 300);
    }, 800);
  };

  const handleReset = () => {
    setFormData({
      email: '',
      fullName: '',
      address: '',
      city: '',
      province: '',
      postalCode: ''
    });
    setSubmittedData(null);
    setShowSuccess(false);
  };

  return (
    <div className="App">
      {/* Animated Background */}
      <div className="animated-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>

      {/* Header */}
      <header className="App-header">
        <div className="header-content">
          <div className="logo-icon">📝</div>
          <h1 className="header-title">
            <span className="title-main">COMP 3123</span>
            <span className="title-sub">Lab Week 10</span>
          </h1>
          <p className="header-description">Modern Data Entry Form</p>
        </div>
      </header>

      {/* Main Container */}
      <div className="main-container">
        {/* Form Card */}
        <div className="form-card">
          <div className="card-header">
            <h2 className="card-title">Enter Your Information</h2>
            <p className="card-subtitle">Fill in the details below</p>
          </div>

          <form onSubmit={handleSubmit} className="data-form">
            <div className="form-row">
              <div className="input-wrapper">
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                  placeholder=" "
                  required
                />
                <label htmlFor="email" className="form-label">
                  <span className="label-icon">✉️</span>
                  Email Address
                </label>
                <div className="input-underline"></div>
              </div>
            </div>

            <div className="form-row">
              <div className="input-wrapper">
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="form-input"
                  placeholder=" "
                  required
                />
                <label htmlFor="fullName" className="form-label">
                  <span className="label-icon">👤</span>
                  Full Name
                </label>
                <div className="input-underline"></div>
              </div>
            </div>

            <div className="form-row">
              <div className="input-wrapper">
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="form-input"
                  placeholder=" "
                  required
                />
                <label htmlFor="address" className="form-label">
                  <span className="label-icon">📍</span>
                  Street Address
                </label>
                <div className="input-underline"></div>
              </div>
            </div>

            <div className="form-row form-row-split">
              <div className="input-wrapper">
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="form-input"
                  placeholder=" "
                  required
                />
                <label htmlFor="city" className="form-label">
                  <span className="label-icon">🏙️</span>
                  City
                </label>
                <div className="input-underline"></div>
              </div>

              <div className="input-wrapper">
                <input
                  type="text"
                  id="province"
                  name="province"
                  value={formData.province}
                  onChange={handleChange}
                  className="form-input"
                  placeholder=" "
                  required
                />
                <label htmlFor="province" className="form-label">
                  <span className="label-icon">🗺️</span>
                  Province
                </label>
                <div className="input-underline"></div>
              </div>
            </div>

            <div className="form-row">
              <div className="input-wrapper">
                <input
                  type="text"
                  id="postalCode"
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleChange}
                  className="form-input"
                  placeholder=" "
                  required
                />
                <label htmlFor="postalCode" className="form-label">
                  <span className="label-icon">📮</span>
                  Postal Code
                </label>
                <div className="input-underline"></div>
              </div>
            </div>

            <button 
              type="submit" 
              className={`submit-btn ${isSubmitting ? 'submitting' : ''}`}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span className="btn-loader"></span>
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <span>Submit Form</span>
                  <span className="btn-arrow">→</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Submitted Data Card */}
        {submittedData && (
          <div className={`submitted-data ${showSuccess ? 'show' : ''}`}>
            <div className="success-header">
              <div className="success-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 6L9 17l-5-5"/>
                </svg>
              </div>
              <h3 className="success-title">Information Submitted Successfully!</h3>
              <button className="reset-btn" onClick={handleReset}>
                <span>✕</span> Reset Form
              </button>
            </div>
            
            <div className="data-grid">
              <div className="data-item">
                <div className="data-label">
                  <span className="data-icon">✉️</span>
                  Email
                </div>
                <div className="data-value">{submittedData.email}</div>
              </div>
              
              <div className="data-item">
                <div className="data-label">
                  <span className="data-icon">👤</span>
                  Full Name
                </div>
                <div className="data-value">{submittedData.fullName}</div>
              </div>
              
              <div className="data-item">
                <div className="data-label">
                  <span className="data-icon">📍</span>
                  Address
                </div>
                <div className="data-value">{submittedData.address}</div>
              </div>
              
              <div className="data-item">
                <div className="data-label">
                  <span className="data-icon">🏙️</span>
                  City
                </div>
                <div className="data-value">{submittedData.city}</div>
              </div>
              
              <div className="data-item">
                <div className="data-label">
                  <span className="data-icon">🗺️</span>
                  Province
                </div>
                <div className="data-value">{submittedData.province}</div>
              </div>
              
              <div className="data-item">
                <div className="data-label">
                  <span className="data-icon">📮</span>
                  Postal Code
                </div>
                <div className="data-value">{submittedData.postalCode}</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;