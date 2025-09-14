# Subscription Tracker

A Node.js/Express API for tracking user subscriptions, sending renewal reminders, and managing subscription workflows. Built with MongoDB, JWT authentication, and email notifications.

## Features

- User registration and authentication (JWT)
- Create, view, update, and delete subscriptions
- Workflow automation using n8n (no-code AI powered)
- Rate limiting and bot protection via Arcjet
- Secure password hashing (bcryptjs)

## Tech Stack

- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT for authentication
- n8n for workflow automation (no-code AI powered)
- Arcjet for security
- Day.js for date handling

## Setup Instructions

1. **Clone the repository**
   ```
   git clone <repo-url>
   cd subscription-tracker
   ```
2. **Install dependencies**
   ```
   npm install
   ```
3. **Configure environment variables**
   - Copy `.env.example` to `.env` and fill in your MongoDB URI, JWT secret, email credentials,Arcjet keys.
4. **Start the server**
   ```
   npm run dev
   # or
   npm start
   ```
   The API will run at `http://localhost:8000` by default.

## API Endpoints

### Auth

- `POST /api/v1/auth/sign-up` — Register a new user (sets JWT as HTTP-only cookie)
- `POST /api/v1/auth/sign-in` — Login (sets JWT as HTTP-only cookie)
- `POST /api/v1/auth/sign-out` — Logout

### Users

- `GET /api/v1/users/` — List all users
- `GET /api/v1/users/:id` — Get user by ID (auth required)
- `PUT /api/v1/users/:id` — Update user (auth required)
- `DELETE /api/v1/users/:id` — Delete user (auth required)

### Subscriptions

- `GET /api/v1/subscriptions/` — List all subscriptions (auth required)
- `GET /api/v1/subscriptions/:id` — Get subscription by ID (auth required)
- `POST /api/v1/subscriptions/` — Create subscription (auth required)
- `PUT /api/v1/subscriptions/:id` — Update subscription (auth required)
- `DELETE /api/v1/subscriptions/:id` — Delete subscription (auth required)
- `GET /api/v1/subscriptions/user/:id` — Get subscriptions for user (auth required)
- `POST /api/v1/subscriptions/:id/cancel` — Cancel subscription (auth required)
- `GET /api/v1/subscriptions/upcoming-renewals` — Upcoming renewals

## Models

### User

- `name`: String (required)
- `email`: String (required, unique)
- `password`: String (hashed)

### Subscription

- `name`: String
- `price`: Number
- `currency`: String (USD, EUR, GBP)
- `frequency`: String (daily, weekly, monthly, yearly)
- `category`: String
- `paymentMethod`: String
- `status`: String (active, cancelled, expired)
- `startDate`: Date
- `renewalDate`: Date
- `user`: User reference

## Email Reminders

Automated reminders are triggered by n8n before subscription renewals (7, 5, 2, 1 days before) and can be configured to send emails or other notifications.

## Security

- Rate limiting and bot detection via Arcjet
- JWT-based authentication (token is set as an HTTP-only cookie on login and registration)

## Authentication Flow

After successful login or registration, the server sets a JWT token as an HTTP-only cookie named `token`. For all protected routes, the server reads and verifies this cookie to authenticate the user. The client does not need to manually send the token in the Authorization header.

- Passwords hashed with bcryptjs

## Deployment

This project can be deployed easily on platforms like:

- Render
- Railway
- Vercel (serverless functions)
- AWS / Azure / GCP

## Acknowledgements

- [Express.js](https://expressjs.com/) for backend framework
- [MongoDB](https://www.mongodb.com/) for database
- [n8n](https://n8n.io/) for workflow automation
- [Arcjet](https://arcjet.com/) for security

## License

ISC

![Node.js](https://img.shields.io/badge/Node.js-18.x-green)
![MongoDB](https://img.shields.io/badge/MongoDB-6.x-brightgreen)
![Express](https://img.shields.io/badge/Express.js-black)
![JWT](https://img.shields.io/badge/JWT-secure-orange)
![License: ISC](https://img.shields.io/badge/License-ISC-blue)

---
