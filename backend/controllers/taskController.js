const Task = require('../models/Task');
const Project = require('../models/Project');

// ================= GET TASKS FOR A PROJECT =================
const getTasks = async (req, res) => {
  try {
    const { projectId } = req.params;

    const project = await Project.findById(projectId);

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    // ✅ check if member
    const isMember = project.members.some(
      (m) => m.toString() === req.user._id.toString()
    );

    if (req.user.role !== 'Admin' && !isMember) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const tasks = await Task.find({ project: projectId })
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'name');

    res.json(tasks);
  } catch (error) {
    console.error("GET TASKS ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

// ================= GET ALL TASKS (DASHBOARD) =================
const getAllTasks = async (req, res) => {
  try {
    let tasks;

    if (req.user.role === 'Admin') {
      const projects = await Project.find({ owner: req.user._id });
      const projectIds = projects.map((p) => p._id);

      tasks = await Task.find({ project: { $in: projectIds } })
        .populate('assignedTo', 'name')
        .populate('project', 'name');
    } else {
      tasks = await Task.find({ assignedTo: req.user._id })
        .populate('assignedTo', 'name')
        .populate('project', 'name');
    }

    res.json(tasks);
  } catch (error) {
    console.error("GET ALL TASKS ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

// ================= CREATE TASK =================
const createTask = async (req, res) => {
  try {
    const { projectId } = req.params;
    const { title, description, assignedTo, dueDate } = req.body;

    const project = await Project.findById(projectId);

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    // ✅ Only owner (admin) can create
    if (project.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const task = await Task.create({
      title,
      description,
      project: projectId,
      assignedTo: assignedTo || null,
      dueDate: dueDate || null,
      createdBy: req.user._id,
    });

    const populatedTask = await Task.findById(task._id)
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'name');

    res.status(201).json(populatedTask);
  } catch (error) {
    console.error("CREATE TASK ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

// ================= UPDATE TASK =================
const updateTask = async (req, res) => {
  try {
    const { title, description, assignedTo, status, dueDate } = req.body;

    const task = await Task.findById(req.params.id).populate('project');

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // 👤 MEMBER: only update status
    if (req.user.role !== 'Admin') {
      if (
        !task.assignedTo ||
        task.assignedTo.toString() !== req.user._id.toString()
      ) {
        return res.status(403).json({ message: 'Not authorized' });
      }

      task.status = status || task.status;
    }

    // 👑 ADMIN: full control
    else {
      if (!task.project.owner) {
        return res.status(400).json({ message: 'Project owner missing' });
      }

      if (task.project.owner.toString() !== req.user._id.toString()) {
        return res.status(403).json({ message: 'Not authorized' });
      }

      task.title = title || task.title;
      task.description =
        description !== undefined ? description : task.description;
      task.assignedTo = assignedTo || task.assignedTo;
      task.status = status || task.status;
      task.dueDate = dueDate || task.dueDate;
    }

    const updatedTask = await task.save();

    const populatedTask = await Task.findById(updatedTask._id)
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'name');

    res.json(populatedTask);
  } catch (error) {
    console.error("UPDATE TASK ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

// ================= DELETE TASK =================
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id).populate('project');

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    if (task.project.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await task.deleteOne();

    res.json({ message: 'Task removed' });
  } catch (error) {
    console.error("DELETE TASK ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getTasks,
  getAllTasks,
  createTask,
  updateTask,
  deleteTask,
};