import React, { useState, useCallback } from 'react';
import statesData from '../data/statesPaths';
import './USMap.css';

function USMap({ onStateClick }) {
  const [tooltip, setTooltip] = useState(null);
  const [selectedState, setSelectedState] = useState(null);

  const handleMouseEnter = useCallback((e, state) => {
    setTooltip({
      name: state.name,
      x: e.clientX,
      y: e.clientY,
    });
  }, []);

  const handleMouseMove = useCallback((e) => {
    setTooltip((prev) =>
      prev ? { ...prev, x: e.clientX, y: e.clientY } : null
    );
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTooltip(null);
  }, []);

  const handleClick = useCallback(
    (state) => {
      setSelectedState(state.id);
      if (onStateClick) {
        onStateClick(state);
      }
    },
    [onStateClick]
  );

  return (
    <div className="us-map-container">
      <h1>The Politics Game</h1>
      <svg
        className="us-map-svg"
        viewBox="0 0 960 600"
        xmlns="http://www.w3.org/2000/svg"
      >
        {statesData.map((state) => (
          <path
            key={state.id}
            d={state.path}
            className={`state ${selectedState === state.id ? 'selected' : ''}`}
            onMouseEnter={(e) => handleMouseEnter(e, state)}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={() => handleClick(state)}
          />
        ))}
      </svg>
      {tooltip && (
        <div
          className="state-tooltip"
          style={{
            left: tooltip.x + 12,
            top: tooltip.y - 28,
          }}
        >
          {tooltip.name}
        </div>
      )}
    </div>
  );
}

export default USMap;
