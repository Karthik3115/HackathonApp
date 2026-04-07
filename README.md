# HackHearth - Hackathon Management Platform

A production-ready full-stack platform for managing hackathons, teams, and project evaluations.

## Features

- **Authentication & Authorization:** JWT-based login/register with role-based access control (Participant, Organizer, Judge).
- **Participant Flow:** Create/join teams, register for events, and submit projects before the deadline.
- **Organizer Flow:** Launch hackathons, manage and approve teams.
- **Judge Flow:** Evaluate assigned submissions based on Innovation, Impact, and Design.
- **Leaderboard:** Dynamic ranking system based on averaged judge scores.

## Tech Stack

- **Frontend:** React (Vite), Tailwind CSS, Lucide Icons, Axios.
- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT, Bcrypt.
- **Styling:** Premium, modern UI with Tailwind CSS.

## Getting Started

### Prerequisites
- Node.js installed.
- MongoDB instance running locally (or Atlas).

### Backend Setup
1. Navigate to the `backend` folder.
2. Run `npm install` to install dependencies.
3. Create a `.env` file with the following:
   ```env
   PORT=5001
   MONGO_URI=mongodb://localhost:27017/HackathonApp
   JWT_SECRET=your_super_secret_jwt_key
   ```
4. Start the server: `npm start` (or `npm run dev` if nodemon is configured).

### Frontend Setup
1. Navigate to the `frontend` folder.
2. Run `npm install`.
3. Start the development server: `npm run dev`.

## API Endpoints

- `POST /auth/register`: Create new account.
- `POST /auth/login`: User session initialization.
- `POST /hackathons`: Create hackathon (Organizer only).
- `GET /hackathons`: List all events.
- `POST /teams`: Create a squad.
- `POST /teams/join`: Request to join a squad.
- `POST /submissions`: Upload project submission.
- `POST /scores`: Judge scoring (Judge only).
- `GET /scores/leaderboard/:hackathonId`: View rankings.
