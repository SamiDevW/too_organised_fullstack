# Task Manager Pro

A professional, full-stack collaborative task management application built with Node.js, Express, MySQL, and React Native (Expo). This version features a robust project-based system for team collaboration.

## Features

- **Project-Scoped Tasks**: Organize your workflow into distinct projects.
- **Team Collaboration**: Invite members to projects using their unique Public Tag.
- **Task Attribution**: Assign specific tasks to project members for clear responsibility.
- **Vertical & Horizontal Layouts**: Optimized mobile dashboard with toggleable Board and List views.
- **Secure Authentication**: Argon2-based hashing and JWT-secured sessions.
- **Environment Hardening**: Production-ready security with Helmet, HPP, Rate Limiting, and XSS sanitization.
- **Containerization**: Full Docker and Docker Compose orchestration for effortless deployment.

---

## Installation and Setup

### 1. Backend Service

Navigate to the backend directory and install dependencies:

```bash
cd backend
npm install
```

Configure environment variables:

1. Create a `.env` file in the `backend` folder.
2. Define `DB_HOST`, `DB_USER`, `DB_PASS`, `DB_NAME`, `JWT_SECRET`, and `PORT`.

Initialize the database schema:

```bash
npm run db:init
```

Start the development server:

```bash
npm run dev
```

### 2. Frontend Application

Navigate to the frontend directory and install dependencies:

```bash
cd frontend
npm install
```

Configure environment variables:

1. Create a `.env` file in the `frontend` folder.
2. Define `EXPO_PUBLIC_API_URL` (e.g., your backend IP or ngrok URL).

Start the Expo development server:

```bash
npx expo start
```

---

## Deployment with Docker

To run the entire stack (Backend + MySQL) using Docker, execute the following command in the project root:

```bash
docker-compose up --build
```

The app can be deployed via EAS (Expo Application Services) :

Create and expo account.

Then

```bash
# install EAS
npm install -g eas-cli
# log in
eas login
# init the project
eas init
# build android and depoly
eas submit -p android
```

---

## Technical Specifications

- **Architecture**: ES Modules (ESM), Repository Pattern (clean data separation).
- **Backend**: Node.js, Express.js, MySQL (mysql2).
- **Frontend**: React Native, Expo, React Native Paper (MD3).
- **Security**: JWT (auth), Argon2 (hashing), Zod (validation), Helmet & HPP (headers), XSS Sanitizer.
- **Database**: Relational MySQL with Foreign Key Cascade integrity.
