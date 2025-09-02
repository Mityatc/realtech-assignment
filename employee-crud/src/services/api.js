import axios from 'axios';

const API_URL = 'http://localhost:5000/api/employees'; // adjust if needed

export const getEmployees = async () => {
  return await axios.get(API_URL);
};

export const getEmployeeById = async (id) => {
  return await axios.get(`${API_URL}/${id}`);
};

export const addEmployee = async (data) => {
  return await axios.post(API_URL, data);
};

export const updateEmployee = async (id, data) => {
  return await axios.put(`${API_URL}/${id}`, data);
};

export const deleteEmployee = async (id) => {
  return await axios.delete(`${API_URL}/${id}`);
};
