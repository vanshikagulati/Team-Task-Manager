import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { Plus, Trash2, Calendar, User, Clock, ArrowLeft } from 'lucide-react';
import { toast } from 'react-hot-toast';

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [assignedTo, setAssignedTo] = useState('');
  const [dueDate, setDueDate] = useState('');

  // ================= FETCH =================
  const fetchProjectData = async () => {
    try {
      const [projectRes, tasksRes] = await Promise.all([
        api.get(`/projects/${id}`),
        api.get(`/projects/${id}/tasks`)
      ]);

      setProject(projectRes.data);
      setTasks(tasksRes.data);
    } catch {
      toast.error('Failed to load project');
      navigate('/projects');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjectData();
  }, [id]);

  // ================= CREATE TASK =================
  const handleCreateTask = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      return toast.error('Task title is required');
    }

    try {
      await api.post(`/projects/${id}/tasks`, {
        title,
        description,
        assignedTo: assignedTo || null,
        dueDate: dueDate || null
      });

      toast.success('Task created 🎉');

      setIsModalOpen(false);
      setTitle('');
      setDescription('');
      setAssignedTo('');
      setDueDate('');

      fetchProjectData();
    } catch {
      toast.error('Failed to create task');
    }
  };

  // ================= UPDATE STATUS =================
  const handleUpdateTaskStatus = async (taskId, status) => {
    try {
      await api.put(`/tasks/${taskId}`, { status });
      fetchProjectData();
    } catch {
      toast.error('Failed to update status');
    }
  };

  // ================= DELETE =================
  const handleDeleteTask = async (taskId) => {
    if (!window.confirm('Delete this task?')) return;

    try {
      await api.delete(`/tasks/${taskId}`);
      toast.success('Task deleted');
      fetchProjectData();
    } catch {
      toast.error('Delete failed');
    }
  };

  // ================= LOADING =================
  if (loading) {
    return <div className="text-center py-20 text-gray-500">Loading...</div>;
  }

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/projects')}
          className="p-2 bg-white rounded border hover:bg-gray-50"
        >
          <ArrowLeft />
        </button>

        <div>
          <h1 className="text-2xl font-bold">{project?.name}</h1>
          <p className="text-gray-500">{project?.description}</p>
        </div>
      </div>

      {/* ADD TASK */}
      {user?.role === 'Admin' && (
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded"
        >
          <Plus size={18} />
          Add Task
        </button>
      )}

      {/* EMPTY STATE */}
      {tasks.length === 0 && (
        <div className="text-center py-20 text-gray-500">
          No tasks yet
        </div>
      )}

      {/* TASK LIST */}
      <div className="space-y-4">
        {tasks.map((task) => {
          const isAssignedToMe =
            task.assignedTo &&
            task.assignedTo._id.toString() === user._id.toString();

          const canEdit =
            user.role === 'Admin' || isAssignedToMe;

          return (
            <div key={task._id} className="p-4 bg-white rounded shadow">

              <h3 className="font-semibold">{task.title}</h3>
              <p className="text-sm text-gray-500">{task.description}</p>

              <div className="flex gap-4 mt-2 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <User size={14} />
                  {task.assignedTo?.name || 'Unassigned'}
                </span>

                {task.dueDate && (
                  <span className="flex items-center gap-1">
                    <Calendar size={14} />
                    {new Date(task.dueDate).toLocaleDateString()}
                  </span>
                )}

                <span className="flex items-center gap-1">
                  <Clock size={14} />
                  {task.status}
                </span>
              </div>

              <div className="flex justify-between mt-4">

                {canEdit ? (
                  <select
                    value={task.status}
                    onChange={(e) =>
                      handleUpdateTaskStatus(task._id, e.target.value)
                    }
                    className="border px-2 py-1 rounded"
                  >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                  </select>
                ) : (
                  <span className="text-sm">{task.status}</span>
                )}

                {user.role === 'Admin' && (
                  <button onClick={() => handleDeleteTask(task._id)}>
                    <Trash2 size={18} />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* ================= MODAL ================= */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">

          <form
            onSubmit={handleCreateTask}
            className="bg-white p-6 rounded w-96 space-y-4"
          >
            <h2 className="font-semibold text-lg">New Task</h2>

            <input
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border p-2 rounded"
            />

            <textarea
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border p-2 rounded"
            />

            <select
              value={assignedTo}
              onChange={(e) => setAssignedTo(e.target.value)}
              className="w-full border p-2 rounded"
            >
              <option value="">Unassigned</option>
              {project.members.map((m) => (
                <option key={m._id} value={m._id}>
                  {m.name}
                </option>
              ))}
            </select>

            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full border p-2 rounded"
            />

            <div className="flex justify-end gap-2">
              <button onClick={() => setIsModalOpen(false)}>
                Cancel
              </button>
              <button className="bg-indigo-600 text-white px-4 py-2 rounded">
                Create
              </button>
            </div>
          </form>

        </div>
      )}
    </div>
  );
};

export default ProjectDetail;