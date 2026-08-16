# Job Portal — Full-Stack MERN Application

A production-ready job portal built with the MERN stack, featuring role-based access control across two user types (Recruiter and Job Seeker), 15+ RESTful APIs, cloud-based resume storage, and a performance-optimized React frontend.

🔗 **Live Demo:** [jobportal-frontend-ten.vercel.app](https://jobportal-frontend-ten.vercel.app)  
📦 **Backend Repo:** [github.com/codewithabhi2003/jobportal-backend](https://github.com/codewithabhi2003/jobportal-backend)

---

## Features

### For Recruiters
- Post, edit, and delete job listings
- View and manage all applications received
- Update application status (shortlisted / rejected)
- Access recruiter-only dashboard with applicant overview

### For Job Seekers
- Browse and search jobs with dynamic multi-parameter filtering
- Apply to jobs with resume upload (stored on Cloudinary)
- Track application history and current status
- Profile management with cloud-stored resume

### System-Wide
- JWT-based authentication with protected routes for both roles
- Role-based access control (RBAC) — routes and APIs enforce role at every layer
- Multer file validation before Cloudinary upload
- Fully responsive UI with code-splitting and lazy loading
- CI/CD via GitHub Actions with environment-based deployment on Vercel

---

## Tech Stack

**Frontend**
- React.js v18 — code-splitting, lazy loading, dynamic routing
- Tailwind CSS — responsive UI
- Axios — HTTP client with interceptors

**Backend**
- Node.js + Express.js — MVC architecture
- MongoDB + Mongoose ODM — data modeling and queries
- JWT + Bcrypt — authentication and password security
- Multer — file validation middleware
- Cloudinary — cloud storage for resumes

**DevOps**
- GitHub Actions — automated build validation on every push
- Vercel — frontend deployment with environment config
- Render — backend deployment
- Postman — API testing and documentation

---

## Architecture

```
client/                  # React frontend
├── src/
│   ├── components/      # Reusable UI components
│   ├── pages/           # Route-level pages (lazy loaded)
│   ├── hooks/           # Custom hooks
│   └── utils/           # Axios instance, helpers

server/                  # Express backend
├── controllers/         # Route handler logic
├── models/              # Mongoose schemas
├── routes/              # API route definitions
├── middleware/          # Auth middleware, role guard, Multer
└── utils/               # Cloudinary config, error handlers
```

---

## API Overview

All protected routes require `Authorization: Bearer <token>` header.

| Method | Endpoint | Role | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | Public | Register as Recruiter or Job Seeker |
| POST | `/api/auth/login` | Public | Login and receive JWT |
| GET | `/api/jobs` | Public | Get all jobs with filters |
| GET | `/api/jobs/:id` | Public | Get single job details |
| POST | `/api/jobs` | Recruiter | Post a new job |
| PUT | `/api/jobs/:id` | Recruiter | Update job listing |
| DELETE | `/api/jobs/:id` | Recruiter | Delete job listing |
| POST | `/api/applications/:jobId` | Job Seeker | Apply to a job |
| GET | `/api/applications/my` | Job Seeker | Get own applications |
| GET | `/api/applications/job/:jobId` | Recruiter | Get applicants for a job |
| PUT | `/api/applications/:id/status` | Recruiter | Update application status |
| GET | `/api/user/profile` | Both | Get current user profile |
| PUT | `/api/user/profile` | Both | Update profile + resume upload |

> Full API documentation with request/response examples tested via Postman.

---

## Getting Started

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)
- Cloudinary account
- Git

### Clone the Repository

```bash
git clone https://github.com/codewithabhi2003/JOB-PORTAL.git
cd JOB-PORTAL
```

### Backend Setup

```bash
cd server
npm install
```

Create a `.env` file in `/server`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

```bash
npm run dev
```

### Frontend Setup

```bash
cd client
npm install
```

Create a `.env` file in `/client`:

```env
VITE_API_BASE_URL=http://localhost:5000
```

```bash
npm run dev
```

App runs at `http://localhost:5173`

---

## Environment Variables Reference

| Variable | Location | Description |
|----------|----------|-------------|
| `PORT` | Server | Express server port |
| `MONGO_URI` | Server | MongoDB connection string |
| `JWT_SECRET` | Server | Secret key for JWT signing |
| `CLOUDINARY_CLOUD_NAME` | Server | Cloudinary cloud identifier |
| `CLOUDINARY_API_KEY` | Server | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Server | Cloudinary API secret |
| `VITE_API_BASE_URL` | Client | Backend base URL for Axios |

---

## Key Engineering Decisions

**Why MVC architecture on the backend?**  
Clean separation between routing, business logic, and data layer makes the codebase maintainable as API surface grows. Controllers stay thin, models stay focused.

**Why Cloudinary for resume storage instead of local disk?**  
Local disk storage doesn't work across Render's ephemeral filesystem. Cloudinary gives persistent, CDN-backed storage with Multer middleware for pre-upload validation.

**Why code-splitting on the frontend?**  
React's lazy + Suspense pattern ensures role-specific pages (Recruiter dashboard, Job Seeker dashboard) are not bundled into the initial load — keeping Time to Interactive low for both user types.

**Why JWT in Authorization header instead of cookies?**  
Stateless auth scales horizontally without shared session storage, and decouples the frontend from cookie domain restrictions during development and cross-origin deployment.

---

## Screenshots

> *(Add screenshots here — home page, job listing, recruiter dashboard, job seeker dashboard, application flow)*  
> Tip: Use [licecap](https://www.cockos.com/licecap/) to record a short GIF walkthrough.

---

## Roadmap

- [ ] Real-time application status notifications (Socket.io)
- [ ] Email notifications on application status change (Nodemailer)
- [ ] Admin role for platform-wide moderation
- [ ] Search with full-text indexing (MongoDB Atlas Search)
- [ ] TypeScript migration for backend services

---

## Author

**Abhishek Vishwakarma**  
Full Stack Developer — Mumbai, India  
[GitHub](https://github.com/codewithabhi2003) · [LinkedIn](https://www.linkedin.com/in/abhishek-vishwakarma-47a43828b) · [Portfolio](https://portfolio-tau-lilac-98.vercel.app)
