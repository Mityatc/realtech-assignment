import React, { useState } from 'react';
import EmployeeForm from '../components/EmployeeForm';
import { addEmployee } from '../services/api';
import { useNavigate } from 'react-router-dom';

const AddEmployeePage = () => {
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleAdd = async (employeeData) => {
    try {
      await addEmployee(employeeData);
      navigate('/employees');
    } catch (err) {
      console.error(err);
      setError('Failed to add employee.');
    }
  };

  return (
    <div>
      <h2>Add Employee</h2>
      {error && <p className="text-danger">{error}</p>}
      <EmployeeForm onSubmit={handleAdd} />
    </div>
  );
};

export default AddEmployeePage;
