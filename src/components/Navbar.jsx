import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled]  = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">

        {/* Brand */}
        <Link to="/" className="navbar__brand">
          <div className="navbar__logo">KC</div>
          <div className="navbar__name">
            Kazi Chapchap
            <span>AI Gig Matching · Kenya</span>
          </div>
        </Link>

        {/* Desktop links */}
        <div className="navbar__links">
          <Link to="/" className="navbar__link">Home</Link>
          <a href="#how-it-works" className="navbar__link">How it works</a>
          <a href="#counties" className="navbar__link">Counties</a>
          <a href="#about" className="navbar__link">About</a>
        </div>

        {/* CTA buttons */}
        <div className="navbar__actions">
          <Link to="/login" className="btn btn--ghost">Log in</Link>
          <Link to="/register" className="btn btn--primary">Sign up free</Link>
        </div>

        {/* Hamburger */}
        <button
          className={`navbar__hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`navbar__mobile ${menuOpen ? 'navbar__mobile--open' : ''}`}>
        <Link to="/" className="mobile-link">Home</Link>
        <a href="#how-it-works" className="mobile-link">How it works</a>
        <a href="#counties" className="mobile-link">Counties</a>
        <Link to="/login" className="mobile-link">Log in</Link>
        <Link to="/register" className="mobile-btn">Sign up free →</Link>
      </div>
    </nav>
  );
}
