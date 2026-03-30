import mongoose from 'mongoose';

/**
 * Connects to the local MongoDB instance using the MONGO_URI from .env.
 * For your setup, MONGO_URI=mongodb://127.0.0.1:27017/employee
 */
const connectDB = async (): Promise<void> => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/zenith');
    
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log(`📂 Database Name: ${conn.connection.name}`);
  } catch (error) {
    if (error instanceof Error) {
      console.error(`❌ MongoDB Connection Error: ${error.message}`);
    } else {
      console.error('❌ An unknown MongoDB error occurred');
    }
    // Exit process with failure
    process.exit(1);
  }
};

export default connectDB;