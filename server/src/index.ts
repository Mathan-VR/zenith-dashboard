import express from 'express';
import * as dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js'; // Points to the renamed file
import Employee from './models/Employee.js'; // Import your new model

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Trigger the database connection
connectDB();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

// Route to add a new employee
app.post('/api/employee', async (req, res) => {
  try {
    const { name, role, email, department } = req.body;
    const newEmployee = new Employee({ name, role, email, department });
    await newEmployee.save();
    res.status(201).json({ message: "Employee saved!", data: newEmployee });
  } catch (error) {
    res.status(500).json({ error: "Failed to save employee" });
  }
});

// Route to get all employees
app.get('/api/employee', async (req, res) => {
  const employees = await Employee.find();
  res.json(employees);
});