import React, { useState } from 'react';
import type { EmployeeData } from '../api/employeeApi';
import { createEmployee } from '../api/employeeApi';

interface Props {
  onEmployeeAdded: () => void; // This will refresh our table after saving
}

const EmployeeForm: React.FC<Props> = ({ onEmployeeAdded }) => {
  const [formData, setFormData] = useState<EmployeeData>({
    name: '',
    role: '',
    email: '',
    department: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createEmployee(formData);
      setFormData({ name: '', role: '', email: '', department: '' }); // Clear form
      onEmployeeAdded(); // Refresh the list
      alert("Employee added successfully to Zenith!");
    } catch (error) {
      alert("Error: Check if the email is already in use.");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h3>Add New Employee</h3>
      <input 
        placeholder="Name" 
        value={formData.name} 
        onChange={e => setFormData({...formData, name: e.target.value})} 
        required 
      />
      <input 
        placeholder="Role" 
        value={formData.role} 
        onChange={e => setFormData({...formData, role: e.target.value})} 
        required 
      />
      <input 
        type="email" 
        placeholder="Email" 
        value={formData.email} 
        onChange={e => setFormData({...formData, email: e.target.value})} 
        required 
      />
      <select 
        value={formData.department} 
        onChange={e => setFormData({...formData, department: e.target.value})}
        required
      >
        <option value="">Select Department</option>
        <option value="Engineering">Engineering</option>
        <option value="Design">Design</option>
        <option value="HR">HR</option>
      </select>
      <button type="submit">Add to Zenith</button>
    </form>
  );
};

const styles = {
  form: { display: 'flex', gap: '10px', marginBottom: '30px', padding: '20px', border: '1px solid #ddd' }
};

export default EmployeeForm;