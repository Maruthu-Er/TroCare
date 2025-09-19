import React from 'react';

const TopStrip = () => {
  return (
    <div className="topstrip">
      <div className="container-fluid">
        <div className="row align-items-center justify-content-center">
          <div className="col-auto">
            <span className="topstrip-text">
              Voice360: Human-Like Agent Voices for Real Conversations, Sales & Support
            </span>
          </div>
          <div className="col-auto">
            <button className="topstrip-btn">
              Check now
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="ms-2">
                <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopStrip;