import { createContext, useState, useEffect, useContext } from 'react';
import api from '../api/axios';
import { toast } from 'react-hot-toast';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user on refresh
  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('token');

      if (token) {
        try {
          const res = await api.get('/auth/me');
          setUser({ ...res.data, token });
        } catch (error) {
          localStorage.removeItem('token');
        }
      }

      setLoading(false);
    };

    fetchUser();
  }, []);

  // LOGIN
  const login = async (email, password) => {
    try {
      const res = await api.post('/auth/login', { email, password });

      setUser(res.data);
      localStorage.setItem('token', res.data.token);

      toast.success('Logged in successfully');
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
      return false;
    }
  };

  // REGISTER
  const register = async (name, email, password, role) => {
    try {
      const res = await api.post('/auth/register', {
        name,
        email,
        password,
        role,
      });

      setUser(res.data);
      localStorage.setItem('token', res.data.token);

      toast.success('Registered successfully');
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
      return false;
    }
  };

  // LOGOUT
  const logout = () => {
    setUser(null);
    localStorage.removeItem('token');
    toast.success('Logged out successfully');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// ✅ THIS IS THE FIX
export const useAuth = () => {
  return useContext(AuthContext);
};