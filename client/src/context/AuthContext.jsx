import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('potentia_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(() => localStorage.getItem('potentia_token') || '');
  const [role, setRole] = useState(() => localStorage.getItem('potentia_role') || 'student');

  useEffect(() => {
    if (user) {
      localStorage.setItem('potentia_user', JSON.stringify(user));
      if (user.role) {
        localStorage.setItem('potentia_role', user.role.toLowerCase());
      }
    } else {
      localStorage.removeItem('potentia_user');
    }
  }, [user]);

  useEffect(() => {
    if (token) {
      localStorage.setItem('potentia_token', token);
    } else {
      localStorage.removeItem('potentia_token');
    }
  }, [token]);

  const loginUser = (authData) => {
    setUser(authData.user);
    setToken(authData.token);
    const userRole = (authData.user && authData.user.role) ? authData.user.role.toLowerCase() : role;
    setRole(userRole);
  };

  const logoutUser = () => {
    setUser(null);
    setToken('');
    localStorage.removeItem('potentia_user');
    localStorage.removeItem('potentia_token');
  };

  const selectRole = (newRole) => {
    setRole(newRole);
    localStorage.setItem('potentia_role', newRole);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        role,
        isLoggedIn: !!token,
        isStudent: role === 'student',
        isFaculty: role === 'faculty',
        loginUser,
        logoutUser,
        selectRole
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
