import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="logo">
              <span className="logo-icon">N</span>
              <span className="logo-text">NeuroNest</span>
            </div>
            <p className="footer-description">
              Supporting student mental health through AI-powered conversations and real-time mood tracking.
            </p>
          </div>
          
          <div className="footer-links">
            <div className="footer-column">
              <h4 className="footer-title">Resources</h4>
              <ul className="footer-list">
                <li><a href="#" className="footer-link">Crisis Hotline</a></li>
                <li><a href="#" className="footer-link">Counseling Services</a></li>
                <li><a href="#" className="footer-link">Self-Help Tools</a></li>
                <li><a href="#" className="footer-link">Mental Health Articles</a></li>
              </ul>
            </div>
            
            <div className="footer-column">
              <h4 className="footer-title">Support</h4>
              <ul className="footer-list">
                <li><a href="#" className="footer-link">Privacy Policy</a></li>
                <li><a href="#" className="footer-link">Terms of Service</a></li>
                <li><a href="#" className="footer-link">Contact Us</a></li>
                <li><a href="#" className="footer-link">FAQ</a></li>
              </ul>
            </div>
            
            <div className="footer-column">
              <h4 className="footer-title">Emergency Help</h4>
              <div className="emergency-info">
                <div className="emergency-item">
                  <strong>Crisis Text Line</strong>
                  <p>Text HOME to 741741</p>
                </div>
                <div className="emergency-item">
                  <strong>National Suicide Prevention</strong>
                  <p>Call 988</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p className="footer-copyright">
            © 2024 NeuroNest. All rights reserved. • Your privacy and well-being are our priority.
          </p>
          <div className="footer-notice">
            <p>This is a temporary development preview, and these links are not for public use. Deploy your app for secure sharing or use an invite link.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
