import User from '../models/User';

// Simple token generation for browser environment
const generateToken = (userId) => {
  try {
    // Create a simple token with user ID and timestamp
    const tokenData = {
      id: userId,
      exp: Date.now() + 7 * 24 * 60 * 60 * 1000 // 7 days
    };
    return btoa(JSON.stringify(tokenData));
  } catch (error) {
    console.error('Token generation failed:', error);
    return btoa(${userId}-${Date.now()});
  }
};

// Simple user storage using localStorage
const userStorage = {
  // Get all users
  getAllUsers: () => {
    try {
      const usersJson = localStorage.getItem('users');
      console.log('Getting all users from localStorage');
      const users = usersJson ? JSON.parse(usersJson) : [];
      console.log('Users found:', users.length);
      return users;
    } catch (error) {
      console.error('Error getting users:', error);
      return [];
    }
  },

  // Save all users
  saveUsers: (users) => {
    try {
      console.log('Saving users to localStorage:', users.length);
      localStorage.setItem('users', JSON.stringify(users));
      console.log('Users saved successfully');
    } catch (error) {
      console.error('Error saving users:', error);
    }
  },

  // Find user by email
  findByEmail: (email) => {
    console.log('Finding user by email:', email);
    const users = userStorage.getAllUsers();
    const user = users.find(user => user.email === email);
    console.log('User found by email:', user ? 'Yes' : 'No');
    return user;
  },

  // Find user by ID
  findById: (id) => {
    console.log('Finding user by ID:', id);
    const users = userStorage.getAllUsers();
    const user = users.find(user => user.id === id);
    console.log('User found by ID:', user ? 'Yes' : 'No');
    return user;
  },

  // Add new user
  addUser: (userData) => {
    console.log('Adding new user:', userData.email);
    const users = userStorage.getAllUsers();
    const newUser = new User({
      ...userData,
      id: Date.now().toString(), // Simple ID generation
      createdAt: new Date(),
      lastLogin: new Date()
    });
    users.push(newUser.toJSON());
    userStorage.saveUsers(users);
    console.log('New user added successfully');
    return newUser;
  },

  // Update user
  updateUser: (id, updates) => {
    console.log('Updating user with ID:', id);
    const users = userStorage.getAllUsers();
    const index = users.findIndex(user => user.id === id);
    if (index !== -1) {
      console.log('User found, applying updates');
      users[index] = { ...users[index], ...updates };
      userStorage.saveUsers(users);
      const updatedUser = User.fromJSON(users[index]);
      console.log('User updated successfully');
      return updatedUser;
    }
    console.log('User not found for update');
    return null;
  }
};

// Register new user
export const register = async (userData) => {
  try {
    // Check if user already exists
    const existingUser = userStorage.findByEmail(userData.email);
    if (existingUser) {
      return { error: 'User already exists' };
    }

    // Create new user
    const user = userStorage.addUser(userData);

    // Generate token
    const token = generateToken(user.id);

    // Return user data without password
    const userResponse = {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      token
    };

    return userResponse;
  } catch (error) {
    console.error('Registration error:', error);
    return { error: 'Registration failed. Please try again.' };
  }
};

// Login user
export const login = async (email, password) => {
  try {
    console.log('Login attempt for email:', email);
    
    // Check if email and password are provided
    if (!email || !password) {
      console.error('Missing email or password');
      return { error: 'Email and password are required' };
    }
    
    // Find user
    const userData = userStorage.findByEmail(email);
    console.log('User found:', userData ? 'Yes' : 'No');
    
    if (!userData) {
      console.log('User not found with email:', email);
      return { error: 'Invalid email or password' };
    }

    // In a real app, you would hash and compare passwords
    // For this demo, we'll just check if they match
    console.log('Comparing passwords...');
    const passwordMatch = userData.password === password;
    console.log('Password match:', passwordMatch ? 'Yes' : 'No');
    
    if (!passwordMatch) {
      console.log('Password does not match');
      return { error: 'Invalid email or password' };
    }

    // Update last login
    console.log('Updating last login time');
    const user = userStorage.updateUser(userData.id, { lastLogin: new Date() });
    console.log('User updated:', user);

    // Generate token
    console.log('Generating token');
    const token = generateToken(user.id);
    console.log('Token generated');

    // Return user data without password
    const userResponse = {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      token
    };
    
    console.log('Login successful, returning user data');
    return userResponse;
  } catch (error) {
    console.error('Login error details:', error);
    return { error: 'Login failed. Please try again.' };
  }
};

// Google authentication
export const googleAuth = async (googleUser) => {
  try {
    console.log('Google auth data received:', googleUser);
    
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
    
    console.log('Extracted Google user data:', { email, googleId, firstName, lastName });

    // Find existing user
    let userData = userStorage.findByEmail(email);

    if (userData) {
      console.log('Existing user found, updating Google ID if needed');
      // Update Google ID if not set
      if (!userData.googleId) {
        userData = userStorage.updateUser(userData.id, { googleId });
      }
    } else {
      console.log('Creating new user from Google data');
      // Create new user
      userData = userStorage.addUser({
        email,
        googleId,
        firstName,
        lastName,
        password: Math.random().toString(36).slice(-8) // Generate random password
      });
    }

    // Update last login
    const user = userStorage.updateUser(userData.id, { lastLogin: new Date() });

    // Generate token
    const token = generateToken(user.id);

    // Return user data
    const userResponse = {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      token
    };

    console.log('Google auth successful, returning user data');
    return userResponse;
  } catch (error) {
    console.error('Google authentication error:', error);
    return { error: 'Google authentication failed. Please try again.' };
  }
};

// Get user by ID
export const getUserById = async (userId) => {
  try {
    const userData = userStorage.findById(userId);
    if (!userData) {
      throw new Error('User not found');
    }

    return {
      id: userData.id,
      email: userData.email,
      firstName: userData.firstName,
      lastName: userData.lastName
    };
  } catch (error) {
    throw new Error(error.message || 'Failed to get user');
  }
};

// Check if there are any users and create a test user if needed
export const initializeTestUser = () => {
  try {
    console.log('Checking if test user exists');
    const users = userStorage.getAllUsers();
    
    if (users.length === 0) {
      console.log('No users found, creating test user');
      const testUser = userStorage.addUser({
        email: 'test@example.com',
        password: 'password123',
        firstName: 'Test',
        lastName: 'User'
      });
      console.log('Test user created:', testUser.email);
      
      // Verify the user was created
      const verifyUser = userStorage.findByEmail('test@example.com');
      console.log('Verification - test user exists:', verifyUser ? 'Yes' : 'No');
      
      return testUser;
    } else {
      console.log('Users already exist:', users.length);
      return null;
    }
  } catch (error) {
    console.error('Error initializing test user:', error);
    return null;
  }
};

// Initialize test user when the module loads
initializeTestUser();

// Function to check and display current users
export const checkCurrentUsers = () => {
  try {
    console.log('Checking current users in localStorage');
    const usersJson = localStorage.getItem('users');
    const users = usersJson ? JSON.parse(usersJson) : [];
    console.log('Current users:', users);
    return users;
  } catch (error) {
    console.error('Error checking current users:', error);
    return [];
  }
};

// Call this function to check users
checkCurrentUsers();

// Direct test function to check and fix login
export const testLogin = (email, password) => {
  try {
    console.log('TEST LOGIN - Starting direct test');
    
    // 1. Check if users exist in localStorage
    const usersJson = localStorage.getItem('users');
    console.log('TEST LOGIN - Users in localStorage:', usersJson ? 'Yes' : 'No');
    
    if (!usersJson) {
      console.log('TEST LOGIN - No users found, creating test user');
      // Create a test user directly
      const testUser = {
        id: Date.now().toString(),
        email: 'test@example.com',
        password: 'password123',
        firstName: 'Test',
        lastName: 'User',
        createdAt: new Date(),
        lastLogin: new Date()
      };
      
      // Save to localStorage
      localStorage.setItem('users', JSON.stringify([testUser]));
      console.log('TEST LOGIN - Test user created');
    }
    
    // 2. Try to find the user
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    console.log('TEST LOGIN - Total users:', users.length);
    
    const user = users.find(u => u.email === email);
    console.log('TEST LOGIN - User found:', user ? 'Yes' : 'No');
    
    if (!user) {
      console.log('TEST LOGIN - User not found');
      return { error: 'Invalid email or password' };
    }
    
    // 3. Check password
    console.log('TEST LOGIN - Checking password');
    if (user.password !== password) {
      console.log('TEST LOGIN - Password incorrect');
      return { error: 'Invalid email or password' };
    }
    
    // 4. Generate token
    console.log('TEST LOGIN - Generating token');
    const token = btoa(JSON.stringify({ id: user.id, exp: Date.now() + 7 * 24 * 60 * 60 * 1000 }));
    
    // 5. Return user data
    console.log('TEST LOGIN - Login successful');
    return {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      token
    };
  } catch (error) {
    console.error('TEST LOGIN - Error:', error);
    return { error: 'Login failed. Please try again.' };
  }
};

export default {
  register,
  login,
  googleAuth,
  getUserById,
  testLogin
};