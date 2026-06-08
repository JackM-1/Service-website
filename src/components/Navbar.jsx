import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <Link to="/" className="navbar__logo">
          <span className="navbar__logo-icon">⚙</span>
          <span className="navbar__logo-text">Cycle<strong>Works</strong></span>
        </Link>

        <nav className={`navbar__links${menuOpen ? ' navbar__links--open' : ''}`}>
          {[['/', 'Home'], ['/services', 'Services'], ['/booking', 'Book Now'], ['/contact', 'Contact']].map(([path, label]) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              className={({ isActive }) => 'navbar__link' + (isActive ? ' active' : '')}
              onClick={() => { setMenuOpen(false); window.scrollTo({ top: 0, behavior: 'instant' }) }}
            >
              {label}
            </NavLink>
          ))}
          <Link to="/booking" className="btn-primary navbar__cta" onClick={() => { setMenuOpen(false); window.scrollTo({ top: 0, behavior: 'instant' }) }}>
            Book a Repair
          </Link>
        </nav>

        <button className="navbar__burger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  );
}
