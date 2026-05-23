import React from 'react';

interface LauncherProps {
  onLaunch: () => void;
  isReady: boolean;
  ballColor: string;
}

const Launcher: React.FC<LauncherProps> = ({ onLaunch, isReady, ballColor }) => {
  return (
    <div
      className="launcher-container"
      style={{
        position: 'absolute',
        bottom: '0',
        left: '0',
        right: '0',
        height: '80px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(15, 15, 26, 0.95)',
        borderTop: '3px solid rgba(255, 255, 255, 0.2)',
      }}
    >
      <button
        className={`launch-button ${isReady ? 'ready' : ''}`}
        onClick={onLaunch}
        disabled={!isReady}
        style={{
          padding: '12px 40px',
          fontFamily: "'Orbitron', sans-serif",
          fontSize: '18px',
          fontWeight: 700,
          color: isReady ? '#ffffff' : '#666666',
          backgroundColor: isReady ? ballColor : 'rgba(255, 255, 255, 0.1)',
          border: 'none',
          borderRadius: '30px',
          cursor: isReady ? 'pointer' : 'not-allowed',
          boxShadow: isReady ? `0 0 20px ${ballColor}, 0 0 40px ${ballColor}` : 'none',
          transition: 'all 0.3s ease',
          letterSpacing: '2px',
          animation: isReady ? 'launchPulse 1.5s ease-in-out infinite' : 'none',
        }}
      >
        {isReady ? 'LAUNCH' : 'WAITING...'}
      </button>
      <div
        className="launch-hint"
        style={{
          marginTop: '8px',
          fontFamily: "'Inter', sans-serif",
          fontSize: '12px',
          color: '#a0a0b0',
          letterSpacing: '1px',
        }}
      >
        PRESS SPACE TO LAUNCH
      </div>
    </div>
  );
};

export default Launcher;