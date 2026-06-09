import React from 'react';
import './ModeToggle.css';

interface ModeToggleProps {
  mode: 'overview' | 'deepdive';
  setMode: (mode: 'overview' | 'deepdive') => void;
}

export const ModeToggle: React.FC<ModeToggleProps> = ({ mode, setMode }) => {
  return (
    <div className="mode-toggle-container glass">
      <button 
        className={`mode-btn ${mode === 'overview' ? 'active-overview' : ''}`}
        onClick={() => setMode('overview')}
      >
        Overview
      </button>
      <button 
        className={`mode-btn ${mode === 'deepdive' ? 'active-deepdive' : ''}`}
        onClick={() => setMode('deepdive')}
      >
        Deep Dive
      </button>
      <div className={`mode-indicator ${mode === 'overview' ? 'pos-left' : 'pos-right'}`}></div>
    </div>
  );
};
