import React, { useState } from 'react';
import { TOYS, BUSINESS } from '../data/store';
import { Btn, Pill, Panel, PanelTitle, SectionHead, StatCard, FormField, fmtDate } from '../components/Components';
import './Admin.css';

const TABS = [
  { id: 'bookings',   label: '📋 Bookings'        },
  { id: 'inquiries',  label: '💬 FB Inquiries'     },
  { id: 'addBooking', label: '➕ Add Booking'      },
  { id: 'calendar',  label: '📅 Calendar'         },
  { id: 'blockDate',  label: '🚫 Block Dates'      },
  { id: 'inventory',  label: '🧸 Inventory'        },
];

export default function Admin({ bookings, setBookings, blocked, setBlocked, toys, setToys, inquiries, setInquiries }) {
  const [tab, setTab] = useState('bookings');

  const newInquiries = inquiries.filter(i => i.status === 'new').length;

  return (
    <div className="admin-page">
      <div className="tabs-row">
        {TABS.map(t => (
          <button key={t.id} className={`tab-pill${tab === t.id ? ' active' : ''}`} onClick={() => setTab(t.id)}>
            {t.label}
            {t.id === 'inquiries' && newInquiries > 0 && (
              <span className="tab-badge">{newInquiries}</span>
            )}
          </button>
        ))}
      </div>

      {tab === 'bookings'   && <Bookings bookings={bookings} setBookings={setBookings} inquiries={inquiries} />}
      {tab === 'inquiries'  && <FBInquiries inquiries={inquiries} setInquiries={setInquiries} bookings={bookings} setBookings={setBookings} toys={toys} setToys={setToys} goTo={setTab} />}
      {tab === 'addBooking' && <AddBooking bookings={bookings} setBookings={setBookings} toys={toys} setToys={setToys} goTo={setTab} />}
      {tab === 'calendar'   && <Calendar bookings={bookings} blocked={blocked} goTo={setTab} />}
      {tab === 'blockDate'  && <BlockDate blocked={blocked} setBlocked={setBlocked} />}
      {tab === 'inventory'  && <Inventory toys={toys} setToys={setToys} />}
    </div>
  );
}

/* ── Bookings tab ─────────────────────────────────────────── */
function Bookings({ bookings, setBookings, inquiries }) {
  const [payModal, setPayModal] = useState(null);
  const [payLink, setPayLink] = useState('');

  const update = (id, patch) => setBookings(bs => bs.map(b => b.id === id ? { ...b, ...patch } : b));

  const statusLabel = { pending: 'Awaiting Payment', confirmed: 'Paid – Not Picked Up', active: 'Out on Rental', returned: 'Returned' };
  const pending  = bookings.filter(b => b.status === 'pending').length;
  const active   = bookings.filter(b => b.status === 'active').length;
  const returned = bookings.filter(b => b.status === 'returned').length;
  const revenue  = bookings.filter(b => ['active','confirmed','returned'].includes(b.status)).reduce((s, b) => {
    const toy = TOYS.find(t => t.id === b.toyId);
    if (!toy) return s;
    const days = b.from && b.to ? (new Date(b.to) - new Date(b.from)) / 86400000 : 7;
    return s + Math.ceil(Math.max(days, 1) / 7) * toy.price;
  }, 0);

  const newLeads = inquiries.filter(i => i.status === 'new').length;

  return (
    <>
      <div className="stats-row">
        <StatCard value={pending}       label="Pending"    />
        <StatCard value={active}        label="Active"     />
        <StatCard value={returned}      label="Returned"   />
        <StatCard value={`$${revenue}`} label="Earned"     />
        <StatCard value={newLeads}      label="New Leads"  />
      </div>
      <SectionHead title="All Bookings" />
      <div className="book-list">
        {bookings.length === 0 && <p className="empty">No bookings yet.</p>}
        {bookings.map(b => {
          const toy = TOYS.find(t => t.id === b.toyId);
          return (
            <div key={b.id} className="book-row">
              <div className="book-emoji">{toy?.emoji || '📦'}</div>
              <div className="book-info">
                <div className="book-name">
                  {b.name}
                  <Pill variant={b.status}>{statusLabel[b.status] || b.status}</Pill>
                </div>
                <div className="book-meta">
                  {toy?.name} · ${toy?.price}/wk<br />
                  📅 {fmtDate(b.from)} → {fmtDate(b.to)}<br />
                  📞 {b.phone}{b.email ? ` · ✉️ ${b.email}` : ''}
                  {b.payLink && <><br />💳 <a href={b.payLink} target="_blank" rel="noreferrer" className="pay-link">{b.payLink}</a></>}
                  {b.notes && <><br />💬 {b.notes}</>}
                </div>
              </div>
              <div className="book-actions">
                {b.status === 'pending' && <>
                  <Btn variant="info" size="sm" onClick={() => { setPayModal(b.id); setPayLink(b.payLink || ''); }}>💳 Send Payment</Btn>
                  <Btn variant="success" size="sm" onClick={() => update(b.id, { status: 'active' })}>✓ Mark Active</Btn>
                </>}
                {b.status === 'confirmed' && (
                  <Btn variant="success" size="sm" onClick={() => update(b.id, { status: 'active' })}>🚲 Picked Up</Btn>
                )}
                {b.status === 'active' && (
                  <Btn variant="secondary" size="sm" onClick={() => update(b.id, { status: 'returned' })}>↩ Returned</Btn>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Payment modal */}
      {payModal && (
        <div className="modal-overlay" onClick={() => setPayModal(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-title">💳 Send Payment Link</div>
            <div className="pay-opts">
              {[
                { icon: '💸', name: 'Venmo',  link: BUSINESS.venmo  || 'https://venmo.com/u/carentings' },
                { icon: '🅿️', name: 'PayPal', link: BUSINESS.paypal || 'https://paypal.me/carentings' },
                { icon: '⚡', name: 'Zelle',  link: BUSINESS.zelle  || '' },
              ].map(p => (
                <div key={p.name} className="pay-opt" onClick={() => setPayLink(p.link)}>
                  <span className="pay-icon">{p.icon}</span>
                  <div><strong>{p.name}</strong><div className="pay-sub">{p.link || 'Configure in store.js'}</div></div>
                </div>
              ))}
            </div>
            <input className="pay-link-input" value={payLink} onChange={e => setPayLink(e.target.value)} placeholder="https://venmo.com/u/..." />
            <div className="modal-actions">
              <Btn variant="secondary" size="sm" onClick={() => setPayModal(null)}>Cancel</Btn>
              <Btn variant="primary" size="sm" onClick={() => {
                setBookings(bs => bs.map(b => b.id === payModal ? { ...b, payLink, status: 'confirmed' } : b));
                setPayModal(null);
              }}>Save &amp; Confirm</Btn>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* ── FB Inquiries tab ────────────────────────────────────── */
function FBInquiries({ inquiries, setInquiries, bookings, setBookings, toys, setToys, goTo }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', message: '', toyId: '' });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const logInquiry = () => {
    if (!form.name.trim() || !form.message.trim()) {
      alert('Name and message are required.'); return;
    }
    const newId = (inquiries.length ? Math.max(...inquiries.map(i => i.id)) : 0) + 1;
    setInquiries(is => [{
      id: newId,
      name: form.name,
      phone: form.phone,
      message: form.message,
      toyId: form.toyId ? parseInt(form.toyId) : null,
      status: 'new',
      created: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    }, ...is]);
    setForm({ name: '', phone: '', message: '', toyId: '' });
    setShowForm(false);
  };

  const updateStatus = (id, status) =>
    setInquiries(is => is.map(i => i.id === id ? { ...i, status } : i));

  const convertToBooking = (inq) => {
    const newId = (bookings.length ? Math.max(...bookings.map(b => b.id)) : 0) + 1;
    setBookings(bs => [{
      id: newId,
      name: inq.name,
      phone: inq.phone || '',
      email: '',
      toyId: inq.toyId || null,
      from: '', to: '',
      notes: `From FB Marketplace: ${inq.message}`,
      status: 'pending',
      payLink: '',
      created: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    }, ...bs]);
    if (inq.toyId) {
      setToys(ts => ts.map(t => t.id === inq.toyId ? { ...t, available: false } : t));
    }
    updateStatus(inq.id, 'converted');
    goTo('bookings');
  };

  const statusLabel = { new: 'New', contacted: 'Contacted', converted: 'Converted', closed: 'Closed' };
  const statusPill  = { new: 'active', contacted: 'pending', converted: 'confirmed', closed: 'returned' };

  return (
    <>
      <div className="inq-header">
        <div>
          <div className="inq-title">💬 Facebook Marketplace Inquiries</div>
          <div className="inq-sub">Log messages you receive on Facebook and track them here.</div>
        </div>
        <Btn variant="primary" onClick={() => setShowForm(s => !s)}>
          {showForm ? '✕ Cancel' : '+ Log Inquiry'}
        </Btn>
      </div>

      {showForm && (
        <Panel>
          <PanelTitle>📝 Log New FB Inquiry</PanelTitle>
          <div className="form-grid">
            <FormField label="Customer Name *">
              <input value={form.name} onChange={e => set('name', e.target.value)} placeholder="e.g. Maria G." />
            </FormField>
            <FormField label="Phone / WhatsApp">
              <input type="tel" value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="408-555-0000" />
            </FormField>
            <FormField label="Toy They're Interested In" full>
              <select value={form.toyId} onChange={e => set('toyId', e.target.value)}>
                <option value="">-- Not specified --</option>
                {toys.map(t => <option key={t.id} value={t.id}>{t.emoji} {t.name}</option>)}
              </select>
            </FormField>
            <FormField label="Their Message *" full>
              <textarea
                value={form.message}
                onChange={e => set('message', e.target.value)}
                placeholder="Paste or type what they said on Facebook..."
                style={{ height: 90 }}
              />
            </FormField>
          </div>
          <div className="form-actions">
            <Btn variant="secondary" onClick={() => setShowForm(false)}>Cancel</Btn>
            <Btn variant="primary" onClick={logInquiry}>Save Inquiry ✓</Btn>
          </div>
        </Panel>
      )}

      {inquiries.length === 0 && !showForm && (
        <div className="inq-empty">
          <div className="inq-empty-icon">💬</div>
          <div>No inquiries logged yet.<br />Hit <strong>+ Log Inquiry</strong> whenever someone messages you on Facebook.</div>
        </div>
      )}

      <div className="book-list">
        {inquiries.map(inq => {
          const toy = toys.find(t => t.id === inq.toyId);
          return (
            <div key={inq.id} className="book-row">
              <div className="book-emoji">💬</div>
              <div className="book-info">
                <div className="book-name">
                  {inq.name}
                  <Pill variant={statusPill[inq.status]}>{statusLabel[inq.status]}</Pill>
                  <span className="inq-source">FB Marketplace</span>
                </div>
                <div className="book-meta">
                  {inq.phone && <>📞 {inq.phone}<br /></>}
                  {toy && <>🧸 Interested in: {toy.emoji} {toy.name}<br /></>}
                  💬 "{inq.message}"
                  <br />📅 Received {inq.created}
                </div>
              </div>
              <div className="book-actions">
                {inq.status === 'new' && (
                  <Btn variant="info" size="sm" onClick={() => updateStatus(inq.id, 'contacted')}>
                    ✓ Mark Contacted
                  </Btn>
                )}
                {(inq.status === 'new' || inq.status === 'contacted') && (
                  <Btn variant="success" size="sm" onClick={() => convertToBooking(inq)}>
                    → Convert to Booking
                  </Btn>
                )}
                {inq.status !== 'converted' && inq.status !== 'closed' && (
                  <Btn variant="ghost" size="sm" onClick={() => updateStatus(inq.id, 'closed')}>
                    Close
                  </Btn>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

/* ── Add Booking tab ──────────────────────────────────────── */
function AddBooking({ bookings, setBookings, toys, setToys, goTo }) {
  const [form, setForm] = useState({ name: '', phone: '', email: '', toyId: '', from: '', to: '', payLink: '', notes: '' });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const submit = () => {
    if (!form.name.trim() || !form.phone.trim() || !form.toyId) {
      alert('Name, phone and toy are required.'); return;
    }
    const newId = (bookings.length ? Math.max(...bookings.map(b => b.id)) : 0) + 1;
    setBookings(bs => [{ ...form, id: newId, toyId: parseInt(form.toyId), status: 'active', created: new Date().toLocaleDateString('en-US',{month:'short',day:'numeric'}) }, ...bs]);
    setToys(ts => ts.map(t => t.id === parseInt(form.toyId) ? { ...t, available: false } : t));
    alert(`✅ Booking added for ${form.name}!`);
    setForm({ name: '', phone: '', email: '', toyId: '', from: '', to: '', payLink: '', notes: '' });
    goTo('bookings');
  };

  return (
    <Panel>
      <PanelTitle>➕ Add a Booking Manually</PanelTitle>
      <p className="hint">Use this when a customer calls, texts, or messages you directly.</p>
      <div className="form-grid">
        <FormField label="Customer Name *"><input value={form.name} onChange={e => set('name', e.target.value)} placeholder="Jane Smith" /></FormField>
        <FormField label="Phone *"><input type="tel" value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="408-555-0000" /></FormField>
        <FormField label="Email" full><input type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="jane@email.com" /></FormField>
        <FormField label="Toy *" full>
          <select value={form.toyId} onChange={e => set('toyId', e.target.value)}>
            <option value="">-- Select a toy --</option>
            {toys.map(t => <option key={t.id} value={t.id}>{t.emoji} {t.name} (${t.price}/wk){!t.available ? ' [Rented]' : ''}</option>)}
          </select>
        </FormField>
        <FormField label="Pickup Date"><input type="date" value={form.from} onChange={e => set('from', e.target.value)} /></FormField>
        <FormField label="Return Date"><input type="date" value={form.to} onChange={e => set('to', e.target.value)} /></FormField>
        <FormField label="Payment Link (optional)" full><input value={form.payLink} onChange={e => set('payLink', e.target.value)} placeholder="https://venmo.com/u/..." /></FormField>
        <FormField label="Notes" full><textarea value={form.notes} onChange={e => set('notes', e.target.value)} /></FormField>
      </div>
      <div className="form-actions">
        <Btn variant="secondary" onClick={() => setForm({ name:'',phone:'',email:'',toyId:'',from:'',to:'',payLink:'',notes:'' })}>Clear</Btn>
        <Btn variant="primary" onClick={submit}>Add Booking ✓</Btn>
      </div>
    </Panel>
  );
}

/* ── Calendar tab ─────────────────────────────────────────── */
function Calendar({ bookings, blocked, goTo }) {
  const today = new Date();
  const year = today.getFullYear(), month = today.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthName = today.toLocaleString('default', { month: 'long' });
  const pad = n => String(n).padStart(2, '0');
  const ds = d => `${year}-${pad(month + 1)}-${pad(d)}`;

  const getStatus = d => {
    const s = ds(d);
    if (bookings.some(b => b.status === 'active' && s >= b.from && s <= b.to)) return 'booking';
    if (blocked.some(b => s >= b.from && s <= b.to)) return 'blocked';
    return 'free';
  };

  const blanks = Array(firstDay).fill(null);
  const days   = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <>
      <div className="cal-panel">
        <div className="cal-header">{monthName} {year}</div>
        <div className="cal-grid">
          {['Su','Mo','Tu','We','Th','Fr','Sa'].map(d => <div key={d} className="cal-lbl">{d}</div>)}
          {blanks.map((_, i) => <div key={`b${i}`} />)}
          {days.map(d => {
            const s = getStatus(d);
            const isToday = d === today.getDate();
            return (
              <div key={d} className={`cal-day${isToday ? ' today' : ''}${s === 'booking' ? ' has-booking' : ''}${s === 'blocked' ? ' blocked' : ''}`}>
                <span>{d}</span>
                {s !== 'free' && <div className="cal-dot" />}
              </div>
            );
          })}
        </div>
        <div className="cal-legend">
          <span><span className="leg-swatch booking" />Active rental</span>
          <span><span className="leg-swatch blocked" />Blocked</span>
          <span><span className="leg-swatch today-s" />Today</span>
        </div>
      </div>
      <SectionHead title="Blocked Dates" />
      <div className="book-list">
        {blocked.length === 0 && <p className="empty">No blocked dates.</p>}
        {blocked.map(b => (
          <div key={b.id} className="book-row">
            <div className="book-emoji">🚫</div>
            <div className="book-info">
              <div className="book-name">{fmtDate(b.from)} → {fmtDate(b.to)} <Pill variant="blocked">Blocked</Pill></div>
              <div className="book-meta">{b.reason || 'No reason'}</div>
            </div>
          </div>
        ))}
      </div>
      <Btn variant="primary" onClick={() => goTo('blockDate')} style={{ marginTop: '1rem' }}>+ Block New Dates</Btn>
    </>
  );
}

/* ── Block Date tab ───────────────────────────────────────── */
function BlockDate({ blocked, setBlocked }) {
  const [form, setForm] = useState({ from: '', to: '', reason: '' });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const submit = () => {
    if (!form.from || !form.to) { alert('Please select both dates.'); return; }
    const newId = (blocked.length ? Math.max(...blocked.map(b => b.id)) : 0) + 1;
    setBlocked(bs => [...bs, { ...form, id: newId }]);
    setForm({ from: '', to: '', reason: '' });
    alert('✅ Dates blocked!');
  };

  return (
    <>
      <Panel>
        <PanelTitle>🚫 Block Dates</PanelTitle>
        <p className="hint">Block dates when you're unavailable — customers won't be able to book during these times.</p>
        <div className="form-grid">
          <FormField label="From Date *"><input type="date" value={form.from} onChange={e => set('from', e.target.value)} /></FormField>
          <FormField label="To Date *"  ><input type="date" value={form.to}   onChange={e => set('to',   e.target.value)} /></FormField>
          <FormField label="Reason (optional)" full><input value={form.reason} onChange={e => set('reason', e.target.value)} placeholder="e.g. Family vacation, Holiday" /></FormField>
        </div>
        <div className="form-actions">
          <Btn variant="secondary" onClick={() => setForm({ from:'', to:'', reason:'' })}>Clear</Btn>
          <Btn variant="primary" onClick={submit}>Block These Dates</Btn>
        </div>
      </Panel>
      <SectionHead title="Currently Blocked" />
      <div className="book-list">
        {blocked.length === 0 && <p className="empty">No blocked dates.</p>}
        {blocked.map(b => (
          <div key={b.id} className="book-row">
            <div className="book-emoji">🚫</div>
            <div className="book-info">
              <div className="book-name">{fmtDate(b.from)} → {fmtDate(b.to)}</div>
              <div className="book-meta">{b.reason || 'No reason'}</div>
            </div>
            <div className="book-actions">
              <Btn variant="danger" size="sm" onClick={() => setBlocked(bs => bs.filter(x => x.id !== b.id))}>Remove</Btn>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

/* ── Inventory tab ────────────────────────────────────────── */
function Inventory({ toys, setToys }) {
  const toggle = id => setToys(ts => ts.map(t => t.id === id ? { ...t, available: !t.available } : t));
  return (
    <Panel>
      <div className="inv-wrap">
        <table className="inv-table">
          <thead><tr><th>Toy</th><th>Ages</th><th>Price</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            {toys.map(t => (
              <tr key={t.id}>
                <td><strong>{t.emoji} {t.name}</strong></td>
                <td>{t.age}</td>
                <td>${t.price}/wk</td>
                <td><span className={`tag tag-${t.available ? 'avail' : 'rented'}`}>{t.available ? 'Available' : 'Rented'}</span></td>
                <td><Btn variant="secondary" size="sm" onClick={() => toggle(t.id)}>{t.available ? 'Mark Rented' : 'Mark Available'}</Btn></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}
