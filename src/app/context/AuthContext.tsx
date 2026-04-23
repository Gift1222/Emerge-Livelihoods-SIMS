import { createContext, useContext, useState, ReactNode } from 'react';
import type { User, UserRole } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  hasPermission: (allowedRoles: UserRole[]) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const mockUserCredentials = [
  {
    email: 'admin@emergelivelihoods.org',
    password: 'admin123',
    user: {
      userId: '1',
      fullName: 'System Administrator',
      email: 'admin@emergelivelihoods.org',
      role: 'Admin' as UserRole,
      departmentId: 'dept-1',
      department: 'Administration',
      isActive: true,
    },
  },
  {
    email: 'employee@emergelivelihoods.org',
    password: 'employee123',
    user: {
      userId: '2',
      fullName: 'Mary Wanjiru',
      email: 'employee@emergelivelihoods.org',
      role: 'Employee' as UserRole,
      departmentId: 'dept-2',
      department: 'Programs',
      isActive: true,
    },
  },
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('sims_user');
    return stored ? JSON.parse(stored) : null;
  });

  const login = async (email: string, password: string) => {
    const credentials = mockUserCredentials.find(
      (cred) => cred.email === email && cred.password === password
    );

    if (!credentials) {
      throw new Error('Invalid email or password');
    }

    setUser(credentials.user);
    localStorage.setItem('sims_user', JSON.stringify(credentials.user));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('sims_user');
  };

  const hasPermission = (allowedRoles: UserRole[]) => {
    if (!user) return false;
    return allowedRoles.includes(user.role);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, hasPermission }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
