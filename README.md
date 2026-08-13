# Book Search

A small full-stack app for searching books by title, author, or ISBN.

## Tech stack

- Frontend: React, Vite, TypeScript
- Backend: Node.js, Express, TypeScript
- Book data: Open Library and Google Books

## Requirements

- Node.js 22
- Yarn

If Yarn is not available, enable it with:

```bash
corepack enable
```

## Setup

Clone the repository and open two terminals in the project folder.

### Backend

```bash
cd backend
yarn install
cp .env.example .env
yarn dev
```

The backend runs on `http://localhost:4000`.

`CLIENT_URL` in `backend/.env` should match the frontend URL. The default value is already set for local development.

### Frontend

```bash
cd frontend
yarn install
yarn dev
```

Open `http://localhost:5173` in the browser.

The frontend uses `http://localhost:4000` by default. If the backend is running elsewhere, create `frontend/.env` and add:

```env
VITE_API_URL=http://localhost:4000
```

## Useful commands

Run these inside either `frontend` or `backend`:

```bash
yarn lint
yarn build
```

For the backend, run `yarn start` after `yarn build` to start the compiled version.

## API

```text
GET /health
GET /api/v1/books?q=harry&page=1&limit=10
```

The `q` parameter is required. `page` and `limit` are optional.
