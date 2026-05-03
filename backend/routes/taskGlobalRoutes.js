const express = require('express');
const router = express.Router();

const {
  getAllTasks,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');

const { protect, admin } = require('../middleware/authMiddleware');


// ===================================================
// 📊 DASHBOARD - GET ALL TASKS
// ===================================================
// GET /api/tasks
router.get('/', protect, getAllTasks);


// ===================================================
// ✏️ UPDATE TASK (Status / Edit)
// ===================================================
// PUT /api/tasks/:id
router.put('/:id', protect, updateTask);


// ===================================================
// 🗑 DELETE TASK (Admin only)
// ===================================================
// DELETE /api/tasks/:id
router.delete('/:id', protect, admin, deleteTask);


module.exports = router;