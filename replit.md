# Oceano de Sabores

An artisanal confectionery website ("Confeitaria Artesanal") built with React + Node.js/Express.

## Architecture

- **Frontend**: React app using CRACO (Create React App Config Override), Tailwind CSS, Radix UI components, React Router, Recharts
  - Runs on port **5000** (host: 0.0.0.0)
  - Located in `frontend/`
- **Backend**: Node.js/Express REST API
  - Runs on port **3001** (localhost)
  - Located in `backend/`
  - Data stored in `backend/data/products.json` (JSON file-based persistence)

## Key Files

- `frontend/src/App.js` - Main React app with routes
- `frontend/craco.config.js` - CRACO config (devServer: host 0.0.0.0, port 5000, allowedHosts: "all")
- `frontend/.env` - Frontend env vars (PORT=5000, HOST=0.0.0.0, REACT_APP_BACKEND_URL)
- `backend/server.js` - Express API with CRUD for products
- `backend/data/products.json` - Products data store

## Routes (Frontend)

- `/` - Home page
- `/produtos` - Products listing
- `/galeria` - Gallery
- `/sobre` - About
- `/contato` - Contact
- `/admin` - Admin panel

## API Endpoints (Backend :3001)

- `GET /api/products` - List all products
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

## Workflows

- **Start application** - `cd frontend && npm run start` (webview, port 5000)
- **Backend API** - `cd backend && node server.js` (console, port 3001)

## Dependencies

- Frontend: React 19, CRACO 7, react-router-dom v7, Radix UI, Tailwind CSS, axios, zod, react-hook-form
- Backend: Express, cors (no external database - uses local JSON file)
