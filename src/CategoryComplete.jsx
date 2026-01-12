import React from 'react';
import { useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import './CategoryComplete.css';

const CategoryComplete = ({ category, starsEarned, username }) => {
  const navigate = useNavigate();

  React.useEffect(() => {
    // Fun confetti burst!
    confetti({
      particleCount: 200,
      spread: 100,
      origin: { y: 0.5 },
      colors: ['#FF85A1', '#4CC9F0', '#FFD166', '#FFFFFF']
    });
  }, []);

  return (
    <div className="category-complete-container">
      <h2 className="complete-title">Way to go, {username}!</h2>
      <p className="complete-message">
        You finished the {category} category and earned {starsEarned} stars! ✨
      </p>
      <div className="complete-buttons">
        <button onClick={() => navigate(`/category/${category}`)} className="button-replay">
          Play Again
        </button>
        <button onClick={() => navigate('/')} className="button-home">
          Choose New Category
        </button>
      </div>
    </div>
  );
};

export default CategoryComplete;
