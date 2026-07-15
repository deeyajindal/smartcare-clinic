const router = require('express').Router();
const { createAppointment, getAppointments, updateStatus, stats } = require('../controllers/appointmentController');
const { protect } = require('../middleware/auth');
router.use(protect);
router.route('/').get(getAppointments).post(createAppointment);
router.get('/stats', stats);
router.patch('/:id/status', updateStatus);
module.exports = router;
