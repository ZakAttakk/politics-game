import React from 'react';

// ── Narrative fragment maps ──────────────────────────────────────────────────
// Each choice contributes one sentence, written in second person ("you").
// The opener addresses the candidate by title, then switches to "you" for the rest.
// Flow order: identity opener → background → origin → state bridge → reputation closer
//
// {name} = titled name (e.g. "Senator Rivera")

const backgroundNarrative = {
  governor: "You governed your home state before entering the race, managing its budget, leading its bureaucracy, and making the kind of executive decisions that prepared you for the biggest job in the country.",
  senator: "You served in the United States Senate before entering the race, navigating the corridors of Washington, shaping national policy, and building relationships that stretched across the aisle.",
  "house-rep": "You represented your congressional district in the U.S. House before entering the race, staying close to the people who elected you and focusing on the concerns they brought to your door.",
  mayor: "You ran a major American city before entering the race, dealing every day with the unglamorous realities of governance: policing, potholes, school budgets, and the thousand small crises that never make the national news.",
  business: "You built a successful career in the private sector before entering the race. You never held elected office, and you stepped into the political arena as a true outsider with something to prove.",
  military: "You rose through the ranks of the armed forces before entering the race, leading troops under pressure and managing operations where the stakes were life and death, a world away from the campaign trail you now walk.",
};

const originNarrative = {
  "family-legacy": "Politics was in your blood long before it was on your résumé. You grew up in a family where campaigns and policy debates were part of the furniture, and public service felt less like a choice than a calling.",
  "personal-hardship": "It was a personal crisis that changed everything for you. Hardship touched your life directly, and the fire it lit drove you to fight so that others might be spared the same pain.",
  "community-roots": "You were shaped by the place you grew up, by seeing firsthand what worked and what was broken in your own community. You got involved locally long before anyone imagined you'd aim this high.",
  "call-to-duty": "You answered a call to something larger than yourself, whether it was a defining national moment, a mentor's challenge, or simply the conviction that your country needed leaders willing to step forward.",
  "against-the-odds": "Nobody expected you to get this far. You came from humble beginnings, faced long odds at every turn, and built a story that looks a lot like the American Dream made real.",
};

const reputationNarrative = {
  diplomat: "By the time you entered the race, the public knew you as a diplomat: someone who listened before speaking, found compromise where others saw deadlock, and made even rivals feel heard.",
  firebrand: "You entered the race with a reputation as a firebrand, a candidate whose passionate speeches could electrify a room, whose conviction was never in doubt, and whose intensity was impossible to ignore.",
  visionary: "The media dubbed you a visionary, a candidate who thought big, talked about the future with infectious optimism, and made voters (especially young ones) believe that something genuinely new was possible.",
  "steady-hand": "Voters came to see you as the steady hand: calm, measured, unflappable, the kind of leader who never got rattled and earned trust not through flash but through quiet, consistent reliability.",
  disruptor: "You built your following as a disruptor, bold, confrontational, and unapologetic. Voters who felt the system was broken saw in you someone willing to tear it down and rebuild it.",
  pragmatist: "You became known as a pragmatist, all substance and no theater. Voters tired of ideological warfare were drawn to your sharp logic and your insistence that results matter more than rhetoric.",
};

// Map display race labels to shorter narrative-friendly versions
const narrativeRaceLabel = {
  'White': 'White',
  'Black': 'Black',
  'Hispanic / Latino': 'Latino',
  'Asian American': 'Asian American',
  'Native American': 'Native American',
  'Middle Eastern': 'Middle Eastern',
  'Multiracial': 'multiracial',
};

// Title based on background
const backgroundTitle = {
  governor: 'Governor',
  senator: 'Senator',
  "house-rep": 'Representative',
  mayor: 'Mayor',
  business: null, // no political title
  military: 'General',
};

function buildNarrative(profile) {
  const { playerName, party, character, homeState, background, originStory, race, gender, age } = profile;

  const partyLabel = party === 'democrat' ? 'Democratic' : 'Republican';
  const nameParts = playerName.trim().split(/\s+/);
  const lastName = nameParts[nameParts.length - 1];
  const title = backgroundTitle[background.id];
  const titledName = title ? `${title} ${lastName}` : playerName;

  // 1. Identity opener (addresses candidate by title, then "you" for the rest)
  let opener;
  if (age && gender && race) {
    const raceLabel = narrativeRaceLabel[race] || race;
    const ageDesc = age < 45 ? 'one of the youngest candidates in the field'
      : age > 65 ? 'a seasoned veteran of public life'
      : '';

    const isHistoricRace = race !== 'White';
    const isHistoricGender = gender === 'Female';

    // Build identity sentence separately from the "running for president" sentence
    let identitySentence = '';
    if (isHistoricRace && isHistoricGender && ageDesc) {
      identitySentence = `${titledName}, you are ${ageDesc} and a ${raceLabel} woman running to make history.`;
    } else if (isHistoricRace && isHistoricGender) {
      identitySentence = `${titledName}, you are a ${raceLabel} woman running to make history.`;
    } else if (isHistoricGender && ageDesc) {
      identitySentence = `${titledName}, you are ${ageDesc} and a woman ready to shatter the highest glass ceiling.`;
    } else if (isHistoricGender) {
      identitySentence = `${titledName}, you are a woman ready to shatter the highest glass ceiling.`;
    } else if (isHistoricRace && ageDesc) {
      identitySentence = `${titledName}, you are ${ageDesc} and a ${raceLabel} candidate carrying the hopes of a community that has rarely seen itself in the Oval Office.`;
    } else if (isHistoricRace) {
      identitySentence = `${titledName}, you are a ${raceLabel} candidate carrying the hopes of a community that has rarely seen itself in the Oval Office.`;
    } else if (ageDesc) {
      identitySentence = `${titledName}, you are ${ageDesc}.`;
    }

    if (identitySentence) {
      opener = `${identitySentence} You are running for President of the United States as a ${partyLabel}.`;
    } else {
      opener = `${titledName}, you are running for President of the United States as a ${partyLabel}, carrying the weight of experience and a story only you can tell.`;
    }
  } else {
    opener = `${titledName}, you are running for President of the United States as a ${partyLabel}, ready to take the fight all the way to the White House.`;
  }

  // 2. Background sentence
  const bgSentence = backgroundNarrative[background.id];

  // 3. Origin sentence
  const originSentence = originNarrative[originStory.id];

  // 4. State bridge
  const stateBridge = `Now, from ${homeState}, you've launched your campaign to lead the nation.`;

  // 5. Reputation closer
  const repSentence = reputationNarrative[character.id];

  return `${opener} ${bgSentence} ${originSentence} ${stateBridge} ${repSentence}`;
}

// ── Component ────────────────────────────────────────────────────────────────

function ProfileCard({ profile }) {
  const { playerName, character, homeState, background, originStory, party, race, gender, age } = profile;

  const getInitials = (name) => {
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    return name.trim().substring(0, 2).toUpperCase();
  };

  return (
    <div className="profile-card">
      <div className="profile-header">
        <div
          className="profile-portrait"
          style={{ backgroundColor: character.color }}
        >
          <span className="profile-initials">{getInitials(playerName)}</span>
        </div>
        <div className="profile-header-info">
          <h2 className="profile-name">{playerName}</h2>
          <p className="profile-tagline">"{character.tagline}"</p>
          <span className={`profile-party-badge ${party}`}>
            {party === 'democrat' ? 'Democrat' : 'Republican'}
          </span>
        </div>
      </div>
      <div className="profile-details">
        {age && (
          <div className="profile-detail-row">
            <span className="profile-label">Age</span>
            <span className="profile-value">{age}</span>
          </div>
        )}
        {gender && (
          <div className="profile-detail-row">
            <span className="profile-label">Gender</span>
            <span className="profile-value">{gender}</span>
          </div>
        )}
        {race && (
          <div className="profile-detail-row">
            <span className="profile-label">Race</span>
            <span className="profile-value">{race}</span>
          </div>
        )}
        <div className="profile-detail-row">
          <span className="profile-label">Home State</span>
          <span className="profile-value">{homeState}</span>
        </div>
        <div className="profile-detail-row">
          <span className="profile-label">Background</span>
          <span className="profile-value">{background.title}</span>
        </div>
        <div className="profile-detail-row">
          <span className="profile-label">Origin Story</span>
          <span className="profile-value">{originStory.title}</span>
        </div>
      </div>
      <p className="profile-bio">{buildNarrative(profile)}</p>
    </div>
  );
}

export default ProfileCard;
