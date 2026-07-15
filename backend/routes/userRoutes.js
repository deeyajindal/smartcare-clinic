const router = require('express').Router();
const { getDoctors, getUsers, createDoctor, toggleUser } = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth');
router.get('/doctors', protect, getDoctors);
router.get('/', protect, authorize('admin'), getUsers);
router.post('/doctors', protect, authorize('admin'), createDoctor);
router.patch('/:id/toggle', protect, authorize('admin'), toggleUser);
module.exports = router;
