import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  middleName: string;
  username: string;
  phoneNumber: string;
  role: 'admin' | 'user';
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (userData: SignupData) => Promise<boolean>;
  logout: () => void;
  resetPassword: (email: string) => Promise<boolean>;
}

interface SignupData {
  firstName: string;
  lastName: string;
  middleName: string;
  email: string;
  phoneNumber: string;
  username: string;
  password: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initialize default admin user if none exists
    const mockUsers = JSON.parse(localStorage.getItem('riofish_users') || '[]');
    if (mockUsers.length === 0) {
      const defaultAdmin = {
        id: 'admin-001',
        email: 'admin@riofish.com',
        password: 'admin123',
        firstName: 'Admin',
        lastName: 'User',
        middleName: '',
        username: 'admin',
        phoneNumber: '+254700000000',
        role: 'admin'
      };
      mockUsers.push(defaultAdmin);
      localStorage.setItem('riofish_users', JSON.stringify(mockUsers));
    }

    // Check for existing session on load
    const savedUser = localStorage.getItem('riofish_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    
    // Simulate API call - replace with Firebase auth
    try {
      // Mock validation - replace with real Firebase authentication
      const mockUsers = JSON.parse(localStorage.getItem('riofish_users') || '[]');
      const foundUser = mockUsers.find((u: any) => u.email === email && u.password === password);
      
      if (foundUser) {
        const { password: _, ...userWithoutPassword } = foundUser;
        setUser(userWithoutPassword);
        localStorage.setItem('riofish_user', JSON.stringify(userWithoutPassword));
        setIsLoading(false);
        return true;
      }
      
      setIsLoading(false);
      return false;
    } catch (error) {
      setIsLoading(false);
      return false;
    }
  };

  const signup = async (userData: SignupData): Promise<boolean> => {
    setIsLoading(true);
    
    try {
      // Mock user creation - replace with Firebase auth
      const mockUsers = JSON.parse(localStorage.getItem('riofish_users') || '[]');
      
      // Check if email or username already exists
      const existingUser = mockUsers.find((u: any) => 
        u.email === userData.email || u.username === userData.username
      );
      
      if (existingUser) {
        setIsLoading(false);
        return false;
      }
      
      const newUser = {
        id: Date.now().toString(),
        ...userData,
        role: 'user' as const
      };
      
      mockUsers.push(newUser);
      localStorage.setItem('riofish_users', JSON.stringify(mockUsers));
      
      setIsLoading(false);
      return true;
    } catch (error) {
      setIsLoading(false);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('riofish_user');
  };

  const resetPassword = async (email: string): Promise<boolean> => {
    // Mock password reset - replace with Firebase auth
    try {
      const mockUsers = JSON.parse(localStorage.getItem('riofish_users') || '[]');
      const userExists = mockUsers.find((u: any) => u.email === email);
      
      if (userExists) {
        // In real implementation, this would send email via Firebase
        console.log(`Password reset email sent to ${email}`);
        return true;
      }
      
      return false;
    } catch (error) {
      return false;
    }
  };

  const value = {
    user,
    isLoading,
    login,
    signup,
    logout,
    resetPassword
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};