import React from 'react';
import { Link } from 'react-router-dom';


export default function EmployeeList({ employees = [], onDelete, loading }) {
  return (
    <div className="card">
      <div className="card-body">
        {loading ? (
          <div>Loading...</div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Salary</th>
                  <th>Status</th>
                  <th style={{width: '180px'}}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {employees.length === 0 && (
                  <tr><td colSpan="6" className="text-center">No employees found.</td></tr>
                )}
                {employees.map(emp => (
                  <tr key={emp.id || emp._id}>
                    <td>{emp.name}</td>
                    <td>{emp.email}</td>
                    <td>{emp.role}</td>
                    <td>{emp.salary}</td>
                    <td>{emp.status}</td>
                    <td className="table-actions">
                      <Link to={`/employees/${emp.id || emp._id}`} className="btn btn-sm btn-info me-1">View</Link>
                      <Link to={`/employees/edit/${emp.id || emp._id}`} className="btn btn-sm btn-warning me-1">Edit</Link>
                      <button className="btn btn-sm btn-danger" onClick={() => onDelete(emp.id || emp._id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
