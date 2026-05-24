import React from 'react';
import './About.css';

export default function About() {
  return (
    <div className="about-page">
      <div className="about-hero">
        <div className="about-avatar">👩‍💼</div>
        <div className="about-hero-text">
          <h1>Saara</h1>
          <p className="about-role">Co-Founder · Carentings</p>
          <p>
            Passionate about making quality toys accessible to every family —
            one rental at a time.
          </p>
        </div>
      </div>

      <div className="about-section">
        <h2>My Story</h2>
        <p>
          Hi, I'm Saara — one of the founders behind Carentings. The idea was born
          out of a simple frustration: kids outgrow toys faster than we can blink,
          and those barely-used items pile up in corners while families keep buying
          more. I wanted to build something that helps parents give their children
          rich play experiences without the clutter or the cost.
        </p>
        <br />
        <p>
          Carentings is our answer — a toy rental platform that lets kids explore,
          learn, and play with new things every season, and lets parents breathe a
          little easier knowing they're not locked into purchases their child will
          forget in a week.
        </p>
      </div>

      <div className="about-section">
        <h2>What Drives Me</h2>
        <div className="about-values">
          <div className="value-card">
            <div className="value-icon">♻️</div>
            <h3>Sustainability</h3>
            <p>Less waste, more play. Every rental keeps one more toy out of landfill.</p>
          </div>
          <div className="value-card">
            <div className="value-icon">🧒</div>
            <h3>Child Development</h3>
            <p>The right toy at the right age makes all the difference.</p>
          </div>
          <div className="value-card">
            <div className="value-icon">💛</div>
            <h3>Community</h3>
            <p>Building a village of parents who share, support, and uplift each other.</p>
          </div>
          <div className="value-card">
            <div className="value-icon">💸</div>
            <h3>Affordability</h3>
            <p>Great childhood memories shouldn't depend on budget.</p>
          </div>
        </div>
      </div>

      <div className="about-section">
        <h2>Get in Touch</h2>
        <p>Have an idea, a partnership proposal, or just want to say hi?</p>
        <div className="about-contact">
          <span className="contact-chip"><span>✉️</span> chhayagunawat@gmail.com</span>
          <span className="contact-chip"><span>🧸</span> Carentings</span>
        </div>
      </div>
    </div>
  );
}
