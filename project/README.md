# MERN RBAC Audit App

A beginner-friendly MERN stack application with JWT authentication, role-based access control, admin user management, and MongoDB audit trail logging.

## Full Folder Structure

```text
project/
  client/
    src/
      api/
      components/
      context/
      hooks/
      pages/
      styles/
    .env.example
    index.html
    package.json
    vite.config.js
  server/
    src/
      config/
      controllers/
      middleware/
      models/
      routes/
      utils/
    .env.example
    package.json
  package.json
  README.md
```

## Step-by-Step Setup

1. Open the project root in your terminal.
2. Install the root dependency for the combined dev script:

```bash
npm install
```

3. Install backend dependencies:

```bash
npm --prefix server install
```

4. Install frontend dependencies:

```bash
npm --prefix client install
```

5. Create `server/.env` from `server/.env.example` and add your MongoDB Atlas connection string.
6. Create `client/.env` from `client/.env.example`.
7. Start the app:

```bash
npm run dev
```

## Environment Variables

### `server/.env`

```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=1d
CLIENT_URL=http://localhost:5173
```

### `client/.env`

```env
VITE_API_URL=http://localhost:5000/api
```

## Commands

Run both apps together:

```bash
npm run dev
```

Run backend only:

```bash
npm --prefix server run dev
```

Run frontend only:

```bash
npm --prefix client run dev
```

## Features Included

- Public page for guests
- Information page for logged-in users and admins
- Admin-only user management page
- Admin-only audit dashboard with filters
- User registration and login
- JWT authentication
- Password hashing with bcrypt
- Frontend and backend route protection
- Automatic audit logging middleware
- MongoDB collection named `audit_logs`

## Important Notes

- The first registered account becomes `admin` so you can immediately test admin features.
- Audit logs store IP address, email, URL, clicked button, submitted data, timestamp, method, status code, and user agent.
- Password values are automatically redacted before audit data is stored.
