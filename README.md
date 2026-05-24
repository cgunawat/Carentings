# Carentings 🧸

A toy rental platform built with React + Vite. Browse, book, and return quality toys by the week — no clutter, no commitment.

## Features

- **Toy Shop** — browsable catalog with category filters and availability status
- **Booking Flow** — customer booking form with EmailJS email notifications
- **Admin Panel** — manage bookings, FB Marketplace inquiries, inventory, calendar, and blocked dates
- **About Page** — co-founder profile page
- **FB Inquiry Tracker** — log Facebook Marketplace messages and convert them to bookings in one click

## Tech Stack

- React 19 + Vite
- React Router v7
- EmailJS (booking confirmation emails)
- Lucide React (icons)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Environment Variables

Create a `.env` file with your EmailJS credentials:

```
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
VITE_EMAILJS_TEMPLATE_CUSTOMER=your_customer_template_id
VITE_EMAILJS_TEMPLATE_OWNER=your_owner_template_id
```

## Project Structure

```
src/
  pages/       # Shop, BookPage, Admin, About
  components/  # Nav, shared UI components
  data/        # Toy inventory and business config (store.js)
  utils/       # EmailJS service
```

## Business Config

Edit `src/data/store.js` to update your address, payment links (Venmo/PayPal/Zelle), and toy inventory.
