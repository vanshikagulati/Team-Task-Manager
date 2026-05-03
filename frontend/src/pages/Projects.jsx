import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { Plus, Users, FolderKanban } from 'lucide-react';
import { toast } from 'react-hot-toast';

const Projects = () => {
  const { user } = useAuth();

  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedMembers, setSelectedMembers] = useState([]);

  // ================= FETCH PROJECTS =================
  const fetchProjects = async () => {
    try {
      const res = await api.get('/projects');
      setProjects(res.data);
    } catch {
      toast.error('Failed to load projects');
    } finally {
      setLoading(false);
    }
  };

  // ================= FETCH USERS =================
  const fetchUsers = async () => {
    if (!user || user.role !== 'Admin') return;

    try {
      const res = await api.get('/users');
      setUsers(res.data);
    } catch {
      toast.error('Failed to load users');
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [user]);

  // ================= CREATE PROJECT =================
  const handleCreateProject = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      return toast.error('Project name is required');
    }

    try {
      await api.post('/projects', {
        name,
        description,
        members: selectedMembers,
      });

      toast.success('Project created 🎉');

      setIsModalOpen(false);
      setName('');
      setDescription('');
      setSelectedMembers([]);

      fetchProjects();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create project');
    }
  };

  // ================= TOGGLE MEMBERS =================
  const toggleMember = (userId) => {
    setSelectedMembers((prev) =>
      prev.includes(userId)
        ? prev.filter((id) => id !== userId)
        : [...prev, userId]
    );
  };

  // ================= LOADING =================
  if (loading) {
    return (
      <div className="text-center py-20 text-gray-500">
        Loading projects...
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Projects</h1>
          <p className="text-sm text-gray-500">
            Manage your team projects
          </p>
        </div>

        {user?.role === 'Admin' && (
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
          >
            <Plus size={18} />
            New Project
          </button>
        )}
      </div>

      {/* EMPTY STATE */}
      {projects.length === 0 && (
        <div className="text-center py-20 text-gray-500">
          No projects yet 🚀
        </div>
      )}

      {/* PROJECT GRID */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <Link
            key={project._id}
            to={`/projects/${project._id}`}
            className="p-6 bg-white rounded-xl shadow hover:shadow-md border hover:border-indigo-100 transition"
          >
            <div className="flex justify-between">
              <FolderKanban className="text-indigo-600" />
            </div>

            <h3 className="mt-4 text-lg font-semibold text-gray-900">
              {project.name}
            </h3>

            <p className="text-sm text-gray-500 mt-2 line-clamp-2">
              {project.description}
            </p>

            <div className="mt-6 flex justify-between text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <Users size={16} />
                {project.members?.length || 0}
              </span>

              <span className="text-indigo-600 font-medium">
                Open →
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* ================= MODAL ================= */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

          <div className="bg-white rounded-lg p-6 w-full max-w-md">

            <h2 className="text-lg font-semibold mb-4">
              Create Project
            </h2>

            <form onSubmit={handleCreateProject} className="space-y-4">

              <input
                type="text"
                placeholder="Project name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border px-3 py-2 rounded"
              />

              <textarea
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full border px-3 py-2 rounded"
              />

              {user?.role === 'Admin' && (
                <div>
                  <p className="text-sm font-medium mb-2">Members</p>

                  <div className="max-h-40 overflow-y-auto border p-2 rounded space-y-2">
                    {users.map((u) => (
                      <label key={u._id} className="flex gap-2">
                        <input
                          type="checkbox"
                          checked={selectedMembers.includes(u._id)}
                          onChange={() => toggleMember(u._id)}
                        />
                        {u.name}
                      </label>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border rounded"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 text-white rounded"
                >
                  Create
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;