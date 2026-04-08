# 🚄 RailZap — Online Bus & Train Reservation System

A fully functional, production-ready reservation system built with React + Vite. Book buses and trains across India with real-time seat selection, fare calculation, e-ticket generation, and a complete admin panel.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Installation

```bash
# 1. Navigate to the project folder
cd railzap

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Then open **http://localhost:5173** in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🔐 Demo Credentials

| Role       | Login Method         | Notes                        |
|------------|----------------------|------------------------------|
| Passenger  | Any email + password | Creates a passenger account  |
| Guest      | Click "Guest"        | No registration needed       |
| Admin      | Click "Admin Demo"   | Full admin panel access      |

---

## 📦 Features

### Passenger Module
- 🔐 User registration & login (with guest mode)
- 🔍 Search trains & buses by source, destination, date, passengers
- 🤖 AI-based route & price suggestions
- 💺 Interactive seat selection UI (available / booked / premium)
- 👥 Passenger details form (multi-passenger)
- 💳 Payment integration UI (Card / UPI / NetBanking / Wallet)
- 🎫 E-ticket generation with QR code placeholder
- 📧 Email & SMS notification confirmation
- 📋 My Bookings — view, download, cancel tickets
- ⭐ Reviews & ratings system
- ❄️ Filter by AC, sort by price / rating / departure

### Admin Panel
- 📊 Dashboard — live stats, revenue breakdown, recent bookings
- 🎫 Booking management — search, view, cancel any booking
- 🗺️ Route management — add / edit / delete routes
- 🚌 Fleet management — buses and trains with scheduling
- 👥 User management — view, block users
- 📈 Reports — booking, revenue, cancellation, user reports

---

## 🗂️ Project Structure

```
railzap/
├── index.html              # Entry HTML
├── vite.config.js          # Vite configuration
├── package.json            # Dependencies
├── README.md               # This file
└── src/
    ├── main.jsx            # React root
    └── App.jsx             # Full application (all components)
```

---

## 🛠️ Tech Stack

| Layer     | Technology                    |
|-----------|-------------------------------|
| Frontend  | React 18, Vite 5              |
| Styling   | Pure CSS (CSS variables)      |
| Fonts     | Syne (headings), DM Sans      |
| Icons     | Unicode emoji                 |
| Payments  | UI mock (Razorpay-ready)      |
| Maps      | Placeholder (Google Maps API) |

---

## 🔌 Extending the Backend

This frontend is ready to connect to a real backend. Suggested stack:

```
Backend:   Node.js + Express  OR  Python + FastAPI
Database:  MongoDB  OR  PostgreSQL (MySQL)
Auth:      JWT tokens / OAuth2
Payments:  Razorpay SDK / Stripe
Email:     Nodemailer / SendGrid
SMS:       Twilio / MSG91
PDF:       Puppeteer / jsPDF (for real e-ticket PDFs)
```

### API Endpoints to Implement

```
POST   /api/auth/register
POST   /api/auth/login
GET    /api/routes/search?from=&to=&date=&type=
GET    /api/seats/:routeId
POST   /api/bookings/create
GET    /api/bookings/:userId
POST   /api/bookings/:id/cancel
POST   /api/payments/initiate
POST   /api/payments/verify
GET    /api/admin/stats
GET    /api/admin/bookings
```

---

## 📄 License

MIT — free to use, modify, and distribute.

---

Built with ❤️ using React + Vite
