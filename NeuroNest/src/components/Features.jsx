import React from 'react'
import './Features.css'

const Features = () => {
  return (
    <section className="section section-alt">
      <div className="container">
        <div className="text-center">
          <h2 className="section-title">Comprehensive Mental Health Support</h2>
          <p className="section-subtitle">Everything you need for your emotional well-being journey</p>
        </div>
        
        <div className="grid grid-3">
          <div className="card">
            <div className="icon icon-blue">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
            </div>
            <h3 className="card-title">AI Conversations</h3>
            <p className="card-description">
              Chat with our empathetic AI that understands your emotions and provides personalized support and guidance.
            </p>
          </div>
          
          <div className="card">
            <div className="icon icon-green">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </div>
            <h3 className="card-title">Mood Tracking</h3>
            <p className="card-description">
              Real-time mood detection and analysis helps you understand your emotional patterns and triggers.
            </p>
          </div>
          
          <div className="card">
            <div className="icon icon-red">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 6v6l4 2"/>
              </svg>
            </div>
            <h3 className="card-title">Crisis Support</h3>
            <p className="card-description">
              Immediate detection of crisis situations with automatic alerts and connection to professional help.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Features
