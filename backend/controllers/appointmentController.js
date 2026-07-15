const asyncHandler = require('express-async-handler');
const Appointment = require('../models/Appointment');
const User = require('../models/User');

exports.createAppointment = asyncHandler(async (req, res) => {
  const { doctor, date, time, reason } = req.body;
  if (!doctor || !date || !time || !reason) return res.status(400).json({ message: 'All appointment fields are required' });
  if (new Date(`${date}T${time}`) < new Date()) return res.status(400).json({ message: 'Please choose a future slot' });
  const doctorExists = await User.exists({ _id: doctor, role: 'doctor', isActive: true });
  if (!doctorExists) return res.status(404).json({ message: 'Doctor not found' });
  const appointment = await Appointment.create({ patient: req.user._id, doctor, date, time, reason });
  res.status(201).json(await appointment.populate('doctor', 'name specialization consultationFee'));
});

exports.getAppointments = asyncHandler(async (req, res) => {
  const filter = req.user.role === 'patient' ? { patient: req.user._id } : req.user.role === 'doctor' ? { doctor: req.user._id } : {};
  if (req.query.status) filter.status = req.query.status;
  const data = await Appointment.find(filter)
    .populate('patient', 'name email phone')
    .populate('doctor', 'name specialization consultationFee')
    .sort({ date: 1, time: 1 });
  res.json(data);
});

exports.updateStatus = asyncHandler(async (req, res) => {
  const appointment = await Appointment.findById(req.params.id);
  if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
  const allowed = ['confirmed', 'completed', 'cancelled'];
  if (!allowed.includes(req.body.status)) return res.status(400).json({ message: 'Invalid status' });
  const ownsDoctor = req.user.role === 'doctor' && appointment.doctor.toString() === req.user._id.toString();
  const ownsPatient = req.user.role === 'patient' && appointment.patient.toString() === req.user._id.toString();
  if (req.user.role !== 'admin' && !ownsDoctor && !(ownsPatient && req.body.status === 'cancelled')) return res.status(403).json({ message: 'Action not permitted' });
  appointment.status = req.body.status;
  if (req.body.notes !== undefined && (ownsDoctor || req.user.role === 'admin')) appointment.notes = req.body.notes;
  await appointment.save();
  res.json(appointment);
});

exports.stats = asyncHandler(async (req, res) => {
  const base = req.user.role === 'doctor' ? { doctor: req.user._id } : req.user.role === 'patient' ? { patient: req.user._id } : {};
  const grouped = await Appointment.aggregate([{ $match: base }, { $group: { _id: '$status', count: { $sum: 1 } } }]);
  const total = grouped.reduce((sum, x) => sum + x.count, 0);
  res.json({ total, byStatus: Object.fromEntries(grouped.map(x => [x._id, x.count])) });
});
