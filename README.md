# Hizb Ullah | Full-Stack Developer Portfolio

A modern full-stack developer portfolio built with React, Vite, Node.js and Express. The application showcases technical skills, software projects and professional information, with a working backend-powered contact form.

## Overview

This project combines a responsive React frontend with a separately structured Express REST API.

## Features

- Responsive developer portfolio.
- Dark and gold visual theme.
- Developer profile and technical skills showcase.
- Project portfolio.
- Functional contact form.
- Resend-powered email delivery.
- Zod request validation.
- Configurable CORS allowlist.
- Helmet security headers.
- General API rate limiting.
- Contact-specific rate limiting.
- Honeypot spam protection.
- Centralized error handling.
- Automated backend tests.

## Technology Stack

### Frontend
- React
- Vite
- JavaScript
- Tailwind CSS
- Framer Motion
- React Icons
- Oxlint

### Backend
- Node.js
- Express.js
- Zod
- Resend
- Helmet
- CORS
- express-rate-limit
- dotenv

### Development Tools
- ESLint
- Node.js Test Runner
- Git and GitHub

## Project Structure

```text
Hizb_Ullah_Portfolio/
├── public/
├── src/
│   ├── App.jsx
│   ├── App.css
│   └── index.css
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── validators/
│   │   ├── app.js
│   │   └── server.js
│   ├── tests/
│   ├── .env.example
│   └── package.json
├── package.json
├── .gitignore
└── README.md
```

## Prerequisites

- Node.js
- npm
- Git
- Resend account for contact email functionality

## Installation

Clone the repository:

```bash
git clone https://github.com/Hizbullah-Habib/Hizb-Ullah-Portfolio.git
cd Hizb-Ullah-Portfolio
```

Install frontend dependencies:

```bash
npm install
```

Install backend dependencies:

```bash
cd server
npm install
```

## Environment Configuration

### Frontend Environment

Create a `.env` file in the project root:

```env
VITE_API_BASE_URL=http://localhost:5000
```

### Backend Environment

Create `server/.env`:

```env
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:5173
RESEND_API_KEY=your_resend_api_key_here
CONTACT_RECEIVER_EMAIL=your_email@example.com
```

Replace the placeholder values with your own configuration.

**Security guidelines:**
- Never commit actual `.env` files.
- Never expose Resend API keys in frontend code.
- Keep secrets in local environment files or hosting-provider environment settings.
- Use `.env.example` for placeholder values only.
- Configure trusted frontend origins in `CLIENT_URL`. Multiple origins can be comma-separated.

## Running the Application

Start the backend in one terminal:

```bash
cd server
npm run dev
```

Start the frontend in another terminal:

```bash
npm run dev
```

Local development URLs:

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:5000 |

## API Documentation

### Health Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Backend health check |
| GET | `/api/v1/health` | Versioned health check |

### Contact Endpoint

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/contact` | Submit a contact message |

Example request:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Project Inquiry",
  "message": "I would like to discuss a software project.",
  "website": ""
}
```

The `website` field is a honeypot field for basic automated spam detection. Genuine visitors should leave it empty.

Successful contact submissions are processed through the Resend email service.

## Security

The backend currently implements:

- Helmet security headers.
- Configurable CORS origin allowlist.
- JSON request body limit of 10KB.
- General API rate limit of 100 requests per 15 minutes.
- Contact endpoint rate limit of 10 requests per 15 minutes.
- Zod request validation.
- Honeypot spam protection.
- Centralized error handling.
- Environment-based secret management.

**Production consideration:** Rate limiting currently uses an in-memory store. A shared persistent store should be configured before deploying multiple backend instances.

## Testing and Code Quality

### Frontend Production Build

```bash
npm run build
```

### Frontend Lint

```bash
npm run lint
```

### Backend Tests

```bash
npm --prefix server test
```

### Backend Lint and Tests

```bash
npm --prefix server run check
```

The backend currently includes 15 automated tests covering health endpoints, CORS, security headers, request validation, contact email handling, spam protection and rate limiting.

## Deployment Preparation

The frontend and backend are designed for separate deployment.

Before production release:

1. Deploy the frontend to a static hosting platform.
2. Deploy the backend to a Node.js hosting platform.
3. Configure the production `VITE_API_BASE_URL`.
4. Set production frontend origins in `CLIENT_URL`.
5. Configure backend secrets through hosting environment variables.
6. Verify a custom email-sending domain with Resend.
7. Test production API endpoints and contact form.
8. Configure HTTPS and production monitoring.

Production deployment has not yet been completed.

## Future Development Roadmap

Planned enhancements:

- Database integration.
- Portfolio administration dashboard.
- Contact message management.
- AI Portfolio Assistant.
- AI Project Explainer.
- AI Resume Analyzer.
- Retrieval-Augmented Generation (RAG).
- Analytics and monitoring.

These are planned features, not currently implemented functionality.

## Author

**Hizb Ullah**

BS Software Engineering Student
Sir Syed CASE Institute of Technology, Islamabad

- GitHub: [Hizbullah-Habib](https://github.com/Hizbullah-Habib)

---

Built with React, Node.js, Express and Resend.
