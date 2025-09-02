import React, { useEffect, useState } from 'react';
import { getEmployees, deleteEmployee } from '../services/api';
import { Link } from 'react-router-dom';

export default function EmployeeListPage() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadEmployees = async () => {
    try {
      const response = await getEmployees();
      setEmployees(response.data);
    } catch (err) {
      console.error(err);
      alert('Failed to fetch employees.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this employee?')) return;
    try {
      await deleteEmployee(id);
      setEmployees(employees.filter(emp => emp.id !== id));
    } catch (err) {
      console.error(err);
      alert('Failed to delete employee.');
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  if (loading) return <div>Loading employees...</div>;

  return (
    <div>
      <h3>Employee List</h3>
      <Link to="/add">Add Employee</Link>
      <ul>
        {employees.map(emp => (
          <li key={emp.id}>
            {emp.name} - {emp.position}
            <Link to={`/details/${emp.id}`}> View</Link>
            <Link to={`/edit/${emp.id}`}> Edit</Link>
            <button onClick={() => handleDelete(emp.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
