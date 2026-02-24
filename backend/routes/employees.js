import express from 'express';
import db from '../db.js';

// done with the help of Claude AI 

const router = express.Router();

// GET all employees
router.get('/', (req, res) => {
  db.query('SELECT * FROM employees', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// POST new employee
router.post('/', (req, res) => {
  const { first_name, last_name, email, birthdate, salary } = req.body;
  db.query(
    'INSERT INTO employees (first_name, last_name, email, birthdate, salary) VALUES (?, ?, ?, ?, ?)',
    [first_name, last_name, email, birthdate, salary],
    (err, result) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ employee_id: result.insertId, first_name, last_name, email, birthdate, salary });
    }
  );
});

// PUT update employee
router.put('/:employee_id', (req, res) => {
  const { first_name, last_name, email, birthdate, salary } = req.body;
  db.query(
    'UPDATE employees SET first_name=?, last_name=?, email=?, birthdate=?, salary=? WHERE employee_id=?',
    [first_name, last_name, email, birthdate, salary, req.params.employee_id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Employee updated' });
    }
  );
});

// DELETE employee
router.delete('/:employee_id', (req, res) => {
  db.query('DELETE FROM employees WHERE employee_id=?', [req.params.employee_id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Employee deleted' });
  });
});

export default router;