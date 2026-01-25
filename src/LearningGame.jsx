import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { data } from './data';
import ProgressBar from './ProgressBar';
import Star from './Star';
import CategoryComplete from './CategoryComplete';
import { useUser } from './UserContext';
import { updateWordProgress, getWordsForReview } from './users';
import DiscoverMore from './DiscoverMore';
import './LearningGame.css';

const shuffleArray = (array) => {
  return [...array].sort(() => Math.random() - 0.5);
};

const getAllItems = () => {
    let allItems = [];
    for (const category in data) {
        allItems = [...allItems, ...data[category]];
    }
    return allItems;
}

const LearningGame = () => {
  const { category } = useParams();
  const navigate = useNavigate();
  const { user, updateUserStars } = useUser();

  const shuffledItems = useMemo(() => {
    if (category === 'review') {
      if (user) {
        const wordsForReview = getWordsForReview(user.username);
        const allItems = getAllItems();
        const reviewItems = wordsForReview.map(reviewWord => {
            return allItems.find(item => item.name === reviewWord.word);
        }).filter(item => item); 
        return shuffleArray(reviewItems);
      }
      return [];
    } else {
      const allItems = data[category] || [];
      return shuffleArray(allItems);
    }
  }, [category, user]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [stars, setStars] = useState(0);
  const [showStar, setShowStar] = useState(false);
  const [categoryCompleted, setCategoryCompleted] = useState(false);
  const [voices, setVoices] = useState([]);

  useEffect(() => {
    const getVoices = () => {
        const availableVoices = window.speechSynthesis.getVoices();
        if (availableVoices.length > 0) {
            setVoices(availableVoices);
        }
    }
    
    getVoices();
    window.speechSynthesis.onvoiceschanged = getVoices;

    return () => {
        window.speechSynthesis.onvoiceschanged = null;
    }
  }, []);

  const speak = (text) => {
    try {
      window.speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      
      if (voices.length > 0) {
        const preferredVoices = [
            'Google UK English Female',
            'Samantha',
            'Google US English',
            'Microsoft Zira Desktop - English (United States)'
        ];

        let selectedVoice = null;
        for (const name of preferredVoices) {
            const foundVoice = voices.find(v => v.name === name && v.lang.startsWith('en'));
            if (foundVoice) {
                selectedVoice = foundVoice;
                break;
            }
        }

        if (!selectedVoice) {
            selectedVoice = voices.find(v => v.lang.startsWith('en') && v.name.includes('Female'));
        }
        if (!selectedVoice) {
            selectedVoice = voices.find(v => v.lang.startsWith('en'));
        }
        
        if (selectedVoice) {
          utterance.voice = selectedVoice;
        }
      }

      utterance.pitch = 1.1;
      utterance.rate = 0.95;

      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.error("Speech synthesis failed.", e);
    }
  };

  const currentQuestion = useMemo(() => {
    if (!shuffledItems.length || currentIndex >= shuffledItems.length) {
      return null;
    }

    const correctAnswer = shuffledItems[currentIndex];

    const allPossibleItems = (category === 'review')
        ? getAllItems()
        : (data[category] || []);

    const wrongOptions = shuffleArray(
      allPossibleItems.filter((item) => item.name !== correctAnswer.name)
    ).slice(0, 3);

    const options = shuffleArray([correctAnswer, ...wrongOptions]);
    return { correctAnswer, options };
  }, [currentIndex, shuffledItems, category]);

  useEffect(() => {
    if (currentQuestion) {
      speak(currentQuestion.correctAnswer.name);
    }
  }, [currentQuestion, voices]);

  const playSound = (sound) => {
    try {
      const audio = new Audio(sound);
      audio.play();
    } catch (e) {
      console.log(e);
    }
  };

  const handleOptionClick = (option) => {
    if (selectedOption) return;

    setSelectedOption(option);
    const correct = option.name === currentQuestion.correctAnswer.name;
    setIsCorrect(correct);

    if (user) {
      updateWordProgress(user.username, currentQuestion.correctAnswer.name, correct);
    }

    if (correct) {
      setStars((s) => s + 1);
      setShowStar(true);
      setTimeout(() => setShowStar(false), 1500);
      playSound('/correct.mp3');
    } else {
      playSound('/incorrect.mp3');
    }

    setTimeout(() => {
      if (currentIndex + 1 < shuffledItems.length) {
        setCurrentIndex((i) => i + 1);
      } else {
        if (user) {
            updateUserStars(user.username, stars + (correct ? 1 : 0));
        }
        setCategoryCompleted(true);
      }
      setSelectedOption(null);
      setIsCorrect(null);
    }, 1200);
  };

  if (categoryCompleted) {
    return <CategoryComplete category={category} starsEarned={stars} username={user?.username} />;
  }

  if (!shuffledItems.length && category === 'review') {
    return (
        <div className="learning-game-container">
            <div className="game-header">
                <button onClick={() => navigate('/')} className="back-button">←</button>
            </div>
            <div className="all-done-message">
                <h2>All caught up!</h2>
                <p>You've reviewed all the words for now. Come back later for more!</p>
            </div>
        </div>
    );
  }

  if (!currentQuestion) {
    return <div>Loading questions...</div>;
  }


  return (
    <div className="learning-game-container">
      {showStar && <Star />}
      <div className="game-header">
        <button onClick={() => navigate('/')} className="back-button">←</button>
        <ProgressBar current={currentIndex + 1} total={shuffledItems.length} />
      </div>
      <div className="question-container">
        <h2 className="word-display">{currentQuestion.correctAnswer.name}</h2>
        <button
          onClick={() => speak(currentQuestion.correctAnswer.name)}
          className="sound-button"
        >
          🔊
        </button>
      </div>
      <div className="options-grid">
        {currentQuestion.options.map((option) => {
          let cardClass = 'option-card';
          if (selectedOption && option.name === selectedOption.name) {
            cardClass += isCorrect ? ' correct' : ' incorrect';
          }

          return (
            <div
              key={option.name}
              className={cardClass}
              onClick={() => handleOptionClick(option)}
            >
              <img src={option.image} alt={option.name} className="option-image" />
            </div>
          );
        })}
      </div>
      <DiscoverMore
        category={category}
        currentItemName={currentQuestion.correctAnswer.name}
        onItemClick={speak}
      />
    </div>
  );
};

export default LearningGame;
