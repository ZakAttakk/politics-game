import React, { useState } from 'react';
import characters, { backgrounds, originStories, states, stateData } from '../data/characters';
import ProfileCard from './ProfileCard';
import './CharacterCreation.css';

// Allow letters (including accented/diacritical), spaces, hyphens, apostrophes
const NAME_PATTERN = /^[A-Za-zÀ-ÖØ-öø-ÿ' -]+$/;
const MAX_NAME_LENGTH = 50;

function validateName(name) {
  const trimmed = name.trim();
  if (trimmed.length === 0) return 'Please enter your candidate\'s name.';
  if (!NAME_PATTERN.test(trimmed)) return 'Name can only contain letters, spaces, hyphens, and apostrophes.';
  const words = trimmed.split(/\s+/);
  if (words.length < 2) return 'Please enter a first and last name.';
  if (words.length > 4) return 'Name can be at most 4 words.';
  return null;
}

const RACE_OPTIONS = [
  'White',
  'Black',
  'Hispanic / Latino',
  'Asian American',
  'Native American',
  'Middle Eastern',
  'Multiracial',
];

const GENDER_OPTIONS = [
  'Male',
  'Female',
];

function CharacterCreation({ onComplete }) {
  const [step, setStep] = useState(1);
  const [playerName, setPlayerName] = useState('');
  const [party, setParty] = useState(null);
  const [character, setCharacter] = useState(null);
  const [homeState, setHomeState] = useState(null);
  const [background, setBackground] = useState(null);
  const [originStory, setOriginStory] = useState(null);
  const [nameError, setNameError] = useState(null);

  // Identity options (step 6)
  const [includeIdentity, setIncludeIdentity] = useState(null); // null = hasn't chosen yet, true/false
  const [race, setRace] = useState(null);
  const [gender, setGender] = useState(null);
  const [age, setAge] = useState('');

  // Step order: 1=name/party, 2=home state, 3=background, 4=origin story, 5=personality, 6=identity, 7=summary
  const choiceSteps = 6;
  const summaryStep = choiceSteps + 1;

  const canAdvance = () => {
    switch (step) {
      case 1: return party !== null && validateName(playerName) === null;
      case 2: return homeState !== null;
      case 3: return background !== null;
      case 4: return originStory !== null;
      case 5: return character !== null;
      case 6: {
        if (includeIdentity === null) return false;
        if (!includeIdentity) return true;
        return race !== null && gender !== null && age !== '' && Number(age) >= 35 && Number(age) <= 85;
      }
      default: return false;
    }
  };

  const handleNext = () => {
    if (step === 1) {
      const error = validateName(playerName);
      if (error) {
        setNameError(error);
        return;
      }
    }
    if (step < summaryStep) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleNameChange = (e) => {
    const value = e.target.value;
    if (value.length <= MAX_NAME_LENGTH) {
      setPlayerName(value);
      if (nameError) setNameError(null);
    }
  };

  const handleNameBlur = () => {
    if (playerName.trim().length > 0) {
      setNameError(validateName(playerName));
    }
  };

  const handleAgeChange = (e) => {
    const value = e.target.value.replace(/\D/g, '');
    if (value.length <= 2 || (value.length === 3 && Number(value) <= 85)) {
      setAge(value);
    }
  };

  const handleFinish = () => {
    const profile = {
      playerName: playerName.trim(),
      party,
      character,
      homeState,
      background,
      originStory,
    };
    if (includeIdentity) {
      profile.race = race;
      profile.gender = gender;
      profile.age = Number(age);
    }
    onComplete(profile);
  };

  const renderStepIndicator = () => {
    if (step === summaryStep) return null;
    return (
      <div className="step-indicator">
        {[1, 2, 3, 4, 5, 6].map((s) => (
          <div
            key={s}
            className={`step-dot ${s === step ? 'active' : ''} ${s < step ? 'completed' : ''}`}
          />
        ))}
        <span className="step-label">Step {step} of {choiceSteps}</span>
      </div>
    );
  };

  const renderPartyStep = () => (
    <div className="creation-step">
      <h2>Who Are You?</h2>
      <p className="step-description">Enter your candidate's name and choose the party you'll represent in the race for the White House.</p>
      <div className="name-input-wrapper">
        <input
          type="text"
          className="name-input"
          placeholder="Enter your candidate's name..."
          value={playerName}
          onChange={handleNameChange}
          onBlur={handleNameBlur}
          maxLength={MAX_NAME_LENGTH}
        />
        {nameError && <p className="name-error">{nameError}</p>}
      </div>
      <div className="party-buttons">
        <button
          className={`party-btn democrat ${party === 'democrat' ? 'selected' : ''}`}
          onClick={() => setParty('democrat')}
        >
          <span className="party-icon">D</span>
          <span className="party-name">Democrat</span>
        </button>
        <button
          className={`party-btn republican ${party === 'republican' ? 'selected' : ''}`}
          onClick={() => setParty('republican')}
        >
          <span className="party-icon">R</span>
          <span className="party-name">Republican</span>
        </button>
      </div>
    </div>
  );

  const renderHomeStateStep = () => (
    <div className="creation-step">
      <h2>Choose Your Home State</h2>
      <p className="step-description">
        Where are you from? Your home state gives you a natural advantage there, but may shape how the rest of the country sees you.
      </p>
      <div className="state-select-wrapper">
        <select
          className="state-select"
          value={homeState || ''}
          onChange={(e) => setHomeState(e.target.value || null)}
        >
          <option value="">Select a state...</option>
          {states.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>
      {homeState && (
        <div className="state-description">
          <p>{stateData[homeState]}</p>
        </div>
      )}
    </div>
  );

  const renderBackgroundStep = () => (
    <div className="creation-step">
      <h2>Choose Your Background</h2>
      <p className="step-description">What were you doing before you decided to run for president?</p>
      <div className="option-list">
        {backgrounds.map((bg) => (
          <button
            key={bg.id}
            className={`option-card ${background?.id === bg.id ? 'selected' : ''}`}
            onClick={() => setBackground(bg)}
          >
            <h3>{bg.title}</h3>
            <p>{bg.description}</p>
            <div className="pro-con">
              <span className="pro">+ {bg.pro}</span>
              <span className="con">- {bg.con}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  const renderOriginStep = () => (
    <div className="creation-step">
      <h2>Choose Your Origin Story</h2>
      <p className="step-description">Why did you enter politics? What drives you?</p>
      <div className="option-list">
        {originStories.map((os) => (
          <button
            key={os.id}
            className={`option-card ${originStory?.id === os.id ? 'selected' : ''}`}
            onClick={() => setOriginStory(os)}
          >
            <h3>{os.title}</h3>
            <p>{os.description}</p>
            <div className="pro-con">
              <span className="pro">+ {os.pro}</span>
              <span className="con">- {os.con}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  const renderCharacterStep = () => (
    <div className="creation-step">
      <h2>Choose Your Reputation</h2>
      <p className="step-description">How does the public already see you? Pick the reputation you've built before the campaign begins. Lean into it when it helps, defy it when it doesn't.</p>
      <div className="character-grid">
        {characters.map((c) => (
          <button
            key={c.id}
            className={`character-card ${character?.id === c.id ? 'selected' : ''}`}
            onClick={() => setCharacter(c)}
          >
            <div
              className="character-portrait"
              style={{ backgroundColor: c.color }}
            >
              <span className="character-initials">
                {c.tagline.split(' ')[1]?.[0] || c.tagline[0]}
              </span>
            </div>
            <div className="character-info">
              <h3>{c.tagline}</h3>
              <p className="character-bio">{c.bio}</p>
              <div className="pro-con">
                <span className="pro">+ {c.pro}</span>
                <span className="con">- {c.con}</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  const renderIdentityStep = () => (
    <div className="creation-step">
      <h2>Candidate Identity</h2>
      <p className="step-description">
        Would you like to define your candidate's race, gender, and age?
      </p>
      <div className="identity-explainer">
        <p>
          If you choose to include these details, the game will factor them into the
          simulation. America has made enormous progress, but bias has not disappeared
          entirely — some voters may be less likely to support a candidate who doesn't look
          like past presidents. At the same time, a historic candidacy can generate real
          enthusiasm and drive turnout among voters who are excited to see themselves
          represented. These effects are small but real, and they cut both ways.
        </p>
        <p>
          If you leave this off, your candidate's identity will not be a factor in gameplay.
          The race will be decided entirely by your decisions, policies, and personality.
        </p>
      </div>
      <div className="identity-toggle">
        <button
          className={`toggle-btn ${includeIdentity === true ? 'selected' : ''}`}
          onClick={() => setIncludeIdentity(true)}
        >
          Include identity
        </button>
        <button
          className={`toggle-btn ${includeIdentity === false ? 'selected' : ''}`}
          onClick={() => {
            setIncludeIdentity(false);
            setRace(null);
            setGender(null);
            setAge('');
          }}
        >
          Leave it out
        </button>
      </div>
      {includeIdentity && (
        <div className="identity-fields">
          <div className="identity-field">
            <label className="identity-label">Race</label>
            <div className="identity-options">
              {RACE_OPTIONS.map((r) => (
                <button
                  key={r}
                  className={`identity-chip ${race === r ? 'selected' : ''}`}
                  onClick={() => setRace(r)}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
          <div className="identity-field">
            <label className="identity-label">Gender</label>
            <div className="identity-options">
              {GENDER_OPTIONS.map((g) => (
                <button
                  key={g}
                  className={`identity-chip ${gender === g ? 'selected' : ''}`}
                  onClick={() => setGender(g)}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
          <div className="identity-field">
            <label className="identity-label">Age</label>
            <div className="age-input-wrapper">
              <input
                type="text"
                className="age-input"
                placeholder="35–85"
                value={age}
                onChange={handleAgeChange}
              />
              {age !== '' && (Number(age) < 35 || Number(age) > 85) && (
                <p className="name-error">Must be between 35 and 85 (constitutional minimum is 35).</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderSummary = () => (
    <div className="creation-step">
      <h2>Your Candidate</h2>
      <ProfileCard
        profile={{
          playerName: playerName.trim(),
          party,
          character,
          homeState,
          background,
          originStory,
          ...(includeIdentity ? { race, gender, age: Number(age) } : {}),
        }}
      />
    </div>
  );

  const isSummary = step === summaryStep;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        {renderStepIndicator()}
        <div className="modal-body">
          {step === 1 && renderPartyStep()}
          {step === 2 && renderHomeStateStep()}
          {step === 3 && renderBackgroundStep()}
          {step === 4 && renderOriginStep()}
          {step === 5 && renderCharacterStep()}
          {step === 6 && renderIdentityStep()}
          {isSummary && renderSummary()}
        </div>
        <div className="modal-footer">
          {step > 1 && (
            <button className="btn btn-back" onClick={handleBack}>
              Back
            </button>
          )}
          <div className="footer-spacer" />
          {!isSummary && (
            <button
              className="btn btn-next"
              disabled={!canAdvance()}
              onClick={handleNext}
            >
              Next
            </button>
          )}
          {isSummary && (
            <button className="btn btn-start" onClick={handleFinish}>
              Start Campaign
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default CharacterCreation;
