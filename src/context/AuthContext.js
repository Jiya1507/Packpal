import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

// Simple token generation
const generateToken = (userId) => {
  return btoa(JSON.stringify({ id: userId, exp: Date.now() + 7 * 24 * 60 * 60 * 1000 }));
};

// Get all users from localStorage
const getAllUsers = () => {
  try {
    const usersJson = localStorage.getItem('users');
    return usersJson ? JSON.parse(usersJson) : [];
  } catch (error) {
    console.error('Error getting users:', error);
    return [];
  }
};

// Save users to localStorage
const saveUsers = (users) => {
  try {
    localStorage.setItem('users', JSON.stringify(users));
  } catch (error) {
    console.error('Error saving users:', error);
  }
};

// Find user by email
const findByEmail = (email) => {
  const users = getAllUsers();
  return users.find(user => user.email === email);
};

// Find user by ID
const findById = (id) => {
  const users = getAllUsers();
  return users.find(user => user.id === id);
};

// Add new user
const addUser = (userData) => {
  const users = getAllUsers();
  const newUser = {
    ...userData,
    id: Date.now().toString(),
    createdAt: new Date(),
    lastLogin: new Date()
  };
  users.push(newUser);
  saveUsers(users);
  return newUser;
};

// Update user
const updateUser = (id, updates) => {
  const users = getAllUsers();
  const index = users.findIndex(user => user.id === id);
  if (index !== -1) {
    users[index] = { ...users[index], ...updates };
    saveUsers(users);
    return users[index];
  }
  return null;
};

// Login user
const login = (email, password) => {
  try {
    // Find user
    const user = findByEmail(email);
    if (!user) {
      return { error: 'Invalid email or password' };
    }

    // Check password
    if (user.password !== password) {
      return { error: 'Invalid email or password' };
    }

    // Update last login
    updateUser(user.id, { lastLogin: new Date() });

    // Generate token
    const token = generateToken(user.id);

    // Return user data without password
    return {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      token
    };
  } catch (error) {
    console.error('Login error:', error);
    return { error: 'Login failed. Please try again.' };
  }
};

// Register user
const register = (userData) => {
  try {
    // Check if user already exists
    const existingUser = findByEmail(userData.email);
    if (existingUser) {
      return { error: 'User already exists' };
    }

    // Create new user
    const user = addUser(userData);

    // Generate token
    const token = generateToken(user.id);

    // Return user data without password
    return {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      token
    };
  } catch (error) {
    console.error('Registration error:', error);
    return { error: 'Registration failed. Please try again.' };
  }
};

// Google authentication
const googleAuth = (googleUser) => {
  try {
    console.log('Processing Google auth with:', googleUser);
    
    // Check if we have the required data
    if (!googleUser || !googleUser.email) {
      console.error('Missing email in Google user data');
      return { error: 'Could not extract email from Google login. Please try again.' };
    }

    // Extract user data from Google response
    const email = googleUser.email;
    const googleId = googleUser.googleId || googleUser.sub || '';
    const firstName = googleUser.firstName || googleUser.given_name || '';
    const lastName = googleUser.lastName || googleUser.family_name || '';

    console.log('Extracted user data:', { email, googleId, firstName, lastName });

    // Find existing user
    let user = findByEmail(email);

    if (user) {
      console.log('Existing user found:', user);
      // Update Google ID if not set
      if (!user.googleId) {
        user = updateUser(user.id, { googleId });
      }
    } else {
      console.log('Creating new user from Google data');
      // Create new user
      user = addUser({
        email,
        googleId,
        firstName,
        lastName,
        password: Math.random().toString(36).slice(-8) // Generate random password
      });
    }

    // Update last login
    user = updateUser(user.id, { lastLogin: new Date() });

    // Generate token
    const token = generateToken(user.id);

    // Return user data
    return {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      token
    };
  } catch (error) {
    console.error('Google auth error:', error);
    return { error: 'Google authentication failed. Please try again.' };
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check for stored user on page load
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        setUser(userData);
      } catch (error) {
        console.error('Error parsing stored user:', error);
        localStorage.removeItem('user');
      }
    }
    setLoading(false);
  }, []);

  // Login user
  const loginUser = async (email, password) => {
    try {
      console.log('Attempting login with:', email);
      const result = login(email, password);
      
      if (result.error) {
        console.error('Login error:', result.error);
        throw new Error(result.error);
      }
      
      console.log('Login successful:', result);
      setUser(result);
      localStorage.setItem('user', JSON.stringify(result));
      return result;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  };

  // Register user
  const signUp = async (userData) => {
    try {
      console.log('Attempting registration with:', userData.email);
      const result = register(userData);
      
      if (result.error) {
        console.error('Registration error:', result.error);
        throw new Error(result.error);
      }
      
      console.log('Registration successful:', result);
      setUser(result);
      localStorage.setItem('user', JSON.stringify(result));
      return result;
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  };

  // Google login
  const handleGoogleLogin = async (googleUser) => {
    try {
      console.log('Attempting Google login with:', googleUser);
      const result = googleAuth(googleUser);
      
      if (result.error) {
        console.error('Google login error:', result.error);
        throw new Error(result.error);
      }
      
      console.log('Google login successful:', result);
      setUser(result);
      localStorage.setItem('user', JSON.stringify(result));
      return result;
    } catch (error) {
      console.error('Google login error:', error);
      throw error;
    }
  };

  // Logout user
  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const value = {
    user,
    loading,
    loginUser,
    signUp,
    handleGoogleLogin,
    logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
