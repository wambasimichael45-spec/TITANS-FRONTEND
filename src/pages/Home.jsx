import React from 'react';
import Navbar         from '../components/Navbar';
import HeroSection    from '../components/HeroSection';
import StatsBar       from '../components/StatsBar';
import HowItWorks     from '../components/HowItWorks';
import RegionsSection from '../components/RegionsSection';
import Testimonials   from '../components/Testimonials';
import Footer         from '../components/Footer';
import './Home.css';

export default function Home() {
  return (
    <div className="home">
      <Navbar />
      <main>
        <HeroSection />
        <StatsBar />
        <HowItWorks />
        <RegionsSection />
        <Testimonials />
        <section className="home__cta">
          <div className="home__cta-inner">
            <h2>Ready to find your next gig?</h2>
            <p>Join thousands of Kenyan youth already on Kazi Chapchap — free to register, instant AI matching.</p>
            <div className="home__cta-btns">
              <a href="/register" className="home__cta-btn home__cta-btn--primary">Sign up as youth →</a>
              <a href="/register?role=employer" className="home__cta-btn home__cta-btn--secondary">Sign up as employer</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
