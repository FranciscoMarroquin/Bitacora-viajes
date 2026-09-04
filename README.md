# Bitácora de Viajes

A full-stack web application for creating and managing personal travel journals. Users can register, sign in, document their trips, upload images, and manage their own entries through a responsive dashboard. Administrators have additional tools for managing users and travel records.

This application was developed by a three-person team as the final project for the **Full Stack Web I** course during the January–June 2026 semester.

## Features

- User registration and authentication with JSON Web Tokens (JWT)
- Secure password hashing with bcrypt
- Protected routes and automatic sign-out when a session expires
- User-specific travel records
- Create, view, update, and delete travel entries
- Image uploads for travel entries
- Form and request validation with Zod
- Server-state management and caching with TanStack Query
- Light and dark interface themes
- Role-based access control for administrators
- Administrative management of users, roles, and travel entries
- Centralized API error handling and user-facing notifications
- Security middleware and configurable cross-origin resource sharing

## Tech Stack

### Frontend

- React 19
- TypeScript
- Vite
- React Router
- TanStack Query
- React Hook Form
- Axios
- Zod
- React Toastify
- CSS

### Backend

- Node.js
- Express
- TypeScript
- MongoDB
- Mongoose
- JSON Web Tokens
- bcrypt
- Multer
- Zod
- Helmet
- CORS

## Project Structure

```text
Bitacora-viajes/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── index.ts
│   │   └── seed.ts
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
└── frontend/
    ├── src/
    │   ├── api/
    │   ├── assets/
    │   ├── components/
    │   ├── context/
    │   ├── layouts/
    │   ├── pages/
    │   ├── services/
    │   ├── types/
    │   └── App.tsx
    ├── .env.example
    ├── package.json
    └── vite.config.ts
```

## Getting Started

### Prerequisites

Before running the application, install:

- A current LTS release of [Node.js](https://nodejs.org/)
- npm
- [MongoDB](https://www.mongodb.com/) locally, or access to a MongoDB deployment

### 1. Clone the repository

```bash
git clone https://github.com/FranciscoMarroquin/Bitacora-viajes.git
cd Bitacora-viajes
```

Because this is currently a private repository, your GitHub account must have access to clone it.

### 2. Configure and run the backend

```bash
cd backend
npm install
cp .env.example .env
```

Configure `backend/.env` with values appropriate for your environment:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/bitacora_viajes
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=1d
FRONTEND_URL=http://localhost:5173
```

Start the backend development server:

```bash
npm run dev
```

The API will be available at `http://localhost:5000/api` by default.

### 3. Configure and run the frontend

Open another terminal from the repository root:

```bash
cd frontend
npm install
cp .env.example .env
```

Confirm that `frontend/.env` points to the backend API:

```env
VITE_API_BASE=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

### Optional: seed the database

From the `backend` directory, run:

```bash
npm run seed
```

Review `src/seed.ts` before running this command so you know which records will be created.

> Never commit `.env` files or production secrets to the repository.

## API Overview

### Authentication

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Public | Create a user account |
| `POST` | `/api/auth/login` | Public | Authenticate a user |

### Travel Entries

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/viajes` | Authenticated | List the current user's travel entries |
| `GET` | `/api/viajes/:id` | Authenticated | Retrieve a travel entry |
| `POST` | `/api/viajes` | Authenticated | Create a travel entry, with an optional image |
| `PUT` | `/api/viajes/:id` | Authenticated | Update a travel entry, with an optional image |
| `DELETE` | `/api/viajes/:id` | Authenticated | Delete a travel entry |

Requests that include an image must use `multipart/form-data`.

### Administration

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/admin/usuarios` | Administrator | List registered users |
| `PATCH` | `/api/admin/usuarios/:id/rol` | Administrator | Update a user's role |
| `GET` | `/api/admin/viajes` | Administrator | List all travel entries |
| `DELETE` | `/api/admin/viajes/:id` | Administrator | Delete any travel entry |

## Available Scripts

### Backend

| Command | Description |
| --- | --- |
| `npm run dev` | Start the API in development mode |
| `npm run build` | Compile TypeScript to JavaScript |
| `npm start` | Run the compiled server |
| `npm run seed` | Seed the database |

### Frontend

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and build the application |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build locally |

## Security

The project uses JWT authentication, bcrypt password hashing, role-based authorization, request validation, Helmet, and a restricted CORS configuration. Environment-specific secrets must be stored in local `.env` files and replaced with secure values before deployment.

## Contributors

- [Francisco Marroquín](https://github.com/FranciscoMarroquin)
- [Erick Goytia](https://github.com/ErickGoytia)
- [Cristian Cordova](https://github.com/Cristian-Cordova)

## Project Status

This is an academic project created for learning and portfolio purposes. No public production deployment is currently documented.

## License

This repository does not currently include a project-level license. Contact the maintainers before reusing or redistributing its source code.
