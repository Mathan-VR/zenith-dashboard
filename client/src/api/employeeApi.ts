import axios from 'axios';

// The base URL for your local server
const API_URL = import.meta.env.VITE_API_URL;

export interface EmployeeData {
  _id?: string;
  name: string;
  role: string;
  email: string;
  department: string;
}

export const getEmployees = async (): Promise<EmployeeData[]> => {
  // Now using the URL from .env
  const response = await axios.get(API_URL);
  return response.data;
};

export const createEmployee = async (employee: EmployeeData): Promise<EmployeeData> => {
  const response = await axios.post(API_URL, employee);
  return response.data;
};