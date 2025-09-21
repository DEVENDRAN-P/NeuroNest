import React from 'react';
import './Emergency.css';

const Emergency = () => {
  return (
    <div className="emergency-container">
      <div className="emergency-content">
        <h1>Immediate Help</h1>
        <p>If you are experiencing a mental health crisis, please reach out to one of the following resources immediately. Your well-being is the top priority.</p>
        
        <div className="helpline-list">
          <div className="helpline-item">
            <h3>Crisis Text Line</h3>
            <p>Text HOME to 741741 from anywhere in the US, anytime, about any type of crisis.</p>
            <a href="sms:741741" className="helpline-button">Text Now</a>
          </div>
          
          <div className="helpline-item">
            <h3>National Suicide Prevention Lifeline</h3>
            <p>Call or text 988 anytime in the US and Canada to connect with a trained crisis counselor.</p>
            <a href="tel:988" className="helpline-button">Call 988</a>
          </div>
          
          <div className="helpline-item">
            <h3>The Trevor Project</h3>
            <p>A crisis intervention and suicide prevention service for LGBTQ young people.</p>
            <a href="tel:1-866-488-7386" className="helpline-button">Call 1-866-488-7386</a>
          </div>
        </div>
        
        <p className="note">
          Please remember that this app is not a substitute for professional medical advice or treatment.
        </p>
      </div>
    </div>
  );
};

export default Emergency;