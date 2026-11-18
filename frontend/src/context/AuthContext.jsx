import React, { createContext, useContext, useState, useEffect } from 'react';
import { DEMO_USERS } from '../data/mockData';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('agri_user');
    return saved ? JSON.parse(saved) : DEMO_USERS.farmer; // Default to farmer so user immediately sees rich features
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('agri_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('agri_user');
    }
  }, [user]);

  const login = (email, password, role) => {
    // If demo credentials or any email matches role demo
    const matchedRole = role || 'buyer';
    const demoUser = DEMO_USERS[matchedRole];
    const loggedUser = {
      ...demoUser,
      email: email || demoUser.email
    };
    setUser(loggedUser);
    return { success: true, user: loggedUser };
  };

  const switchRole = (roleKey) => {
    if (DEMO_USERS[roleKey]) {
      setUser(DEMO_USERS[roleKey]);
    }
  };

  const register = (userData) => {
    const newUser = {
      id: Date.now(),
      fullName: userData.fullName,
      email: userData.email,
      role: userData.role,
      phone: userData.phone || '+91 98000 00000',
      city: userData.city || 'Pune',
      state: userData.state || 'Maharashtra',
      avatar: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80`,
      ...(userData.role === 'farmer' && {
        farmName: userData.farmName || 'My Green Farm',
        farmSize: userData.farmSize || '5 Acres',
        kycStatus: 'pending'
      }),
      ...(userData.role === 'delivery' && {
        vehicleType: userData.vehicleType || 'Mini Truck',
        vehicleNumber: userData.vehicleNumber || 'MH-12-AB-1234',
        rating: 5.0,
        tripsCompleted: 0
      })
    };
    setUser(newUser);
    return { success: true, user: newUser };
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, switchRole }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
