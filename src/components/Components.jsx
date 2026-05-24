import React from 'react';
import './Components.css';

export function Btn({ children, variant = 'primary', size = '', onClick, disabled, type = 'button', style }) {
  return (
    <button
      type={type}
      className={`btn btn-${variant}${size ? ` btn-${size}` : ''}`}
      onClick={onClick}
      disabled={disabled}
      style={style}
    >
      {children}
    </button>
  );
}

export function Tag({ children, variant = 'avail' }) {
  return <span className={`tag tag-${variant}`}>{children}</span>;
}

export function Pill({ children, variant = 'pending' }) {
  return <span className={`pill pill-${variant}`}>{children}</span>;
}

export function Panel({ children, style }) {
  return <div className="panel" style={style}>{children}</div>;
}

export function PanelTitle({ children }) {
  return <div className="panel-title">{children}</div>;
}

export function SectionHead({ title, sub }) {
  return (
    <div className="sec-head">
      <div className="sec-title">{title}</div>
      {sub && <span className="sec-sub">{sub}</span>}
    </div>
  );
}

export function PickupBar({ address }) {
  return (
    <div className="pickup-bar">
      📍 <strong>Pickup &amp; Drop-off:</strong>&nbsp;{address} · By appointment
    </div>
  );
}

export function StatCard({ value, label }) {
  return (
    <div className="stat-card">
      <div className="stat-val">{value}</div>
      <div className="stat-lbl">{label}</div>
    </div>
  );
}

export function FormField({ label, children, full }) {
  return (
    <div className={`fg${full ? ' full' : ''}`}>
      <label>{label}</label>
      {children}
    </div>
  );
}

export function fmtDate(ds) {
  if (!ds) return 'TBD';
  try { return new Date(ds + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' }); }
  catch { return ds; }
}
