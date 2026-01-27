import React from 'react';
import { Brain } from 'lucide-react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="header-logo">
          <Brain size={32} />
          <span className="header-title">Emotion Detection System</span>
        </div>
        <div className="header-actions">
          <span className="header-badge">AI Powered</span>
        </div>
      </div>
    </header>
  );
};

export default Header;