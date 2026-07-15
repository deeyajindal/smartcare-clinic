const asyncHandler = require('express-async-handler');
const User = require('../models/User');

exports.getDoctors = asyncHandler(async (req, res) => {
  const query = { role: 'doctor', isActive: true };
  if (req.query.search) query.$or = [
    { name: { $regex: req.query.search, $options: 'i' } },
    { specialization: { $regex: req.query.search, $options: 'i' } }
  ];
  const doctors = await User.find(query).select('name email phone specialization experience consultationFee');
  res.json(doctors);
});

exports.getUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select('-password').sort({ createdAt: -1 });
  res.json(users);
});

exports.createDoctor = asyncHandler(async (req, res) => {
  const { name, email, password, phone, specialization, experience, consultationFee } = req.body;
  if (!name || !email || !password || !specialization) return res.status(400).json({ message: 'Required doctor details are missing' });
  const doctor = await User.create({ name, email, password, phone, specialization, experience, consultationFee, role: 'doctor' });
  res.status(201).json({ id: doctor._id, name: doctor.name, email: doctor.email, specialization: doctor.specialization });
});

exports.toggleUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  if (user.role === 'admin') return res.status(400).json({ message: 'Admin account cannot be disabled here' });
  user.isActive = !user.isActive;
  await user.save();
  res.json({ id: user._id, isActive: user.isActive });
});
