import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [uuid, setUuid] = useState(localStorage.getItem('STUDENT_UUID') || process.env.REACT_APP_STUDENT_UUID || '');
  const [editing, setEditing] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // show small alert if UUID missing and user is on app pages
  }, [location]);

  const saveUuid = () => {
    if (uuid && uuid.trim() !== '') {
      localStorage.setItem('STUDENT_UUID', uuid.trim());
      setEditing(false);
      window.location.reload(); // quick way to ensure headers update
    } else {
      alert('UUID cannot be empty');
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">Employee CRUD</Link>
        <div className="d-flex align-items-center">
          <Link to="/employees" className="btn btn-sm btn-outline-light me-2">Employees</Link>
          <Link to="/employees/add" className="btn btn-sm btn-success me-3">Add</Link>

          {editing ? (
            <>
              <input
                type="text"
                className="form-control form-control-sm me-2"
                placeholder="Enter Student UUID"
                value={uuid}
                onChange={(e) => setUuid(e.target.value)}
                style={{width: '280px'}}
              />
              <button className="btn btn-sm btn-primary me-2" onClick={saveUuid}>Save UUID</button>
              <button className="btn btn-sm btn-secondary" onClick={() => setEditing(false)}>Cancel</button>
            </>
          ) : (
            <>
              <div className="text-white me-2" style={{fontSize: '0.9rem'}}>
                UUID: <span style={{fontWeight:700}}>{localStorage.getItem('STUDENT_UUID') || (process.env.REACT_APP_STUDENT_UUID ? 'env-set' : 'not set')}</span>
              </div>
              <button className="btn btn-sm btn-outline-light" onClick={() => setEditing(true)}>Set UUID</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
