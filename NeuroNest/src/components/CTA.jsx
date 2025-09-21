import React from 'react'
import './CTA.css'

const CTA = () => {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-content">
          <h2 className="cta-title">Ready to Start Your Mental Health Journey?</h2>
          <p className="cta-description">
            Join thousands of students who are already using NeuroNest to improve their mental well-being.
          </p>
          <div className="cta-actions">
            <button className="btn btn-primary">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 2L11 13"/>
                <polygon points="22,2 15,22 11,13 2,9"/>
              </svg>
              Get Started Now
            </button>
            <button className="btn btn-secondary">Browse Resources</button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CTA
