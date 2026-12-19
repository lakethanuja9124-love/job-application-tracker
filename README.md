<<<<<<< HEAD
# ApplyTrack — Job Application Tracker

A full-stack job application tracking app built with React, Vite, Express, MongoDB and JWT authentication. It helps a job seeker save opportunities, monitor application stages, and manage follow-up information in one dashboard.

## Features
- Register and sign in with securely hashed passwords and JWT sessions.
- Personal dashboard with total applications, in-progress count, interviews and offers.
- Create, edit and delete job applications.
- Track company, role, location, employment type, status, dates, salary, job URL and notes.
- Search by company, role or location; filter by application status.
- Responsive layout for desktop and mobile.
- User-owned records are protected by authentication and scoped to the signed-in account.

## Tech stack
- Frontend: React 18, Vite, Lucide React, CSS
- Backend: Node.js, Express
- Database: MongoDB with Mongoose
- Authentication: JWT and bcryptjs

## Requirements
- Node.js 18 or newer
- MongoDB Community Server locally, or a MongoDB Atlas connection string

## Run locally

1. Extract the ZIP and open a terminal in the project folder.
2. Install the root development dependency:

   ```bash
   npm install
   ```

3. Install server and client dependencies:

   ```bash
   npm run install:all
   ```

4. Create `server/.env` by copying `server/.env.example`. Set `MONGO_URI` and replace `JWT_SECRET` with a long random secret.

   Example:

   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/job_tracker
   JWT_SECRET=use_a_long_random_secret_here
   CLIENT_URL=http://localhost:5173
   ```

5. Start MongoDB, then run both apps from the project root:

   ```bash
   npm run dev
   ```

6. Open http://localhost:5173 in your browser. The API runs at http://localhost:5000.

## API overview
All job routes require `Authorization: Bearer <token>`.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Sign in |
| GET | `/api/health` | API health check |
| GET | `/api/jobs` | List jobs; optional `search` and `status` query params |
| POST | `/api/jobs` | Create job application |
| GET | `/api/jobs/stats` | Dashboard counts |
| PUT | `/api/jobs/:id` | Update an application |
| DELETE | `/api/jobs/:id` | Delete an application |

## Suggested GitHub repository description
**ApplyTrack — A full-stack job application tracker built with React, Express, MongoDB and JWT authentication. Manage job applications, statuses, interviews and notes from a responsive dashboard.**

## Before deploying
- Use a strong unique `JWT_SECRET` and keep `.env` files private.
- Configure `CLIENT_URL` to the deployed frontend origin.
- Set `VITE_API_URL` in the frontend build environment to the deployed API base URL, for example `https://your-api.example.com/api`.
- Enable HTTPS and configure your production database access rules.

## License
MIT — see `LICENSE`.
=======
# job-application-tracker
A Job Application Tracker built with the MERN stack to help users manage job applications, track application statuses, monitor interviews, and organize job opportunities through a simple and responsive dashboard.
>>>>>>> 37045b60a11e9e9bec963c47878baf55b369eca0
