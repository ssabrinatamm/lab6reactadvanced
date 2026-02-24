import { useState, useEffect } from 'react';
import { Box, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, TextField, Typography } from '@mui/material';
import Main from '../components/Main';

// done with the help of Claude AI

const API = 'http://localhost:5000/api/employees';

const EmployeeManagement = () => {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({ first_name: '', last_name: '', email: '', birthdate: '', salary: '' });
  const [editId, setEditId] = useState(null);

  // Fetch all employees from the database on page load
  const fetchEmployees = () => {
    fetch(API)
      .then(res => res.json())
      .then(data => setEmployees(data))
      .catch(err => console.error('Error fetching:', err));
  };

  useEffect(() => { fetchEmployees(); }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAdd = () => {
    if (!form.first_name || !form.last_name || !form.email || !form.birthdate || !form.salary) return;
  
    const method = editId !== null ? 'PUT' : 'POST';
    const url = editId !== null ? `${API}/${editId}` : API;
  
    fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, salary: Number(form.salary) }),
    })
      .then(res => res.json())
      .then(() => {
        fetchEmployees(); // re-fetch from DB
      })
      .catch(() => {
        // 
        if (editId !== null) {
          setEmployees(employees.map(emp =>
            emp.employee_id === editId ? { ...form, employee_id: editId, salary: Number(form.salary) } : emp
          ));
          setEditId(null);
        } else {
          setEmployees([...employees, { ...form, employee_id: Date.now(), salary: Number(form.salary) }]);
        }
      })
      .finally(() => {
        setForm({ first_name: '', last_name: '', email: '', birthdate: '', salary: '' });
        setEditId(null);
      });
  };

  const handleEdit = (emp) => {
    setForm({
      first_name: emp.first_name,
      last_name: emp.last_name,
      email: emp.email,
      birthdate: emp.birthdate?.split('T')[0],
      salary: emp.salary,
    });
    setEditId(emp.employee_id);
  };

  const handleDelete = (employee_id) => {
    fetch(`${API}/${employee_id}`, { method: 'DELETE' })
      .then(() => fetchEmployees())
      .catch(() => {
        setEmployees(employees.filter(emp => emp.employee_id !== employee_id));
      });
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const [year, month, day] = dateStr.split('T')[0].split('-');
    return new Date(year, month - 1, day).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <>
      {/* Employee Table Section */}
      <Main title="Employee Table">
        <Box sx={{ p: 3, borderBottom: '1px solid #e0e0e0' }}>
          <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>Employee List</Typography>
          <TableContainer component={Paper}>
            <Table>
              <TableHead sx={{ backgroundColor: '#1a237e' }}>
                <TableRow>
                  {['First Name', 'Last Name', 'Email', 'Birthdate', 'Salary', 'Actions'].map((col) => (
                    <TableCell key={col} sx={{ color: 'white', fontWeight: 'bold' }}>{col}</TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {employees.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} align="center" sx={{ color: '#aaa', py: 4 }}>
                      No employees yet.
                    </TableCell>
                  </TableRow>
                ) : (
                  employees.map((emp, index) => (
                    <TableRow key={emp.employee_id} sx={{ backgroundColor: index % 2 === 0 ? 'white' : '#f5f5f5' }}>
                      <TableCell>{emp.first_name}</TableCell>
                      <TableCell>{emp.last_name}</TableCell>
                      <TableCell>{emp.email}</TableCell>
                      <TableCell>{formatDate(emp.birthdate)}</TableCell>
                      <TableCell>${Number(emp.salary).toLocaleString()}</TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', gap: 1 }}>
                          <Button variant="contained" size="small" sx={{ backgroundColor: '#1a237e' }} onClick={() => handleEdit(emp)}>Edit</Button>
                          <Button variant="contained" size="small" sx={{ backgroundColor: '#c62828' }} onClick={() => handleDelete(emp.employee_id)}>Delete</Button>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      </Main>

      {/* Employee Form Section */}
      <Main title="Employee Form">
        <Box sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 2 }}>
            {editId !== null ? 'Edit Employee' : 'Add New Employee'}
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, maxWidth: 300 }}>
            <TextField label="First Name" name="first_name" size="small" value={form.first_name} onChange={handleChange} />
            <TextField label="Last Name" name="last_name" size="small" value={form.last_name} onChange={handleChange} />
            <TextField label="Email" name="email" size="small" value={form.email} onChange={handleChange} />
            <TextField label="Birthdate" name="birthdate" type="date" size="small" value={form.birthdate} onChange={handleChange} InputLabelProps={{ shrink: true }} />
            <TextField label="Salary" name="salary" type="number" size="small" value={form.salary} onChange={handleChange} />
            <Button variant="contained" onClick={handleAdd} sx={{ backgroundColor: '#923eb1', width: 'fit-content' }}>
              {editId !== null ? 'Update Employee' : 'Add Employee'}
            </Button>
          </Box>
        </Box>
      </Main>
    </>
  );
};

export default EmployeeManagement;