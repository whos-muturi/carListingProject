# AutoHub Marketplace

Fullstack vehicle marketplace where users can post and browse cars/vehicles for:
- buy/sell
- lease
- hire

## Tech Stack
- Backend: Node.js + Express + PostgreSQL
- Frontend: React + Tailwind CSS (Vite)
- Language: JavaScript

## Project Structure
- `server` Express API + PostgreSQL access
- `client` React app

## Prerequisites
- Node.js 18+
- npm 9+
- Docker (optional, for PostgreSQL)
- PostgreSQL client (`psql`) for schema setup

## 1) Start PostgreSQL

Option A: Docker
```bash
docker compose up -d
```

Option B: Use your own local PostgreSQL instance.

## 2) Configure Backend Env

```bash
cd server
copy .env.example .env
```

Update `server/.env` if needed:
```env
PORT=5000
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/vehicle_marketplace
```

## 3) Create Database Table

Run:
```bash
psql postgresql://postgres:postgres@localhost:5432/vehicle_marketplace -f server/src/schema.sql
```

## 4) Install Dependencies

From project root:
```bash
npm run install:all
```

## 5) Run Fullstack App

From project root:
```bash
npm run dev
```

Apps:
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

## API

- `GET /api/health`
- `GET /api/listings?purpose=&q=&location=&minPrice=&maxPrice=`
- `POST /api/listings`

### POST body example
```json
{
  "title": "Toyota Corolla 2020 - Clean Condition",
  "make": "Toyota",
  "model": "Corolla",
  "year": 2020,
  "purpose": "sell",
  "price": 14500,
  "currency": "USD",
  "mileage": 52000,
  "location": "Austin, TX",
  "imageUrl": "https://example.com/car.jpg",
  "description": "Single owner, full service history."
}
```
