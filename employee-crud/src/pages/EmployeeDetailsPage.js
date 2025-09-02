import React, { useEffect, useState } from 'react';
import { getEmployeeById } from '../services/api';
import { useParams, Link } from 'react-router-dom';

export default function EmployeeDetailsPage() {
  const { id } = useParams();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadEmployee = async () => {
    try {
      const response = await getEmployeeById(id);
      setEmployee(response.data);
    } catch (err) {
      console.error(err);
      alert('Failed to load employee details.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEmployee();
  }, [id]);

  if (loading) return <div>Loading employee details...</div>;
  if (!employee) return <div>Employee not found.</div>;

  return (
    <div>
      <h3>Employee Details</h3>
      <p><strong>Name:</strong> {employee.name}</p>
      <p><strong>Position:</strong> {employee.position}</p>
      <p><strong>Email:</strong> {employee.email}</p>
      <Link to="/employees">Back to List</Link>
    </div>
  );
}
