import { createContext, useContext, useEffect, useState } from 'react';
import { adminAPI } from '../services/api';

export const AdminAuthContext = createContext();

export const AdminAuthProvider = ({ children }) => {
  const [adminInfo, setAdminInfo] = useState(() => {
    const stored = localStorage.getItem('adminInfo');
    return stored ? JSON.parse(stored) : null;
  });

  useEffect(() => {
    if (adminInfo?.token) {
      localStorage.setItem('adminInfo', JSON.stringify(adminInfo));
    } else {
      localStorage.removeItem('adminInfo');
    }
  }, [adminInfo]);

  const login = async (username, password) => {
    const { data } = await adminAPI.login({ username, password });
    setAdminInfo(data);
    return data;
  };

  const logout = () => {
    setAdminInfo(null);
  };

  const updatePassword = async (currentPassword, newPassword) => {
    const { data } = await adminAPI.updatePassword({ currentPassword, newPassword });
    return data;
  };

  return (
    <AdminAuthContext.Provider value={{ adminInfo, login, logout, updatePassword }}>
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => {
  const context = useContext(AdminAuthContext);
  if (!context) throw new Error('useAdminAuth must be used within AdminAuthProvider');
  return context;
};
