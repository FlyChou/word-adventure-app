import React from 'react';
import './StarCounter.css';

const StarCounter = ({ count }) => (
  <div className="star-counter">
    <span className="star-icon">⭐</span>
    <span className="star-count">{count}</span>
  </div>
);

export default StarCounter;
