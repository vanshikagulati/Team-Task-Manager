import { useEffect, useState } from 'react';
import api from '../api/axios';
import { toast } from 'react-hot-toast';
import { CheckCircle, Clock, ListTodo, AlertTriangle } from 'lucide-react';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    pending: 0,
    inProgress: 0,
    overdue: 0,
  });

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await api.get('/tasks'); // ✅ FIXED endpoint

      setTasks(res.data);

      calculateStats(res.data);

    } catch (error) {
      toast.error('Failed to load dashboard data');
    }
  };

  const calculateStats = (tasks) => {
    let total = tasks.length;
    let completed = 0;
    let pending = 0;
    let inProgress = 0;
    let overdue = 0;

    const today = new Date();

    tasks.forEach((task) => {
      if (task.status === 'Completed') completed++;
      else if (task.status === 'Pending') pending++;
      else if (task.status === 'In Progress') inProgress++;

      // 🔥 Overdue logic
      if (
        task.dueDate &&
        new Date(task.dueDate) < today &&
        task.status !== 'Completed'
      ) {
        overdue++;
      }
    });

    setStats({ total, completed, pending, inProgress, overdue });
  };

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Dashboard
        </h1>
        <p className="text-gray-500">Track your project progress</p>
      </div>

      {/* 🔥 STATS CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">

        {/* TOTAL */}
        <div className="bg-white p-5 rounded-xl shadow border">
          <div className="flex items-center gap-3">
            <ListTodo className="text-blue-500" />
            <h3 className="text-gray-500">Total</h3>
          </div>
          <p className="text-2xl font-bold mt-2">{stats.total}</p>
        </div>

        {/* COMPLETED */}
        <div className="bg-white p-5 rounded-xl shadow border">
          <div className="flex items-center gap-3">
            <CheckCircle className="text-green-500" />
            <h3 className="text-gray-500">Completed</h3>
          </div>
          <p className="text-2xl font-bold mt-2">{stats.completed}</p>
        </div>

        {/* IN PROGRESS */}
        <div className="bg-white p-5 rounded-xl shadow border">
          <div className="flex items-center gap-3">
            <Clock className="text-yellow-500" />
            <h3 className="text-gray-500">In Progress</h3>
          </div>
          <p className="text-2xl font-bold mt-2">{stats.inProgress}</p>
        </div>

        {/* PENDING */}
        <div className="bg-white p-5 rounded-xl shadow border">
          <div className="flex items-center gap-3">
            <ListTodo className="text-gray-500" />
            <h3 className="text-gray-500">Pending</h3>
          </div>
          <p className="text-2xl font-bold mt-2">{stats.pending}</p>
        </div>

        {/* OVERDUE */}
        <div className="bg-white p-5 rounded-xl shadow border">
          <div className="flex items-center gap-3">
            <AlertTriangle className="text-red-500" />
            <h3 className="text-gray-500">Overdue</h3>
          </div>
          <p className="text-2xl font-bold mt-2">{stats.overdue}</p>
        </div>

      </div>

      {/* 🔥 RECENT TASKS */}
      <div className="bg-white p-5 rounded-xl shadow border">
        <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>

        {tasks.length === 0 ? (
          <p className="text-gray-500">No tasks yet</p>
        ) : (
          <ul className="space-y-3">
            {tasks.slice(0, 5).map((task) => (
              <li
                key={task._id}
                className="flex justify-between border-b pb-2"
              >
                <span>{task.title}</span>
                <span className="text-sm text-gray-500">
                  {task.status}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

    </div>
  );
};

export default Dashboard;