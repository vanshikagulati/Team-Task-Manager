const express = require('express');
const router = express.Router();

const {
  getProjects,
  getProject,
  createProject,
  updateProject,
  deleteProject,
} = require('../controllers/projectController');

const { protect, admin } = require('../middleware/authMiddleware');

// ===================================================
// 📌 PROJECT ROUTES
// ===================================================

// GET all projects + CREATE project
// /api/projects
router
  .route('/')
  .get(protect, getProjects)
  .post(protect, admin, createProject);

// GET single + UPDATE + DELETE
// /api/projects/:id
router
  .route('/:id')
  .get(protect, getProject)
  .put(protect, admin, updateProject)
  .delete(protect, admin, deleteProject);


// ===================================================
// 📌 NESTED TASK ROUTES (VERY IMPORTANT)
// ===================================================

const taskRoutes = require('./taskRoutes');

// Enables:
// /api/projects/:projectId/tasks
router.use('/:projectId/tasks', taskRoutes);


module.exports = router;