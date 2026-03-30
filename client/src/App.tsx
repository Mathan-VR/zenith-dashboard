import { useEffect, useState } from 'react';
import { getEmployees, type EmployeeData } from './api/employeeApi';
import EmployeeForm from './components/EmployeeForm';

function App() {
  const [employees, setEmployees] = useState<EmployeeData[]>([]);

  const loadData = async () => {
    try {
      const data = await getEmployees();
      setEmployees(data);
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div style={{ maxWidth: '900px', margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Zenith Personnel Dashboard 🚀</h1>
      
      {/* Add the Form Here */}
      <EmployeeForm onEmployeeAdded={loadData} />

      {/* Table remains below */}
      <table border={1} width="100%" style={{ borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#333', color: '#fff' }}>
            <th>Name</th>
            <th>Role</th>
            <th>Department</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(emp => (
            <tr key={emp._id}>
              <td>{emp.name}</td>
              <td>{emp.role}</td>
              <td>{emp.department}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;