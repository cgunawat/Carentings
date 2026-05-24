// ── Toy inventory ──────────────────────────────────────────
export const TOYS = [
  { id: 1,  name: "LEGO City Set",        emoji: "🏗️", age: "5-12 yrs", price: 15, category: "Building", available: true },
  { id: 2,  name: "Baby Activity Gym",    emoji: "🌈", age: "0-12 mo",  price: 10, category: "Baby",     available: true },
  { id: 3,  name: "Thomas Train Table",   emoji: "🚂", age: "2-6 yrs",  price: 20, category: "Play",     available: false },
  { id: 4,  name: "Kids Microscope",      emoji: "🔬", age: "6-12 yrs", price: 12, category: "Science",  available: true },
  { id: 5,  name: "Wooden Blocks Set",    emoji: "🧱", age: "1-4 yrs",  price: 8,  category: "Building", available: true },
  { id: 6,  name: "Playdoh Kitchen",      emoji: "🍕", age: "3-8 yrs",  price: 10, category: "Creative", available: true },
  { id: 7,  name: "Art Easel",            emoji: "🎨", age: "4-10 yrs", price: 12, category: "Creative", available: false },
  { id: 8,  name: "Trampoline (small)",   emoji: "⬆️", age: "3-8 yrs",  price: 25, category: "Active",   available: true },
  { id: 9,  name: "Sensory Play Kit",     emoji: "🌊", age: "0-3 yrs",  price: 9,  category: "Baby",     available: true },
  { id: 10, name: "Board Game Bundle",    emoji: "🎲", age: "6+ yrs",   price: 14, category: "Games",    available: true },
];

// ── Business config ─────────────────────────────────────────
export const BUSINESS = {
  name: "Carentings",
  address: "123 Carentings Lane, San Jose, CA",
  phone: "",         // add your phone
  email: "",         // add your email
  venmo: "",         // e.g. https://venmo.com/u/yourhandle
  paypal: "",        // e.g. https://paypal.me/yourhandle
  zelle: "",         // your phone or email for Zelle
};

// ── Initial sample bookings ─────────────────────────────────
export const INITIAL_BOOKINGS = [
  { id: 1, name: "Sarah M.",  toyId: 3, phone: "408-555-0101", email: "sarah@email.com",  from: "2026-05-20", to: "2026-05-27", status: "active",   payLink: "",                            notes: "",                  created: "May 18" },
  { id: 2, name: "James T.",  toyId: 1, phone: "408-555-0182", email: "james@email.com",  from: "2026-06-01", to: "2026-06-07", status: "pending",  payLink: "",                            notes: "First time renter", created: "May 22" },
  { id: 3, name: "Priya K.",  toyId: 5, phone: "408-555-0143", email: "priya@email.com",  from: "2026-05-10", to: "2026-05-17", status: "returned", payLink: "https://venmo.com/u/carentings", notes: "",               created: "May 08" },
];

export const INITIAL_BLOCKED = [
  { id: 1, from: "2026-05-28", to: "2026-05-30", reason: "Family travel" },
];
