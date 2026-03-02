# Ucab – Cab Booking App (MERN)

Full-stack cab booking system: user registration, cab listing, booking, and admin dashboard.

## Tech Stack

- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT, bcryptjs, multer
- **Frontend:** React (Vite), React Router, Axios, Bootstrap

## Prerequisites

- **Windows** (or any OS)
- Node.js v16+
- **MongoDB Atlas** (cloud) – [Sign up free](https://www.mongodb.com/cloud/atlas)
- npm

## MongoDB Atlas setup (Windows)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and create an account (or log in).
2. **Create a cluster:** Click **Build a Database** → choose **M0 Free** → pick a region close to you → Create.
3. **Database access:** In the left sidebar, **Database Access** → **Add New Database User** → create a username and password (save them). Role: **Atlas admin** or **Read and write to any database**.
4. **Network access:** **Network Access** → **Add IP Address** → either:
   - **Allow Access from Anywhere** (`0.0.0.0/0`) for development, or  
   - Add your current IP if you prefer to restrict.
5. **Get connection string:** **Database** → **Connect** → **Drivers** → copy the connection string. It looks like:
   ```text
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
   Replace `<username>` and `<password>` with your DB user. Add the database name before `?`:
   ```text
   mongodb+srv://myuser:mypass@cluster0.xxxxx.mongodb.net/ucab?retryWrites=true&w=majority
   ```
   Use this as `MONGO_URI` in `server/.env`. If the password has special characters, [URL-encode](https://www.w3schools.com/tags/ref_urlencode.asp) them (e.g. `@` → `%40`).

## Setup

### 1. Backend

Open **PowerShell** or **Command Prompt**:

```powershell
cd server
npm install
```

Create `server/.env` (copy from `.env.example` and fill in your Atlas URI):

```env
PORT=8000
MONGO_URI=mongodb+srv://YOUR_USER:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/ucab?retryWrites=true&w=majority
JWT_SECRET=your-secret-key
```

Start the server:

```powershell
npm run dev
```

Server runs at **http://localhost:8000**. You should see: `MongoDB connected: ...`

### 2. Frontend

In a **new** PowerShell/Command Prompt window:

```powershell
cd client
npm install
npm run dev
```

App runs at **http://localhost:5173** (API requests are proxied to the backend).

## First-Time Admin

Register an admin via API (e.g. Postman):

- `POST http://localhost:8000/api/admin/register`
- Body: `{ "name": "Admin", "email": "admin@ucab.com", "password": "admin123" }`

Then log in at **http://localhost:5173/admin/login**.

### Troubleshooting (Atlas)

- **Connection timeout / ECONNREFUSED:** Add your IP (or `0.0.0.0/0`) under **Network Access** in Atlas.
- **Authentication failed:** Check username/password in `MONGO_URI`; URL-encode special characters in the password.
- **MongoServerSelectionError:** Ensure the cluster is running and the host in the URI matches your cluster (e.g. `cluster0.xxxxx.mongodb.net`).

## Features

- **User:** Register, login, browse cabs, book ride (pickup/drop, date/time, fare), my bookings, cancel booking
- **Admin:** Login, dashboard (counts + chart), manage users (list, edit, delete), manage cabs (list, add, edit, delete, image upload), view all bookings

## Project Structure

```
ucab/
├── server/
│   ├── db/config.js
│   ├── models/         (User, Admin, Car, MyBooking)
│   ├── controllers/
│   ├── routes/
│   ├── middlewares/    (auth, multer)
│   ├── uploads/
│   └── server.js
├── client/
│   ├── src/
│   │   ├── api/
│   │   ├── components/ (Unav, Anav)
│   │   ├── context/    (AuthContext)
│   │   └── pages/      (user + admin)
│   └── index.html
└── README.md
```
