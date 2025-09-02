import React, { useState, useEffect } from 'react';
import EmployeeForm from '../components/EmployeeForm';
import { getEmployeeById, updateEmployee } from '../services/api';
import { useParams, useNavigate } from 'react-router-dom';

export default function EditEmployeePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [initial, setInitial] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const resp = await getEmployeeById(id);
      setInitial(resp.data);
    } catch (err) {
      console.error(err);
      alert('Failed to load employee for edit.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [id]);

  const handleUpdate = async (payload) => {
    try {
      await updateEmployee(id, payload);
      alert('Employee updated');
      navigate('/employees');
    } catch (err) {
      console.error(err);
      alert('Update failed.');
    }
  };

  if (loading) return <div>Loading employee data...</div>;
  if (!initial) return <div>Employee not found.</div>;

  return (
    <div>
      <h3>Edit Employee</h3>
      <EmployeeForm initialData={initial} onSubmit={handleUpdate} submitLabel="Update" />
    </div>
  );
}
