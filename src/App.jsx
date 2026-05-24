import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { TOYS, INITIAL_BOOKINGS, INITIAL_BLOCKED } from './data/store';
import Nav from './components/Nav';
import Shop from './pages/Shop';
import BookPage from './pages/BookPage';
import Admin from './pages/Admin';
import About from './pages/About';
import './index.css';

export default function App() {
  // All state lives here so it's shared across pages
  const [toys, setToys]           = useState(TOYS.map(t => ({ ...t })));
  const [bookings, setBookings]   = useState(INITIAL_BOOKINGS);
  const [blocked, setBlocked]     = useState(INITIAL_BLOCKED);
  const [inquiries, setInquiries] = useState([]);

  const handleCustomerBooking = (form) => {
    const newId = (bookings.length ? Math.max(...bookings.map(b => b.id)) : 0) + 1;
    setBookings(bs => [{
      id: newId,
      name: form.name,
      toyId: form.toys[0],
      phone: form.phone,
      email: form.email,
      from: form.from,
      to: form.to,
      notes: form.notes,
      status: 'pending',
      payLink: '',
      created: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    }, ...bs]);
    // Mark toy unavailable
    if (form.toys[0]) {
      setToys(ts => ts.map(t => t.id === form.toys[0] ? { ...t, available: false } : t));
    }
  };

  return (
    <BrowserRouter>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Nav />
        <Routes>
          <Route path="/"     element={<Shop />} />
          <Route path="/book" element={<BookPage onSubmit={handleCustomerBooking} />} />
          <Route path="/about" element={<About />} />
          <Route path="/admin" element={
            <Admin
              bookings={bookings}     setBookings={setBookings}
              blocked={blocked}       setBlocked={setBlocked}
              toys={toys}             setToys={setToys}
              inquiries={inquiries}   setInquiries={setInquiries}
            />
          } />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
