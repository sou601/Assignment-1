import React, { useState } from 'react';
import './portfolio.css';
import Navbar from './components/Navbar.jsx';
import PortfolioHeader from './components/PortfolioHeader.jsx';
import AboutMe from './components/AboutMe.jsx';
import Education from './components/Education.jsx';
import Skills from './components/Skills.jsx';
import ContactInfo from './components/ContactInfo.jsx';
import PortfolioFooter from './components/PortfolioFooter.jsx';

function Assignment1App() {
  const [activeSection, setActiveSection] = useState('about');

  const handleNavigate = (sectionId) => {
    setActiveSection(sectionId);
    const el = document.getElementById(`a1-${sectionId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="a1-portfolio">
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />
      <PortfolioHeader onNavigate={handleNavigate} />
      <main className="a1-main">
        <AboutMe />
        <Education />
        <Skills />
        <ContactInfo />
      </main>
      <PortfolioFooter onNavigate={handleNavigate} />
    </div>
  );
}

export default Assignment1App;
