const express = require('express');
const router = express.Router({ mergeParams: true });

const {
  getTasks,
  createTask,
} = require('../controllers/taskController');

const { protect, admin } = require('../middleware/authMiddleware');


// ===================================================
// 📌 PROJECT TASK ROUTES
// ===================================================
// Mounted at: /api/projects/:projectId/tasks

router
  .route('/')
  .get(protect, getTasks)        // Get all tasks for a project
  .post(protect, admin, createTask); // Create task (Admin only)


module.exports = router;