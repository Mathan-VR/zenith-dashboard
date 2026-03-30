import mongoose, { Schema, Document } from 'mongoose';

// 1. Define the TypeScript Interface
export interface IEmployee extends Document {
  name: string;
  role: string;
  email: string;
  department: string;
  createdAt: Date;
}

// 2. Define the Mongoose Schema
const EmployeeSchema: Schema = new Schema({
  name: { type: String, required: true },
  role: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  department: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

// 3. Export the Model
export default mongoose.model<IEmployee>('Employee', EmployeeSchema);