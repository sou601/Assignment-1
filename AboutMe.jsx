import React from 'react';

function AboutMe() {
  return (
    <section id="a1-about" className="a1-section">
      <h2 className="a1-section-title">About Me</h2>
      <p className="a1-section-desc">
        Background, engineering principles, and current areas of focus.
      </p>

      <div className="a1-about-grid">
        <div className="a1-about-prose">
          <p>
            Hello, I am Ananya Deshmukh, a final-year Computer Science undergraduate
            specializing in frontend architecture and interactive web applications.
            Over the past three years, I have built academic portals, real-time analytics
            dashboards, and accessible e-commerce workflows using React and modern CSS.
          </p>
          <p>
            I believe great software balances clarity with speed—every interface should
            work cleanly across desktop and mobile viewports while keeping state logic
            predictable and easy to test.
          </p>
        </div>

        <div className="a1-about-facts">
          <div className="a1-fact-row">
            <span className="a1-fact-label">Location</span>
            <span className="a1-fact-value">Bengaluru, Karnataka</span>
          </div>
          <div className="a1-fact-row">
            <span className="a1-fact-label">Degree</span>
            <span className="a1-fact-value">B.Tech in CSE (2026)</span>
          </div>
          <div className="a1-fact-row">
            <span className="a1-fact-label">Primary Stack</span>
            <span className="a1-fact-value">React, JavaScript, Node.js</span>
          </div>
          <div className="a1-fact-row">
            <span className="a1-fact-label">Availability</span>
            <span className="a1-fact-value">Open to Internships &amp; FTE</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutMe;
