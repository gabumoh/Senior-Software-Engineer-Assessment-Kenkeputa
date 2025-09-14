# 🍴 Restaurants API

A Node.js + TypeScript API for finding nearby restaurants using PostgreSQL with PostGIS/earthdistance functions.

---

## 🚀 Features

- Find nearby restaurants within a radius
- Haversine distance calculations
- Opening hours check (including overnight hours)
- Pagination support
- PostgreSQL with `cube` + `earthdistance` extensions

---

## 📦 Tech Stack

- **Node.js** + **TypeScript**
- **Express.js**
- **PostgreSQL 15** (with `cube` & `earthdistance`)
- **Docker & Docker Compose**
- **Jest** for testing

---

## ⚙️ Setup

### 1. Clone repo

```bash
git clone https://github.com/gabumoh/Senior-Software-Engineer-Assessment-Kenkeputa.git
cd Senior-Software-Engineer-Assessment-Kenkeputa
```

### 2. Install dependencies

```bash
npm install
```

### 3. Environment variables

Create a `.env` file in the project root:

```env
PORT=3000
DATABASE_URL=postgres://postgres:postgres@localhost:5432/restaurants
```

For Docker, environment values are already set in `docker-compose.yml`

## 🐘 Database Setup

### Option A: Local PostgreSQL

Make sure you have PostgreSQL installed with `cube` and `earthdistance` extensions.

Create DB + extensions:

```sql
CREATE DATABASE restaurants;
\c restaurants
CREATE EXTENSION IF NOT EXISTS cube;
CREATE EXTENSION IF NOT EXISTS earthdistance;
```

Run schema/init scripts (if any) inside `db/init`.

### Option B: Docker (recommended)

Spin up API + DB together:

```bash
docker compose up --build
```

This runs:

- `api` at <http://localhost:3000>
- `db` (PosgreSQL) exposed on port `5432`

## ▶️ Run

### Local (without Docker)

```bash
npm run dev
```

### Production build

```bash
npm run build
npm run start
```

### With Docker

```bash
docker compose up --build
```

## 🧪 Tests

Run unit tests:

```bash
npm test
```

Tests live in `tests/` and include:

- Haversine distance calculation
- Restaurant open/close logic
- Pagination helpers

## 📂 Project Structure

```bash
src/
    controllers/
    models/
    services/
    utils/
tests/
db/
    init/       # SQL init scripts
docker-compose.yml
```

## 🔑 Example API Requests

### Get nearby restaurants

```bash
curl "http://localhost:3000/restaurants?lat=40.7128&lng=-74.0060&radius=5000&page=1&limit=10"
```

👉 Parameters:

- `lat` (required) — latitude of user location
- `lng` (required) — longitude of user location
- `radius` (required) — search radius in meters
- `page` (optional) — default `1`
- `limit` (optional) — default `10`

## 🐳 Notes

- API waits for DB to be ready (thanks to `depends_on` in Docker Compose).
- Make sure you enable `cube` and `earthdistance` extensions in Postgres.
- If running locally without Docker, ensure Postgres is running on port `5432`.
