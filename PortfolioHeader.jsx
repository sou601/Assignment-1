import React, { useState } from 'react';

function PortfolioHeader({ onNavigate }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <header id="a1-top" className="a1-header">
      <div className="a1-header-inner">
        <div>
          <p className="a1-kicker">
            Full-Stack Web Developer · Bengaluru, India · B.Tech Computer Science
          </p>
          <h1 className="a1-hero-title">
            Building accessible, maintainable React applications for modern web teams.
          </h1>
          <p className="a1-hero-subtitle">
            I focus on modular component architecture, responsive interfaces, and clean
            JavaScript engineering from prototype to production deployment.
          </p>
          <div className="a1-hero-actions">
            <button
              type="button"
              className="a1-btn-primary"
              onClick={() => onNavigate('skills')}
            >
              View Technical Skills
            </button>
            <button
              type="button"
              className="a1-btn-secondary"
              onClick={() => onNavigate('contact')}
            >
              Contact Information
            </button>
          </div>
        </div>

        <div className="a1-avatar-frame">
          {!imgFailed ? (
            <img
              src="/src/assets/images/portfolio_avatar_1796483365553.jpg"
              alt="Portrait of Ananya Deshmukh"
              className="a1-avatar-img"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
            />
          ) : (
            <span style={{ fontWeight: 700, fontSize: '2rem', color: '#475569' }}>
              AD
            </span>
          )}
        </div>
      </div>
    </header>
  );
}

export default PortfolioHeader;
