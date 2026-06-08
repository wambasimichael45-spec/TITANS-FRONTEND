import React, { useEffect, useRef, useState } from 'react';
import './StatsBar.css';

const stats = [
  { value: 67,   suffix: '%', label: 'Youth unemployment in Kenya',   color: '#EF4444' },
  { value: 47,   suffix: '',  label: 'Counties covered across Kenya',  color: '#1E88E5' },
  { value: 60,   suffix: 's', label: 'Average AI match time',          color: '#10B981' },
  { value: 8,    suffix: '%', label: 'Commission per completed gig',   color: '#F59E0B' },
];

function useCountUp(target, duration = 1800, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
      else setCount(target);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

function StatCell({ value, suffix, label, color, animate }) {
  const count = useCountUp(value, 1600, animate);
  return (
    <div className="stats-cell">
      <div className="stats-cell__value" style={{ color }}>
        {count}{suffix}
      </div>
      <div className="stats-cell__label">{label}</div>
    </div>
  );
}

export default function StatsBar() {
  const ref = useRef(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimate(true); },
      { threshold: 0.4 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="stats-bar" ref={ref}>
      <div className="stats-bar__inner">
        {stats.map((s) => (
          <StatCell key={s.label} {...s} animate={animate} />
        ))}
      </div>
    </section>
  );
}
