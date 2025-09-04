import mongoose from 'mongoose';

// MongoDB connection URI - replace with your actual connection string
const MONGODB_URI = process.env.REACT_APP_MONGODB_URI || 'mongodb://localhost:27017/packpal';

// Connect to MongoDB
export const connectToDatabase = async () => {
  try {
    if (mongoose.connection.readyState >= 1) {
      return; // If already connected, return
    }
    
    // Use a more browser-friendly connection approach
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
      socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
    });
    
    console.log('Connected to MongoDB successfully');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    throw error;
  }
};

// Disconnect from MongoDB
export const disconnectFromDatabase = async () => {
  try {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  } catch (error) {
    console.error('MongoDB disconnection error:', error);
    throw error;
  }
};

export default { connectToDatabase, disconnectFromDatabase };