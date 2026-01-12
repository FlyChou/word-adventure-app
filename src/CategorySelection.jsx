import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { data } from './data';
import { getCurrentUser, getWordsForReview } from './users';
import './CategorySelection.css';

const categoryIcons = {
  animals: '🐾',
  fruits: '🍎',
  vehicles: '🚗',
  sweets: '🍩',
  shapes: '🔺',
  colors: '🎨',
  review: '🔁',
};

const CategorySelection = () => {
  const [user, setUser] = useState(getCurrentUser());
  const [reviewWords, setReviewWords] = useState([]);

  useEffect(() => {
    if (user) {
      setReviewWords(getWordsForReview(user.username));
    }
  }, [user]);

  const categories = Object.keys(data);

  return (
    <div className="category-selection-container">
      <h1 className="main-title">Let's Learn!</h1>
      <h2 className="subtitle">Choose a category to start the fun!</h2>
      <div className="category-grid">
        {reviewWords.length > 0 && (
          <Link to={`/category/review`} key="review" className="category-card review-card">
            <div className="category-card-icon">{categoryIcons.review}</div>
            <div className="category-card-name">Review</div>
          </Link>
        )}
        {categories.map((category) => (
          <Link to={`/category/${category}`} key={category} className="category-card">
            <div className="category-card-icon">{categoryIcons[category]}</div>
            <div className="category-card-name">{category.charAt(0).toUpperCase() + category.slice(1)}</div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CategorySelection;
