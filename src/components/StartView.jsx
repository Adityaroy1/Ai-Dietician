import React from 'react';

export default function StartView({ onStart }) {
  return (
    <div className="view">
      <div style={{ textAlign: 'center' }}>
        <h1><i className="fas fa-apple-alt"></i> Welcome to AI Dietician Pro</h1>
        <p style={{ fontSize: '1.2rem', lineHeight: 1.7, marginBottom: 30, color: '#555' }}>
          Your intelligent health assistant. We analyze your unique biometrics to create a scientific,
          personalized nutrition plan — now with a live Gemini AI assistant.
        </p>
      </div>

      <div className="info-grid">
        <div className="info-item">
          <h3><i className="fas fa-user-md" style={{ color: 'var(--primary)' }}></i> What does a Dietician do?</h3>
          <p>A dietician is an expert in human nutrition. They assess your health needs and formulate
          personalized meal plans to help you achieve weight loss, muscle gain, or maintenance goals.</p>
        </div>
        <div className="info-item">
          <h3><i className="fas fa-robot" style={{ color: 'var(--primary)' }}></i> Why use AI Dietician?</h3>
          <p>We use gold-standard medical algorithms (Mifflin-St Jeor) for instant metabolic calculations,
          plus a live Gemini AI chat to answer your questions 24/7 — completely free.</p>
        </div>
      </div>

      <h3 style={{ marginTop: 25, borderBottom: '2px solid #eee', paddingBottom: 10 }}>Key Advantages:</h3>
      <ul className="feature-list">
        <li><i className="fas fa-check-circle" style={{ color: 'var(--primary)' }}></i> Personalized Calorie Targets</li>
        <li><i className="fas fa-check-circle" style={{ color: 'var(--primary)' }}></i> Accurate BMI &amp; BMR Analysis</li>
        <li><i className="fas fa-check-circle" style={{ color: 'var(--primary)' }}></i> Custom Macro-Nutrient Splits</li>
        <li><i className="fas fa-check-circle" style={{ color: 'var(--primary)' }}></i> Tailored Meal Suggestions</li>
        <li><i className="fas fa-check-circle" style={{ color: 'var(--primary)' }}></i> Hydration &amp; Activity Guides</li>
        <li><i className="fas fa-check-circle" style={{ color: 'var(--primary)' }}></i> <strong>Live Gemini AI Chat</strong></li>
      </ul>

      <button className="btn" onClick={onStart} style={{ marginTop: 40, fontSize: '1.2rem' }}>
        Generate My Plan <i className="fas fa-arrow-right"></i>
      </button>
    </div>
  );
}
