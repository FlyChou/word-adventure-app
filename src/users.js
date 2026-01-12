const USERS_KEY = 'wordAdventureUsers';
const CURRENT_USER_KEY = 'wordAdventureCurrentUser';

// Spaced repetition intervals in days
const repetitionIntervals = [1, 2, 4, 8, 16, 32];

// Get all users from localStorage
export const getUsers = () => {
  const usersJSON = localStorage.getItem(USERS_KEY);
  if (!usersJSON) return [];
  
  const users = JSON.parse(usersJSON);

  // Data migration: Ensure all users have a learnedWords array
  let wasModified = false;
  users.forEach(user => {
    if (!user.learnedWords) {
      user.learnedWords = [];
      wasModified = true;
    }
  });

  // If we had to fix any user object, update localStorage
  if (wasModified) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }
  
  return users;
};

// Get a single user by username
export const getUser = (username) => {
  const users = getUsers();
  return users.find(user => user.username === username) || null;
};

// Add a new user
export const addUser = (username) => {
  const users = getUsers();
  if (users.find(user => user.username === username)) {
    return { success: false, message: 'User already exists' };
  }
  const newUser = { 
    username, 
    totalStars: 0, 
    unlockedRewards: [],
    learnedWords: [], // Track learned words for spaced repetition
  };
  localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));
  return { success: true, user: newUser };
};

// Delete a user
export const deleteUser = (username) => {
  let users = getUsers();
  users = users.filter(user => user.username !== username);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  // If the deleted user is the current user, log them out
  const currentUser = getCurrentUser();
  if (currentUser && currentUser.username === username) {
    clearCurrentUser();
  }

  return { success: true };
};


// Set the current user
export const setCurrentUser = (username) => {
  localStorage.setItem(CURRENT_USER_KEY, username);
};

// Get the current user
export const getCurrentUser = () => {
  const username = localStorage.getItem(CURRENT_USER_KEY);
  if (!username) return null;
  return getUser(username);
};

// Update user's stars
export const updateUserStars = (username, starsToAdd) => {
  const users = getUsers();
  const userIndex = users.findIndex(user => user.username === username);

  if (userIndex > -1) {
    users[userIndex].totalStars += starsToAdd;
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return { success: true, newTotal: users[userIndex].totalStars };
  }
  return { success: false, message: 'User not found' };
};

// Update a word's progress for spaced repetition
export const updateWordProgress = (username, word, isCorrect) => {
  const users = getUsers();
  const userIndex = users.findIndex(u => u.username === username);
  if (userIndex === -1) return;

  let user = users[userIndex];
  // This check is now redundant because getUsers() handles it, but it's good for safety.
  if (!user.learnedWords) {
    user.learnedWords = [];
  }

  let wordData = user.learnedWords.find(w => w.word === word);

  if (wordData) { // Word already exists
    if (isCorrect) {
      wordData.strength = Math.min(wordData.strength + 1, repetitionIntervals.length - 1);
    } else {
      wordData.strength = 0; // Reset progress if incorrect
    }
    wordData.lastReviewed = new Date().toISOString();
    const intervalDays = repetitionIntervals[wordData.strength];
    const nextReviewDate = new Date();
    nextReviewDate.setDate(nextReviewDate.getDate() + intervalDays);
    wordData.dueForReview = nextReviewDate.toISOString();
  } else { // New word
    const strength = isCorrect ? 1 : 0;
    const intervalDays = repetitionIntervals[strength];
    const nextReviewDate = new Date();
    nextReviewDate.setDate(nextReviewDate.getDate() + intervalDays);

    user.learnedWords.push({
      word,
      strength,
      lastReviewed: new Date().toISOString(),
      dueForReview: nextReviewDate.toISOString(),
    });
  }

  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

// Get words that are due for review
export const getWordsForReview = (username) => {
  const user = getUser(username);
  if (!user || !user.learnedWords) return [];

  const now = new Date();
  return user.learnedWords.filter(wordData => new Date(wordData.dueForReview) <= now);
};

// Function to clear the current user (logout)
export const clearCurrentUser = () => {
  localStorage.removeItem(CURRENT_USER_KEY);
};
