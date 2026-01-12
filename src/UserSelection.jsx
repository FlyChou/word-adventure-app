import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUsers, addUser, deleteUser } from './users';
import { useUser } from './UserContext';
import './UserSelection.css';

const UserSelection = () => {
  const [users, setUsers] = useState(getUsers());
  const [newUser, setNewUser] = useState('');
  const navigate = useNavigate();
  const { login } = useUser();

  const handleAddUser = (e) => {
    e.preventDefault();
    if (!newUser.trim()) return;
    const result = addUser(newUser);
    if (result.success) {
      login(newUser);
      navigate('/');
    } else {
      alert(result.message);
    }
  };

  const handleSelectUser = (username) => {
    login(username);
    navigate('/');
  };

  const handleDeleteUser = (username) => {
    const confirmDelete = window.confirm(`Are you sure you want to delete ${username}? This action cannot be undone.`);
    if (confirmDelete) {
      // 1. Update the persistent storage
      deleteUser(username);
      // 2. Update the component's local state directly to trigger a re-render
      setUsers(currentUsers => currentUsers.filter(user => user.username !== username));
    }
  };

  return (
    <div className="user-selection-container">
      <h1 className="welcome-title">Skye's Word Adventure!</h1>
      <h2 className="welcome-subtitle">Who is playing today?</h2>
      <div className="user-list">
        {users.map((user) => (
          <div key={user.username} className="user-item">
            <button onClick={() => handleSelectUser(user.username)} className="user-button">
              {user.username}
            </button>
            <button onClick={() => handleDeleteUser(user.username)} className="delete-user-button">❌</button>
          </div>
        ))}
      </div>

      <form onSubmit={handleAddUser} className="add-user-form">
        <input 
          type="text" 
          value={newUser} 
          onChange={(e) => setNewUser(e.target.value)} 
          placeholder="Or create a new player" 
          className="new-user-input"
        />
        <button type="submit" className="add-user-button">Add Player</button>
      </form>
    </div>
  );
};

export default UserSelection;
