import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { TOYS, BUSINESS } from '../data/store';
import { Btn, Panel, PanelTitle, PickupBar, FormField } from '../components/Components';
import { sendBookingEmails } from '../utils/emailService';
import './BookPage.css';

export default function BookPage({ onSubmit }) {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const preselect = parseInt(params.get('toy') || '0');

  const [form, setForm] = useState({
    name: '', phone: '', email: '',
    from: '', to: '', notes: '',
    toys: preselect ? [preselect] : [],
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const toggleToy = (id) => {
    set('toys', form.toys.includes(id)
      ? form.toys.filter(x => x !== id)
      : [...form.toys, id]);
  };

  const submit = async () => {
    if (!form.name.trim() || !form.phone.trim() || form.toys.length === 0) {
      alert('Please fill in your name, phone, and select at least one toy.');
      return;
    }
    setSending(true);
    try {
      await sendBookingEmails(form, TOYS);
    } catch (err) {
      console.error('Email send failed:', err);
    }
    onSubmit(form);
    setSending(false);
    setSubmitted(true);
  };

  if (submitted) return <SuccessScreen address={BUSINESS.address} onBack={() => navigate('/')} />;

  return (
    <div className="book-page">
      <button className="btn btn-ghost btn-sm back-btn" onClick={() => navigate('/')}>← Back to toys</button>
      <Panel>
        <PanelTitle>📅 Request a Rental</PanelTitle>
        <PickupBar address={BUSINESS.address} />
        <div className="form-grid">
          <FormField label="Your Name *">
            <input value={form.name} onChange={e => set('name', e.target.value)} placeholder="Jane Smith" />
          </FormField>
          <FormField label="Phone / WhatsApp *">
            <input type="tel" value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="408-555-0000" />
          </FormField>
          <FormField label="Email" full>
            <input type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="jane@email.com" />
          </FormField>
          <FormField label="Select Toys *" full>
            <div className="chips">
              {TOYS.filter(t => t.available).map(t => (
                <button
                  key={t.id}
                  className={`chip${form.toys.includes(t.id) ? ' sel' : ''}`}
                  onClick={() => toggleToy(t.id)}
                >
                  {t.emoji} {t.name} · ${t.price}/wk
                </button>
              ))}
            </div>
          </FormField>
          <FormField label="Pickup Date *">
            <input type="date" value={form.from} onChange={e => set('from', e.target.value)} />
          </FormField>
          <FormField label="Return Date *">
            <input type="date" value={form.to} onChange={e => set('to', e.target.value)} />
          </FormField>
          <FormField label="Notes (optional)" full>
            <textarea value={form.notes} onChange={e => set('notes', e.target.value)} placeholder="Child's age, questions..." />
          </FormField>
        </div>
        <div className="form-actions">
          <Btn variant="secondary" onClick={() => navigate('/')}>Cancel</Btn>
          <Btn variant="primary" onClick={submit} disabled={sending}>
            {sending ? 'Sending…' : 'Send Request →'}
          </Btn>
        </div>
      </Panel>
    </div>
  );
}

function SuccessScreen({ address, onBack }) {
  return (
    <div className="success-screen">
      <div className="success-emoji">🎉</div>
      <h2>Booking Request Sent!</h2>
      <p>We'll reach out to confirm your booking and share payment details.<br />Check your phone or email within 24 hours.</p>
      <div className="success-addr">📍 Pickup at: {address}</div>
      <Btn variant="primary" onClick={onBack} style={{ marginTop: '1.25rem' }}>Browse More Toys</Btn>
    </div>
  );
}
