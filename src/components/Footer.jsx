import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <div className="footer__logo">KC</div>
            <div>
              <div className="footer__name">Kazi Chapchap</div>
              <div className="footer__tagline">AI Gig Matching · Kenya</div>
            </div>
          </div>
          <p className="footer__desc">
            Connecting Kenyan youth with verified gig opportunities across all 47 counties.
            Powered by Artificial Intelligence. Built by Titants Technologie.
          </p>
        </div>

        <div className="footer__links">
          <div className="footer__col">
            <div className="footer__col-title">Platform</div>
            <Link to="/register" className="footer__link">Sign up as youth</Link>
            <Link to="/register?role=employer" className="footer__link">Sign up as employer</Link>
            <Link to="/login" className="footer__link">Log in</Link>
          </div>
          <div className="footer__col">
            <div className="footer__col-title">Company</div>
            <a href="#about" className="footer__link">About us</a>
            <a href="#how-it-works" className="footer__link">How it works</a>
            <a href="#counties" className="footer__link">Counties</a>
          </div>
          <div className="footer__col">
            <div className="footer__col-title">Contact</div>
            <a href="mailto:wambasimicheal45@gmail.com" className="footer__link">wambasimicheal45@gmail.com</a>
            <a href="tel:+254799568854" className="footer__link">+254 799 568 854</a>
            <span className="footer__link">Nairobi, Kenya</span>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© 2025 Kazi Chapchap · Titants Technologie. All rights reserved.</span>
          <span>Built with ❤️ for Kenyan youth</span>
        </div>
      </div>
    </footer>
  );
}
