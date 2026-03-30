import type { Request, Response } from 'express'; // <--- This is the key!
import Employee from '../models/Employee.js';

// Get All Employees
export const getEmployees = async (req: Request, res: Response): Promise<void> => {
  try {
    const employees = await Employee.find();
    res.status(200).json(employees);
  } catch (error) {
    res.status(500).json({ 
      message: "Error fetching employees", 
      error: error instanceof Error ? error.message : error 
    });
  }
};

// Create New Employee
export const createEmployee = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, role, email, department } = req.body;
    const newEmployee = new Employee({ name, role, email, department });
    await newEmployee.save();
    res.status(201).json(newEmployee);
  } catch (error) {
    res.status(400).json({ 
      message: "Error saving employee", 
      error: error instanceof Error ? error.message : error 
    });
  }
};