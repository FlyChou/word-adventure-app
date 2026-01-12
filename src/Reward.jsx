import React from 'react';
import { getCurrentUser } from './users';
import './Reward.css';

const allRewards = [
  { id: 'sticker1', name: 'Super Star Sticker', image: 'https://em-content.zobj.net/source/apple/354/star_2b50.png', neededStars: 10 },
  { id: 'sticker2', name: 'Awesome Animal Sticker', image: 'https://em-content.zobj.net/source/apple/354/bear_1f43b.png', neededStars: 20 },
  { id: 'sticker3', name: 'Yummy Fruit Sticker', image: 'https://em-content.zobj.net/source/apple/354/strawberry_1f353.png', neededStars: 30 },
  { id: 'theme1', name: 'Ocean Blue Theme', image: 'https://em-content.zobj.net/source/apple/354/large-blue-square_1f7e6.png', neededStars: 50 },
];

const Reward = () => {
  const user = getCurrentUser();
  const unlockedRewards = allRewards.filter(reward => user.totalStars >= reward.neededStars);

  return (
    <div className="rewards-container">
      <h2 className="rewards-title">Your Rewards</h2>
      <div className="rewards-grid">
        {allRewards.map(reward => (
          <div key={reward.id} className={`reward-card ${user.totalStars >= reward.neededStars ? 'unlocked' : 'locked'}`}>
            <img src={reward.image} alt={reward.name} className="reward-image" />
            <h3 className="reward-name">{reward.name}</h3>
            {user.totalStars < reward.neededStars && (
              <div className="lock-overlay">
                <span>🔒</span>
                <p>{reward.neededStars} Stars</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reward;
