// Simple authentication utility for browser environment

// Generate a simple token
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
  
  // Initialize test user if none exist
  const initializeTestUser = () => {
    const users = getAllUsers();
    if (users.length === 0) {
      addUser({
        email: 'test@example.com',
        password: 'password123',
        firstName: 'Test',
        lastName: 'User'
      });
      console.log('Test user created');
    }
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
      // Check if we have the required data
      if (!googleUser || !googleUser.email) {
        return { error: 'Could not extract email from Google login. Please try again.' };
      }
  
      // Extract user data from Google response
      const email = googleUser.email;
      const googleId = googleUser.googleId || googleUser.sub || '';
      const firstName = googleUser.firstName || googleUser.given_name || '';
      const lastName = googleUser.lastName || googleUser.family_name || '';
  
      // Find existing user
      let user = findByEmail(email);
  
      if (user) {
        // Update Google ID if not set
        if (!user.googleId) {
          user = updateUser(user.id, { googleId });
        }
      } else {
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
      console.error('Google authentication error:', error);
      return { error: 'Google authentication failed. Please try again.' };
    }
  };
  
  // Get user by ID
  const getUserById = (userId) => {
    try {
      const user = findById(userId);
      if (!user) {
        return { error: 'User not found' };
      }
  
      return {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName
      };
    } catch (error) {
      console.error('Get user error:', error);
      return { error: 'Failed to get user' };
    }
  };
  
  // Initialize test user
  initializeTestUser();
  
  export {
    login,
    register,
    googleAuth,
    getUserById
  };