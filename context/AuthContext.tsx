import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';

type User = {
  name: string;
  email: string;
  password: string;
};

type AuthContextType = {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const data = await AsyncStorage.getItem('loggedInUser');
    if (data) setUser(JSON.parse(data));
  };

  const signup = async (name: string, email: string, password: string) => {
    const existing = await AsyncStorage.getItem('users');
    const users: User[] = existing ? JSON.parse(existing) : [];
    const exists = users.find(u => u.email === email);
    if (exists) return false;
    const newUser = { name, email, password };
    users.push(newUser);
    await AsyncStorage.setItem('users', JSON.stringify(users));
    await AsyncStorage.setItem('loggedInUser', JSON.stringify(newUser));
    setUser(newUser);
    return true;
  };

  const login = async (email: string, password: string) => {
    const existing = await AsyncStorage.getItem('users');
    const users: User[] = existing ? JSON.parse(existing) : [];
    const found = users.find(u => u.email === email && u.password === password);
    if (!found) return false;
    await AsyncStorage.setItem('loggedInUser', JSON.stringify(found));
    setUser(found);
    return true;
  };

  const logout = async () => {
    await AsyncStorage.removeItem('loggedInUser');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};