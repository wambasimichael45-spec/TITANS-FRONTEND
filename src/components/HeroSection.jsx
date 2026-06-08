import React from 'react';
import { Link } from 'react-router-dom';
import './HeroSection.css';

export default function HeroSection() {
  return (
    <section className="hero">
      {/* Background glow blobs */}
      <div className="hero__blob hero__blob--1" aria-hidden="true" />
      <div className="hero__blob hero__blob--2" aria-hidden="true" />

      <div className="hero__inner">
        <div className="hero__badge">
          <span className="hero__badge-dot" />
          Now live across all 47 counties in Kenya
        </div>

        <h1 className="hero__title">
          Turn your <em>skills</em> into<br />
          income — powered by AI
        </h1>

        <p className="hero__subtitle">
          Kazi Chapchap connects Kenyan youth with verified short-term gig
          opportunities in under 60 seconds. No CV needed. No formal experience
          required. Just your skills.
        </p>

        <div className="hero__cta">
          <Link to="/register" className="hero__btn hero__btn--primary">
            I need work &nbsp;→
          </Link>
          <Link to="/register?role=employer" className="hero__btn hero__btn--secondary">
            I need to hire
          </Link>
        </div>

        <div className="hero__trust">
          <div className="hero__trust-item">
            <span className="hero__trust-icon">✓</span> No CV required
          </div>
          <div className="hero__trust-item">
            <span className="hero__trust-icon">✓</span> M-Pesa payments
          </div>
          <div className="hero__trust-item">
            <span className="hero__trust-icon">✓</span> Free to register
          </div>
        </div>

        {/* Hero visual card */}
        <div className="hero__card">
          <div className="hero__card-header">
            <div className="hero__card-dot hero__card-dot--green" />
            <span>AI Match Engine — Active</span>
            <span className="hero__card-badge">LIVE</span>
          </div>
          <div className="hero__match-row">
            <div className="hero__match-avatar">AW</div>
            <div className="hero__match-info">
              <div className="hero__match-name">Amina Wanjiru</div>
              <div className="hero__match-skills">Catering · Cleaning · Nairobi</div>
            </div>
            <div className="hero__match-score">96%</div>
          </div>
          <div className="hero__match-bar-wrap">
            <div className="hero__match-bar" />
          </div>
          <div className="hero__card-footer">
            Matched in 0.8 seconds · Westlands Event · KES 2,500/day
          </div>
        </div>
      </div>
    </section>
  );
}
