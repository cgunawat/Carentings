import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TOYS, BUSINESS } from '../data/store';
import { Btn, Tag, PickupBar } from '../components/Components';
import './Shop.css';

export default function Shop() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('All');
  const categories = ['All', ...new Set(TOYS.map(t => t.category))];
  const visible = filter === 'All' ? TOYS : TOYS.filter(t => t.category === filter);

  return (
    <div className="shop-page">

      {/* Hero */}
      <div className="hero">
        <div className="hero-inner">
          <div className="hero-badge">🧸 Toy Rental · San Jose, CA</div>
          <h1>Rent. Play. <span>Return.</span></h1>
          <p>
            Premium toys by the week — no clutter, no commitment.
            Pickup &amp; drop-off at our San Jose location.
          </p>
          <div className="hero-actions">
            <Btn variant="white" onClick={() => navigate('/book')}>📅 Book a Toy</Btn>
            <a href="#catalog" className="btn btn-outline-white">Browse Library</a>
          </div>
          <div className="hero-toy-row">
            {TOYS.slice(0, 5).map(t => (
              <div key={t.id} className="hero-toy-chip">{t.emoji} {t.name}</div>
            ))}
          </div>
        </div>
      </div>

      {/* How it works */}
      <div className="how-section">
        <div className="how-inner">
          <h2>How Carentings Works</h2>
          <div className="how-steps">
            <div className="how-step">
              <div className="how-icon">🔍</div>
              <h3>Browse & Pick</h3>
              <p>Explore our curated toy library and pick what suits your child's age and interests.</p>
            </div>
            <div className="how-step">
              <div className="how-icon">📅</div>
              <h3>Book & Pickup</h3>
              <p>Request a rental online. Pickup at our San Jose location by appointment.</p>
            </div>
            <div className="how-step">
              <div className="how-icon">♻️</div>
              <h3>Play & Return</h3>
              <p>When your child is done, just return it. No clutter, no guilt, no waste.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Catalog */}
      <div className="catalog-section" id="catalog">
        <div className="catalog-header">
          <h2>Our Toy Library</h2>
          <span className="avail-badge">✓ {TOYS.filter(t => t.available).length} Available Now</span>
        </div>

        <div className="cat-filter">
          {categories.map(c => (
            <button
              key={c}
              className={`cat-chip${filter === c ? ' active' : ''}`}
              onClick={() => setFilter(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <PickupBar address={BUSINESS.address} />

        <div className="toys-grid">
          {visible.map(toy => (
            <ToyCard key={toy.id} toy={toy} onBook={() => navigate(`/book?toy=${toy.id}`)} />
          ))}
        </div>
      </div>

    </div>
  );
}

function ToyCard({ toy, onBook }) {
  const status = !toy.available ? 'rented' : 'avail';
  return (
    <div className={`toy-card${!toy.available ? ' unavail' : ''}`}>
      <div className="toy-card-badge">
        <Tag variant={status}>{status === 'avail' ? '✓ Available' : 'Rented'}</Tag>
      </div>
      <div className="toy-emoji-wrap">{toy.emoji}</div>
      <div className="toy-info">
        <div className="toy-name">{toy.name}</div>
        <div className="toy-age">Ages {toy.age}</div>
        <div className="toy-foot">
          <div className="toy-price">${toy.price}<span>/wk</span></div>
        </div>
        {toy.available && (
          <Btn variant="primary" size="sm" onClick={onBook} style={{ width: '100%', justifyContent: 'center' }}>
            Book This
          </Btn>
        )}
      </div>
    </div>
  );
}
