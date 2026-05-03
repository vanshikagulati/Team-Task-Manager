# 🚀 Team Task Manager (Full-Stack MERN App)

A **production-ready project management web application** built using the MERN stack (MongoDB, Express, React, Node.js) with a modern UI powered by Tailwind CSS.

This application allows teams to **create projects, assign tasks, track progress, and collaborate efficiently** with role-based access control.

---

# ✨ Key Features

## 🔐 Authentication & Security

* JWT-based authentication (Login / Signup)
* Secure password hashing using bcrypt
* Protected routes with middleware

---

## 👥 Role-Based Access Control (RBAC)

### Admin

* Create & manage projects
* Assign tasks to team members
* Update & delete tasks
* View all project analytics

### Member

* View assigned projects
* Update task status
* Track personal progress

---

## 📊 Dashboard (Real-Time Insights)

* Total tasks overview
* Completed / Pending / In Progress
* Overdue task tracking
* Recent activity feed

---

## 📁 Project Management

* Create, update, delete projects
* Add/remove team members
* View project-wise task distribution

---

## ✅ Task Management

* Create tasks within projects
* Assign tasks to users
* Set due dates
* Update task status:

  * Pending
  * In Progress
  * Completed
* Overdue detection system

---

## 🎯 Advanced Features

* Task status tracking system
* Overdue task highlighting
* Clean REST API structure
* Responsive modern UI
* Modular backend architecture (MVC)

---

# 🛠 Tech Stack

## Frontend

* React (Vite)
* Tailwind CSS v3
* React Router DOM
* Axios
* React Hot Toast
* Lucide Icons

## Backend

* Node.js
* Express.js
* MongoDB + Mongoose
* JWT Authentication
* bcryptjs

---

# 📂 Project Structure

```
root/
 ├── backend/
 │   ├── controllers/
 │   ├── models/
 │   ├── routes/
 │   ├── middleware/
 │   └── server.js
 │
 ├── frontend/
 │   ├── src/
 │   ├── components/
 │   ├── pages/
 │   └── App.jsx
```

---

# ⚙️ Local Development Setup

## 🔧 Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/team_task_manager
JWT_SECRET=your_secret_key
FRONTEND_URL=http://localhost:5173
```

Run backend:

```bash
npm run dev
```

---

## 🎨 Frontend Setup

```bash
cd frontend
npm install
```

Create `.env` file:

```
VITE_API_URL=http://localhost:5000/api
```

Run frontend:

```bash
npm run dev
```

---

# 🌐 Deployment (Railway)

## 1️⃣ MongoDB

* Create MongoDB service in Railway
* Copy connection string

---

## 2️⃣ Backend Deployment

* Set root directory: `/backend`
* Add environment variables:

  * `MONGO_URI`
  * `JWT_SECRET`
  * `FRONTEND_URL`
  * `PORT`

---

## 3️⃣ Frontend Deployment

* Set root directory: `/frontend`
* Add:

  * `VITE_API_URL=https://your-backend-url/api`

---

## ⚠️ Important

Update backend `FRONTEND_URL` after frontend deployment to fix CORS.

---

# 🎥 Demo Flow (For Evaluation)

1. User Login / Signup
2. Admin creates project
3. Assigns tasks to members
4. Members update task status
5. Dashboard reflects real-time progress

---

# 🧠 Learning Outcomes

* Full-stack MERN architecture
* REST API design
* Role-based authentication
* State management in React
* Real-world project workflow implementation

---

# 🚀 Future Enhancements

* Task priority system (High/Medium/Low)
* Comments & collaboration
* File uploads
* Notifications system
* Charts & analytics dashboard
* Calendar view

---

# 👩‍💻 Author

**Vanshika Gulati**
Full-Stack Developer (MERN)

---

# ⭐ Conclusion

This project simulates a **real-world team collaboration system**, similar to tools like Trello, Jira, or Asana, showcasing full-stack development, backend logic, and UI design skills.

---
