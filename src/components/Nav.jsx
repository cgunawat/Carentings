import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Nav.css';

export default function Nav() {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith('/admin');
  const isAbout = pathname.startsWith('/about');

  return (
    <nav className="nav">
      <Link to="/" className="logo">🧸 Caren<span>tings</span></Link>
      <div className="nav-tabs">
        <Link to="/" className={`nav-tab${!isAdmin && !isAbout ? ' active' : ''}`}>Browse Toys</Link>
        <Link to="/about" className={`nav-tab${isAbout ? ' active' : ''}`}>About</Link>
        <Link to="/admin" className={`nav-tab${isAdmin ? ' active' : ''}`}>
          Admin <span className="admin-badge">YOU</span>
        </Link>
        <Link to="/book" className="nav-book-btn">Book Now</Link>
      </div>
    </nav>
  );
}
