import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Loader2 } from 'lucide-react';

const Signup = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'Member',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // ✅ safer change handler
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const success = await register(
        formData.name,
        formData.email,
        formData.password,
        formData.role
      );

      if (success) {
        navigate('/dashboard');
      } else {
        setError('Signup failed. Try again.');
      }
    } catch (err) {
      setError(err.message || 'Something went wrong');
    }

    setLoading(false);
  };

  return (
    <div className="flex min-h-screen flex-col justify-center bg-gray-50 py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-bold text-gray-900">
          Create a new account
        </h2>

        <p className="mt-2 text-center text-sm text-gray-600">
          Or{' '}
          <Link
            to="/login"
            className="text-indigo-600 hover:text-indigo-500 font-medium"
          >
            sign in to your account
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">

          {/* ERROR */}
          {error && (
            <div className="mb-4 text-red-500 text-sm text-center">
              {error}
            </div>
          )}

          <form
            className="space-y-6"
            onSubmit={handleSubmit}
            autoComplete="off" // ✅ disables weird autofill
          >
            
            {/* NAME */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Full Name
              </label>
              <input
                name="name"
                type="text"
                autoComplete="off"
                required
                value={formData.name || ''}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border px-3 py-2"
              />
            </div>

            {/* EMAIL */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                name="email"
                type="email"
                autoComplete="off"
                required
                value={formData.email || ''}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border px-3 py-2"
              />
            </div>

            {/* PASSWORD (FIXED) */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                key="password-field" // ✅ prevents weird reuse bug
                name="password"
                type="password"
                autoComplete="new-password" // ✅ important fix
                required
                value={formData.password || ''}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    password: e.target.value,
                  }))
                }
                className="mt-1 block w-full rounded-md border px-3 py-2"
              />
            </div>

            {/* ROLE */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Role
              </label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border px-3 py-2 bg-white"
              >
                <option value="Member">Member</option>
                <option value="Admin">Admin</option>
              </select>
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700"
            >
              {loading ? (
                <Loader2 className="animate-spin mx-auto" />
              ) : (
                'Sign up'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;