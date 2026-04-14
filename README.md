# Hamamat — Spa Booking App

A full-stack MERN spa appointment booking app inspired by the Hamamat Sheabutter Spa Institute design.

## Stack

| Layer | Tech |
|-------|------|
| Frontend | Next.js 14 + Tailwind CSS |
| Backend | Express.js |
| Database | MongoDB + Mongoose |
| Auth | JSON Web Tokens (JWT) |

---

## Project Structure

```
ai-folio/
├── backend/
│   ├── src/
│   │   ├── index.js          # Express entry point
│   │   ├── seed.js           # DB seeder
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Service.js
│   │   │   └── Booking.js
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   ├── services.js
│   │   │   └── bookings.js
│   │   └── middleware/
│   │       └── auth.js
│   └── package.json
└── frontend/
    ├── app/
    │   ├── page.js           # Homepage
    │   ├── login/page.js
    │   ├── register/page.js
    │   ├── book/page.js      # Service selection + booking modal
    │   └── dashboard/page.js # User bookings
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Hero.jsx
    │   ├── Services.jsx
    │   ├── AboutUs.jsx
    │   ├── HoursLocation.jsx
    │   ├── Footer.jsx
    │   └── BookingModal.jsx
    └── lib/
        ├── api.js            # Axios API helpers
        └── auth.js           # JWT localStorage helpers
```

---

## Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env          # edit MONGO_URI and JWT_SECRET
npm run dev                   # starts on http://localhost:5000
```

Seed the database (services + admin user):
```bash
node src/seed.js
```

### 2. Frontend

```bash
cd frontend
npm install
cp .env.local.example .env.local
npm run dev                   # starts on http://localhost:3000
```

---

## API Endpoints

### Auth
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/api/auth/register` | — | Register a new user |
| POST | `/api/auth/login` | — | Login, returns JWT |
| GET | `/api/auth/me` | ✅ | Get current user |

### Services
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | `/api/services` | — | List all active services |
| GET | `/api/services/:id` | — | Get single service |
| POST | `/api/services` | Admin | Create service |
| PUT | `/api/services/:id` | Admin | Update service |
| DELETE | `/api/services/:id` | Admin | Soft-delete service |

### Bookings
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/api/bookings` | ✅ | Create a booking |
| GET | `/api/bookings/my` | ✅ | My bookings |
| GET | `/api/bookings/slots?serviceId=&date=` | — | Available time slots |
| PATCH | `/api/bookings/:id/cancel` | ✅ | Cancel own booking |
| GET | `/api/bookings` | Admin | All bookings |
| PATCH | `/api/bookings/:id/status` | Admin | Update booking status |

---

## Default Credentials (after seed)

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@hamamat.com | admin123 |
