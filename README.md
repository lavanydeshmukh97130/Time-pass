# Shivay Residency Website (React + Backend)

This project is split into:

- `frontend/` - React (component-based website)
- `backend/` - Express API with MongoDB for inquiry submissions

## Backend environment setup

Create `backend/.env` from `backend/.env.example`:

```bash
cd backend
cp .env.example .env
```

Set a valid `MONGO_URI` in `backend/.env` (local or Atlas).

## Run backend

```bash
cd backend
npm install
npm run dev
```

Backend runs on `http://localhost:4000`.

## Run frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`.

## Admin page

Open:

- `http://localhost:5173/admin`

This page fetches and lists all inquiries from backend.

## One-click WhatsApp inquiry

A floating WhatsApp button is available on the main website.
Update phone number/message in:

- `frontend/src/components/WhatsAppButton.jsx`

## API

- `POST /api/inquiries`
  - Body:
    - `fullName` (required)
    - `mobile` (required)
    - `email`
    - `requirement`
    - `message`

- `GET /api/inquiries`
  - Returns all inquiries for admin page.

Submitted inquiries are stored in MongoDB.
