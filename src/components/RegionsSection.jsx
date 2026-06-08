import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './RegionsSection.css';

const COUNTIES = [
  'Baringo','Bomet','Bungoma','Busia','Elgeyo-Marakwet','Embu','Garissa',
  'Homa Bay','Isiolo','Kajiado','Kakamega','Kericho','Kiambu','Kilifi',
  'Kirinyaga','Kisii','Kisumu','Kitui','Kwale','Laikipia','Lamu','Machakos',
  'Makueni','Mandera','Marsabit','Meru','Migori','Mombasa',"Murang'a",
  'Nairobi','Nakuru','Nandi','Narok','Nyamira','Nyandarua','Nyeri',
  'Samburu','Siaya','Taita-Taveta','Tana River','Tharaka-Nithi','Trans Nzoia',
  'Turkana','Uasin Gishu','Vihiga','Wajir','West Pokot',
];

export default function RegionsSection() {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  const filtered = COUNTIES.filter(c =>
    c.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="regions" id="counties">
      <div className="regions__inner">
        <div className="regions__header">
          <div className="regions__label">Coverage</div>
          <h2 className="regions__title">Available across all 47 counties</h2>
          <p className="regions__sub">
            Whether you're in Nairobi, Mombasa, Kisumu, or Turkana — Kazi Chapchap works for you.
          </p>
          <input
            className="regions__search"
            type="text"
            placeholder="Search your county..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="regions__grid">
          {filtered.map(county => (
            <button
              key={county}
              className="regions__pill"
              onClick={() => navigate('/register')}
            >
              {county}
            </button>
          ))}
          {filtered.length === 0 && (
            <p className="regions__empty">No county found. Try a different search.</p>
          )}
        </div>
        <p className="regions__note">
          Click any county to sign up and start finding gigs in your area
        </p>
      </div>
    </section>
  );
}
