import React, { useState } from 'react';
import USMap from './components/USMap';
import CharacterCreation from './components/CharacterCreation';
import ProfileCard from './components/ProfileCard';
import './App.css';
import './components/CharacterCreation.css';

function App() {
  const [selectedState, setSelectedState] = useState(null);
  const [playerProfile, setPlayerProfile] = useState(null);
  const [showCreation, setShowCreation] = useState(true);
  const [showProfileModal, setShowProfileModal] = useState(false);

  const handleStateClick = (state) => {
    setSelectedState(state);
  };

  const handleCreationComplete = (profile) => {
    setPlayerProfile(profile);
    setShowCreation(false);
  };

  return (
    <div className="App">
      <USMap onStateClick={handleStateClick} />
      {selectedState && (
        <div style={{
          textAlign: 'center',
          padding: '10px',
          fontSize: '1.1rem',
          color: '#2c3e50'
        }}>
          Selected: <strong>{selectedState.name}</strong> ({selectedState.id})
        </div>
      )}

      {/* Character creation modal */}
      {showCreation && (
        <CharacterCreation onComplete={handleCreationComplete} />
      )}

      {/* View Profile button */}
      {playerProfile && !showCreation && (
        <button
          className="view-profile-btn"
          onClick={() => setShowProfileModal(true)}
        >
          View Profile
        </button>
      )}

      {/* Profile view modal */}
      {showProfileModal && playerProfile && (
        <div className="modal-overlay" onClick={() => setShowProfileModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="profile-modal-body">
              <ProfileCard profile={playerProfile} />
            </div>
            <div className="profile-modal-footer">
              <button
                className="btn btn-next"
                onClick={() => setShowProfileModal(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
