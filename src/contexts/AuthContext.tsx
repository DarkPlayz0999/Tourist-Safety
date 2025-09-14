import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

import { ROLES } from '../routes/constants';

interface User {
  id: string;
  username: string;
  email: string;
  role: typeof ROLES.ADMIN | typeof ROLES.OPERATOR | typeof ROLES.SUPERVISOR;
  permissions: string[];
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  hasPermission: (permission: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing session on app load
    const token = localStorage.getItem('adminToken');
    const userData = localStorage.getItem('adminUser');
    
    if (token && userData) {
      try {
        const parsedUser = JSON.parse(userData);
        // In production, verify token with backend
        setUser(parsedUser);
      } catch (error) {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminUser');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (username: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    
    try {
      // Demo credentials - Replace with actual API call
      const demoCredentials = [
        {
          username: 'admin',
          password: 'admin123',
          user: {
            id: '1',
            username: 'admin',
            email: 'admin@touristsafety.com',
            role: ROLES.ADMIN,
            permissions: ['view_tourists', 'manage_tourists', 'view_analytics', 'manage_system', 'emergency_response']
          }
        },
        {
          username: 'operator',
          password: 'operator123',
          user: {
            id: '2',
            username: 'operator',
            email: 'operator@touristsafety.com',
            role: ROLES.OPERATOR,
            permissions: ['view_tourists', 'emergency_response']
          }
        }
      ];

      const credential = demoCredentials.find(
        cred => cred.username === username && cred.password === password
      );

      if (credential) {
        // Simulate API response
        const token = `demo-jwt-token-${Date.now()}`;
        
        localStorage.setItem('adminToken', token);
        localStorage.setItem('adminUser', JSON.stringify(credential.user));
        setUser(credential.user);
        setIsLoading(false);
        return true;
      }
      
      setIsLoading(false);
      return false;
    } catch (error) {
      console.error('Login error:', error);
      setIsLoading(false);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    setUser(null);
  };

  const hasPermission = (permission: string): boolean => {
    return user?.permissions.includes(permission) || false;
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    logout,
    hasPermission
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
