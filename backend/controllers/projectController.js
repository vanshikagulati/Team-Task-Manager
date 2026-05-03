const Project = require('../models/Project');

// @desc    Get all projects
// @route   GET /api/projects
// @access  Private
const getProjects = async (req, res) => {
  try {
    let projects;

    if (req.user.role === 'Admin') {
      // ✅ Only projects created by this admin
      projects = await Project.find({ owner: req.user._id })
        .populate('members', 'name email')
        .populate('owner', 'name email');
    } else {
      // ✅ Only projects where user is member
      projects = await Project.find({ members: req.user._id })
        .populate('members', 'name email')
        .populate('owner', 'name email');
    }

    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single project
// @route   GET /api/projects/:id
// @access  Private
const getProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate('members', 'name email')
      .populate('owner', 'name email');

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    // ✅ Access check
    const isMember = project.members.some(
      (m) => m._id.toString() === req.user._id.toString()
    );

    if (req.user.role !== 'Admin' && !isMember) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a project
// @route   POST /api/projects
// @access  Private/Admin
const createProject = async (req, res) => {
  try {
    const { name, description, members = [] } = req.body;

    // ✅ Always include creator in members
    const allMembers = [...new Set([req.user._id.toString(), ...members])];

    const project = await Project.create({
      name,
      description,
      members: allMembers,
      owner: req.user._id, // ✅ FIXED
    });

    const populatedProject = await Project.findById(project._id)
      .populate('members', 'name email')
      .populate('owner', 'name email');

    res.status(201).json(populatedProject);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update project
// @route   PUT /api/projects/:id
// @access  Private/Admin
const updateProject = async (req, res) => {
  try {
    const { name, description, members } = req.body;

    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    // ✅ Only owner can update
    if (project.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    project.name = name || project.name;
    project.description = description || project.description;
    project.members = members || project.members;

    const updated = await project.save();

    const populated = await Project.findById(updated._id)
      .populate('members', 'name email')
      .populate('owner', 'name email');

    res.json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete project
// @route   DELETE /api/projects/:id
// @access  Private/Admin
const deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    // ✅ Only owner can delete
    if (project.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await project.deleteOne();

    res.json({ message: 'Project deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getProjects,
  getProject,
  createProject,
  updateProject,
  deleteProject,
};