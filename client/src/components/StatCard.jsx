import React from 'react';

const StatCard = ({ label, value, type, icon }) => {
  return (
    <div className="stat-card">
      <div className={`stat-icon-box ${type}`}>
        {icon}
      </div>
      <div className="stat-info">
        <span className="stat-label">{label}</span>
        <span className="stat-value">{value}</span>
      </div>
    </div>
  );
};

export default StatCard;
