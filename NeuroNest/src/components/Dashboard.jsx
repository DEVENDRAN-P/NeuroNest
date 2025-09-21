import React from 'react';
import './Dashboard.css'; 
const Dashboard = () => {
  return (
    <div className="dashboard-page">
      <h2>Your Personal Dashboard</h2>
      <div className="dashboard-content">
        <div className="dashboard-card welcome-card">
          <h3>Welcome Back, [User Name]!</h3>
          <p>Let's check in on your progress. Your well-being is our priority.</p>
        </div>
        <div className="dashboard-card analytics-card">
          <h3>Mood Trends</h3>
          {/* Placeholder for a chart or graph */}
          <div className="chart-placeholder">
            <p>Mood data over the last 7 days will be displayed here.</p>
          </div>
        </div>
        <div className="dashboard-card summary-card">
          <h3>Conversation Summary</h3>
          <p>You've had 5 conversations this week. Your top topics were stress and productivity.</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;