import React from 'react';
import './HowItWorks.css';

const steps = [
  {
    num: '01',
    icon: '👤',
    title: 'Register your skills',
    desc: 'Create a profile in minutes. Describe what you can do in plain language or Swahili — no CV or formal work history needed.',
    color: '#1E88E5',
  },
  {
    num: '02',
    icon: '🤖',
    title: 'AI finds your match',
    desc: 'Our NLP engine reads your skills, your location, and your availability, then instantly ranks you against live gig postings from employers across Kenya.',
    color: '#10B981',
  },
  {
    num: '03',
    icon: '💰',
    title: 'Work and get paid',
    desc: 'Accept a gig, show up, complete the work, and receive payment directly to your M-Pesa. Build your rating over time to unlock better opportunities.',
    color: '#F59E0B',
  },
];

export default function HowItWorks() {
  return (
    <section className="hiw" id="how-it-works">
      <div className="hiw__inner">
        <div className="hiw__header">
          <div className="hiw__label">How it works</div>
          <h2 className="hiw__title">From skills to income in three steps</h2>
          <p className="hiw__sub">
            No agencies. No long waiting periods. Just your skills, our AI, and a gig that fits.
          </p>
        </div>
        <div className="hiw__steps">
          {steps.map((s, i) => (
            <div className="hiw__step" key={i}>
              <div className="hiw__step-num" style={{ background: s.color }}>{s.num}</div>
              <div className="hiw__step-icon">{s.icon}</div>
              <h3 className="hiw__step-title">{s.title}</h3>
              <p className="hiw__step-desc">{s.desc}</p>
              {i < steps.length - 1 && (
                <div className="hiw__connector" aria-hidden="true">→</div>
              )}
            </div>
          ))}
        </div>
        <div className="hiw__cta">
          <a href="/register" className="hiw__btn">Get started for free →</a>
        </div>
      </div>
    </section>
  );
}
