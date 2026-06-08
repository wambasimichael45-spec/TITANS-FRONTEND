import React from 'react';
import './Testimonials.css';

const testimonials = [
  {
    name: 'Janet Achieng',
    role: 'Caterer · Mathare, Nairobi',
    avatar: 'JA',
    color: '#1E88E5',
    quote: 'I used to spend a whole week looking for gig work through WhatsApp groups. With Kazi Chapchap I found a catering job in Westlands in less than an hour. The AI matched my skills perfectly.',
    rating: 5,
  },
  {
    name: 'Westlands Events Co.',
    role: 'Employer · Nairobi',
    avatar: 'WE',
    color: '#10B981',
    quote: 'We used to spend days calling people who never showed up. Kazi Chapchap sent us 5 verified, matched candidates in minutes. The ratings system means we always know who we are hiring.',
    rating: 5,
  },
  {
    name: 'Brian Otieno',
    role: 'Delivery Rider · Kisumu',
    avatar: 'BO',
    color: '#F59E0B',
    quote: 'I had no formal CV but I knew how to ride a motorbike and navigate Kisumu. I just described my skills and got matched. My first gig paid KES 1,800 in one day.',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="testi" id="about">
      <div className="testi__inner">
        <div className="testi__header">
          <div className="testi__label">Testimonials</div>
          <h2 className="testi__title">Trusted by Kenyan youth and employers</h2>
        </div>
        <div className="testi__grid">
          {testimonials.map((t, i) => (
            <div className="testi__card" key={i}>
              <div className="testi__stars">
                {'★'.repeat(t.rating)}
              </div>
              <p className="testi__quote">"{t.quote}"</p>
              <div className="testi__author">
                <div className="testi__avatar" style={{ background: t.color }}>
                  {t.avatar}
                </div>
                <div>
                  <div className="testi__name">{t.name}</div>
                  <div className="testi__role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
