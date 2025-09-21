import React from 'react';
import './Resources.css';

const Resources = () => {
  return (
    <div className="resources-page">
      <h2>Helpful Resources</h2>
      <p>Explore articles, guided meditations, and exercises to support your mental well-being.</p>
      <div className="resource-list">
        <div className="resource-item">
          <h3>Article: Managing Anxiety</h3>
          <p>Learn practical techniques to cope with anxious thoughts and feelings.</p>
          <a href="#">Read More</a>
        </div>
        <div className="resource-item">
          <h3>Meditation: 10-Minute Mindful Breathing</h3>
          <p>A simple audio guide to help you find calm and focus.</p>
          <a href="#">Listen Now</a>
        </div>
        <div className="resource-item">
          <h3>Exercise: Journaling for Reflection</h3>
          <p>Prompts and tips to start a reflective journaling practice.</p>
          <a href="#">Explore</a>
        </div>
      </div>
    </div>
  );
};

export default Resources;