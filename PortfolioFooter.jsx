import React from 'react';

function PortfolioFooter({ onNavigate }) {
  return (
    <footer className="a1-footer">
      <span>© 2026 Ananya Deshmukh · Personal Portfolio (Assignment 1)</span>
      <div className="a1-footer-links">
        <button type="button" onClick={() => onNavigate('about')}>
          About
        </button>
        <button type="button" onClick={() => onNavigate('education')}>
          Education
        </button>
        <button type="button" onClick={() => onNavigate('skills')}>
          Skills
        </button>
        <button type="button" onClick={() => onNavigate('contact')}>
          Contact
        </button>
      </div>
    </footer>
  );
}

export default PortfolioFooter;
