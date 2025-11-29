# AI Smart Campus Vehicle Access & Parking Management System (v3)

A full-stack, production-style web application for managing vehicle access and parking in a campus using AI-based number plate OCR, email alerts, and role-based access.

## Tech Stack

- **Backend**: Node.js, Express, MongoDB, Mongoose
- **Frontend**: React (Vite)
- **Auth**: JWT-based auth (Authorization header)
- **Styling**: Plain CSS (clean, responsive, improved auth UI)
- **AI / OCR**: External OCR HTTP API (e.g. OCR.space)
- **Email Alerts**: SendGrid (`@sendgrid/mail`)

---

## Features (High Level)

- Initial Admin setup (no hardcoded users)
- JWT login/logout with roles (`admin`, `security`, `management`)
- Registered vehicles CRUD (admin only)
- Vehicle entries with AI plate scan + image upload
- Automatic flag: registered vs unknown
- Email alerts for unknown/denied vehicles (SendGrid)
- Dashboard with stats & recent entries
- Protected frontend routes with React Router
- Clean, modern UI for Login & Admin Setup screens

See backend & frontend `.env.example` for configuration.

---

## Quick Start

```bash
# Backend
cd backend
npm install
npm run dev

# Frontend
cd ../frontend
npm install
npm run dev
```
