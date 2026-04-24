# 🏫 College Staff Community Portal

A full-stack MERN (MongoDB, Express, React, Node.js) web application for college staff to connect, share announcements, and collaborate.

---

## 📁 Project Structure

```
staff-portal/
├── backend/          ← Node + Express + MongoDB
│   ├── models/       ← User.js, Post.js
│   ├── routes/       ← auth.js, posts.js, profile.js
│   ├── middleware/   ← auth.js (JWT check)
│   ├── uploads/      ← uploaded images (auto-created)
│   ├── server.js
│   ├── .env
│   └── package.json
│
└── frontend/         ← React + Bootstrap
    ├── src/
    │   ├── context/  ← AuthContext.js
    │   ├── components/ ← Navbar.js, PostCard.js
    │   ├── pages/    ← Login, Register, Feed, Profile, Staff
    │   ├── api.js    ← Axios instance
    │   └── App.js
    └── package.json
```

---

## ⚙️ Setup Instructions

### Step 1 — Install MongoDB
Make sure MongoDB is installed and running locally on port 27017.

### Step 2 — Setup Backend
```bash
cd backend
npm install
# Create uploads folder
mkdir uploads
npm run dev
```
Backend runs at: http://localhost:5000

### Step 3 — Setup Frontend
```bash
cd frontend
npm create vite@latest -- --template
npm run dev
```
Frontend runs at: http://localhost:5173

---

## 🔑 Features

| Feature | Description |
|---|---|
| Register / Login | JWT-based authentication with bcrypt password hashing |
| News Feed | Create, view, delete posts with image upload |
| Like & Comment | Like posts and add comments in real-time |
| Department Filter | Filter posts by department |
| Staff Directory | View all staff with search and department filter |
| Profile Page | View and edit your own profile |
| Role System | HOD vs Staff roles with badge display |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, Bootstrap 5, React Router |
| Backend | Node.js, Express.js |
| Database | MongoDB with Mongoose ODM |
| Auth | JWT (JSON Web Tokens) + bcryptjs |
| File Upload | Multer |
| HTTP Client | Axios |

---

## 📡 API Endpoints

### Auth
- `POST /api/auth/register` — Register new staff
- `POST /api/auth/login` — Login and get token

### Posts
- `GET /api/posts` — Get all posts (supports ?department=CSE)
- `POST /api/posts` — Create a post (with optional image)
- `DELETE /api/posts/:id` — Delete own post
- `PUT /api/posts/like/:id` — Like / Unlike a post
- `POST /api/posts/comment/:id` — Add comment to post

### Profile
- `GET /api/profile/me` — Get own profile
- `GET /api/profile/all` — Get all staff list
- `PUT /api/profile/update` — Update bio, designation, department

---
