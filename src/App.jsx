import React from 'react';
import { Routes, Route, useNavigate, Navigate, Outlet } from 'react-router-dom';
import CategorySelection from './CategorySelection';
import LearningGame from './LearningGame';
import UserSelection from './UserSelection';
import Reward from './Reward';
import { useUser } from './UserContext';
import './App.css';

// Layout for the main application view when logged in
const AppLayout = () => {
  const { user, logout } = useUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1 className="app-title">Skye's Word Adventure!</h1>
        <div className="user-info">
          <span>Welcome, {user.username}!</span>
          <span>Total Stars: {user.totalStars} ⭐</span>
          <button onClick={() => navigate('/rewards')} className="rewards-button">Rewards</button>
          <button onClick={handleLogout} className="logout-button">Logout</button>
        </div>
      </header>
      <main>
        {/* Nested routes will be rendered here */}
        <Outlet />
      </main>
      <footer className="App-footer">
        <p>✨ Let's fly to new heights of learning! ✨</p>
      </footer>
    </div>
  );
};

// A component to protect routes that require authentication
const ProtectedRoute = () => {
  const { user } = useUser();
  return user ? <AppLayout /> : <Navigate to="/login" replace />;
};

// The main App component that defines the routing structure
const App = () => {
  const { user } = useUser();

  return (
    <Routes>
      <Route 
        path="/login" 
        element={user ? <Navigate to="/" replace /> : <UserSelection />} 
      />
      <Route element={<ProtectedRoute />}>
        {/* These routes are protected and will render inside AppLayout */}
        <Route path="/" element={<CategorySelection />} />
        <Route path="/category/:category" element={<LearningGame />} />
        <Route path="/rewards" element={<Reward />} />
      </Route>
      {/* Fallback route */}
      <Route path="*" element={<Navigate to={user ? "/" : "/login"} replace />} />
    </Routes>
  );
};

export default App;
