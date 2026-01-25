
import React from 'react';
import { data } from './data';
import './DiscoverMore.css';

const DiscoverMore = ({ category, currentItemName, onItemClick }) => {
    // During review sessions, we don't want to show this section.
    if (category === 'review') {
        return null;
    }

    // Find other items in the same category, excluding the current one.
    const relatedItems = (data[category] || [])
        .filter(item => item.name !== currentItemName)
        .slice(0, 5); // Show up to 5 related items.

    if (relatedItems.length === 0) {
        return null;
    }

    return (
        <div className="discover-more-container">
            <h3 className="discover-title">Discover More</h3>
            <div className="discover-grid">
                {relatedItems.map(item => (
                    <div
                        key={item.name}
                        className="discover-item-card"
                        onClick={() => onItemClick(item.name)}
                    >
                        <img src={item.image} alt={item.name} className="discover-item-image" />
                        <p className="discover-item-name">{item.name}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DiscoverMore;
