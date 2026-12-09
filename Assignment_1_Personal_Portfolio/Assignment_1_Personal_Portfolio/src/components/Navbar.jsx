import React, { useState } from 'react';

function Navbar({ activeSection, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { id: 'about', label: 'About Me' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleClick = (id) => {
    onNavigate(id);
    setMenuOpen(false);
  };

  return (
    <nav className="a1-navbar" aria-label="Portfolio navigation">
      <a
        href="#a1-top"
        className="a1-brand"
        onClick={(e) => {
          e.preventDefault();
          handleClick('about');
        }}
      >
        Ananya Deshmukh
      </a>

      <button
        type="button"
        className="a1-menu-toggle"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-expanded={menuOpen}
      >
        {menuOpen ? 'Close Menu' : 'Menu'}
      </button>

      <ul className={`a1-nav-links ${menuOpen ? 'open' : ''}`}>
        {links.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              className={`a1-nav-link ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => handleClick(item.id)}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>

      <button
        type="button"
        className="a1-nav-cta"
        onClick={() => handleClick('contact')}
      >
        Get in Touch
      </button>
    </nav>
  );
}

export default Navbar;
