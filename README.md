# 🚀 Team Task Manager (Full-Stack MERN App)

A **production-ready project management web application** built using the MERN stack (**MongoDB, Express.js, React.js, Node.js**) with a modern and responsive UI powered by **Tailwind CSS**.

This application enables teams to **create projects, assign tasks, track progress, and collaborate efficiently** through role-based access control and real-time task management.

---

# 🌐 Live Demo

### 🔗 Live Application

https://team-task-manager-frontend-72wz.onrender.com

### ⚙️ Backend API

https://team-task-manager-1-m8gz.onrender.com

### 📂 GitHub Repository

https://github.com/vanshikagulati/Team-Task-Manager

---

# ✨ Key Features

## 🔐 Authentication & Security

* JWT-based Authentication (Login / Signup)
* Secure Password Hashing using bcryptjs
* Protected Routes with Middleware
* Token-Based Authorization

---

## 👥 Role-Based Access Control (RBAC)

### Admin

* Create & Manage Projects
* Assign Tasks to Team Members
* Update & Delete Tasks
* View Project Analytics
* Monitor Team Progress

### Member

* View Assigned Projects
* Update Task Status
* Track Personal Progress
* Manage Assigned Work

---

## 📊 Dashboard & Analytics

* Total Tasks Overview
* Completed Tasks Tracking
* Pending Tasks Monitoring
* In Progress Task Statistics
* Overdue Task Detection
* Recent Activity Feed

---

## 📁 Project Management

* Create Projects
* Update Project Details
* Delete Projects
* Add Team Members
* Remove Team Members
* Project-wise Task Organization

---

## ✅ Task Management

* Create Tasks Within Projects
* Assign Tasks to Users
* Set Due Dates
* Update Task Status
* Delete Tasks
* Track Task Progress

### Supported Statuses

* Pending
* In Progress
* Completed

---

## 🎯 Advanced Features

* Role-Based Access Control
* Task Status Tracking
* Overdue Task Highlighting
* RESTful API Architecture
* Responsive UI Design
* Modular MVC Backend Structure
* Cloud Deployment Support

---

# 🛠 Tech Stack

## Frontend

* React.js (Vite)
* Tailwind CSS
* React Router DOM
* Axios
* React Hot Toast
* Lucide React Icons

## Backend

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* JWT Authentication
* bcryptjs
* CORS
* Morgan

## Deployment

* Render (Frontend)
* Render (Backend)
* MongoDB Atlas (Database)

---

# 📂 Project Structure

```bash
root/
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── components/
│   ├── pages/
│   ├── App.jsx
│   └── package.json
│
└── README.md
```

---

# ⚙️ Local Development Setup

## 🔧 Backend Setup

Install dependencies:

```bash
cd backend
npm install
```

Create a `.env` file:

```env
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

Install dependencies:

```bash
cd frontend
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

Run frontend:

```bash
npm run dev
```

---

# 🌐 Deployment (Render)

## Backend Deployment

### Root Directory

```bash
backend
```

### Build Command

```bash
npm install
```

### Start Command

```bash
npm start
```

### Environment Variables

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
FRONTEND_URL=https://team-task-manager-frontend-72wz.onrender.com
```

---

## Frontend Deployment

### Root Directory

```bash
frontend
```

### Build Command

```bash
npm install && npm run build
```

### Publish Directory

```bash
dist
```

### Environment Variables

```env
VITE_API_URL=https://team-task-manager-1-m8gz.onrender.com/api
```

---

# 🎥 Application Workflow

1. User Registers / Logs In
2. Admin Creates a Project
3. Admin Adds Team Members
4. Admin Creates Tasks
5. Tasks Are Assigned to Members
6. Members Update Task Status
7. Dashboard Updates Progress Statistics
8. Overdue Tasks Are Highlighted

---

# 🧠 Learning Outcomes

This project demonstrates:

* Full-Stack MERN Development
* REST API Design
* JWT Authentication
* Role-Based Authorization
* MongoDB Database Design
* React Component Architecture
* State Management
* Cloud Deployment
* Real-World Project Workflow

---

# 🚀 Future Enhancements

* Task Priority Levels (High / Medium / Low)
* Team Comments & Discussions
* File Uploads & Attachments
* Email Notifications
* Real-Time Updates with Socket.io
* Analytics Dashboard & Charts
* Calendar View
* Activity Logs
* Team Performance Metrics

---

# 👩‍💻 Author

### Vanshika Gulati

Full-Stack MERN Developer

* GitHub: https://github.com/vanshikagulati
* Project Repository: https://github.com/vanshikagulati/Team-Task-Manager

---

# ⭐ Conclusion

**Team Task Manager** simulates a real-world project collaboration platform similar to **Trello, Jira, and Asana**. It showcases full-stack MERN development, authentication, authorization, project management workflows, database integration, and modern UI/UX design while providing practical experience in building scalable web applications.
