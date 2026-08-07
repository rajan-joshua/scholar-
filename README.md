# ScholarConnect

AI & ML Powered Smart Scholarship Eligibility and Application Platform (MERN Stack).

This is the **project skeleton** with the initial database connectivity wired up end-to-end:

```
Frontend (React/Vite) ──▶ Backend (Express) ──▶ MongoDB Atlas
                                   ▲
                                   │
                        ML Service (FastAPI) ──▶ MongoDB Atlas
```

## Folder Structure

```
scholarconnect/
├── backend/                 # Node.js + Express API
│   ├── config/db.js         # MongoDB connection (Mongoose)
│   ├── controllers/         # Route handler logic
│   ├── middleware/          # Auth + error handling
│   ├── models/              # Mongoose schemas (User, Scholarship, Application, Document, Notification)
│   ├── routes/               # Express routers
│   ├── utils/                # Helpers (JWT, etc.)
│   ├── uploads/               # Local upload staging (before Cloudinary)
│   ├── server.js              # App entry point
│   ├── package.json
│   └── .env.example
│
├── frontend/                 # React (Vite) + Tailwind CSS
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   ├── pages/              # Route-level pages
│   │   ├── context/            # AuthContext, ThemeContext
│   │   ├── hooks/               # Custom hooks (e.g. useHealthCheck)
│   │   ├── services/            # api.js (Axios instance)
│   │   ├── styles/               # Tailwind entry CSS
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── .env.example
│
└── ml-service/                # Python FastAPI microservice for ML models
    ├── app/
    │   ├── main.py             # FastAPI entry point
    │   └── db.py                # PyMongo connection
    ├── models/                   # Trained model artifacts go here
    ├── utils/
    ├── requirements.txt
    └── .env.example
```

## 1. Set up MongoDB Atlas

1. Create a free cluster at https://www.mongodb.com/cloud/atlas
2. Create a database user and allow your IP (or `0.0.0.0/0` for dev)
3. Copy your connection string — it looks like:
   `mongodb+srv://<username>:<password>@<cluster-url>/scholarconnect?retryWrites=true&w=majority`

## 2. Backend setup

```bash
cd backend
cp .env.example .env
# paste your MONGO_URI and a JWT_SECRET into .env
npm install
npm run dev
```

Visit `http://localhost:5000/api/health` — you should see `{"status":"ok", ...}` and the terminal
should print `✅ MongoDB Connected: ...`.

## 3. Frontend setup

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Visit `http://localhost:5173`. The landing page pings `/api/health` and shows the live backend
connection status (checking / connected / error) — this confirms the full
frontend → backend → database chain is working.

## 4. ML service setup (optional at this stage)

```bash
cd ml-service
cp .env.example .env
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Visit `http://localhost:8000/health` to confirm it connects to MongoDB too.

## What's already wired up

- ✅ Mongoose connection with proper error handling (`backend/config/db.js`)
- ✅ Mongoose models for Users, Scholarships, Applications, Documents, Notifications
- ✅ JWT-based register/login/me auth flow
- ✅ Protected route middleware + admin-only middleware
- ✅ Express routers for all core resources (scholarships, applications, documents, notifications)
- ✅ Socket.IO server set up for real-time notifications (not yet emitting events)
- ✅ React app with routing, Auth context, Theme (light/dark) context, Axios instance with JWT
  interceptor, and a live backend health-check on the landing page
- ✅ FastAPI ML microservice skeleton with a Mongo connection and placeholder
  `/recommend` and `/predict-eligibility` endpoints

## What's next (not built yet — by design, this is just the skeleton)

- Tailwind/Framer Motion/GSAP UI polish, animated components, glassmorphism, etc.
- Cloudinary file upload wiring (multer middleware + controller)
- OCR document reader integration
- Actual trained ML models (recommendation, eligibility, fraud detection, etc.)
- Email verification / Google OAuth / forgot password flows
- Admin dashboard pages
- AI chatbot integration
