const express = require('express');
const router = express.Router();
const { addEmployee, getAllEmployees, searchEmployee, updateEmployee, deleteEmployee } = require('../controllers/employeeController');
const { protect } = require('../middleware/authMiddleware');

// Using protect middleware to secure all employee routes
router.post('/', protect, addEmployee);
router.get('/', protect, getAllEmployees);
router.get('/search', protect, searchEmployee);
router.put('/:id', protect, updateEmployee);
router.delete('/:id', protect, deleteEmployee);

module.exports = router;
