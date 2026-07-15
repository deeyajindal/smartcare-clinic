require('dotenv').config();
const connectDB = require('../config/db');
const User = require('../models/User');
const Appointment = require('../models/Appointment');

(async () => {
  await connectDB();
  await Appointment.deleteMany({});
  await User.deleteMany({});
  await User.create([
    { name: 'SmartCare Admin', email: 'admin@smartcare.com', password: 'Admin@123', role: 'admin', phone: '9999999999' },
    { name: 'Dr. Aditi Sharma', email: 'aditi@smartcare.com', password: 'Doctor@123', role: 'doctor', specialization: 'General Physician', experience: 8, consultationFee: 600, phone: '9876543210' },
    { name: 'Dr. Rahul Mehta', email: 'rahul@smartcare.com', password: 'Doctor@123', role: 'doctor', specialization: 'Dermatologist', experience: 6, consultationFee: 800, phone: '9876501234' },
    { name: 'Demo Patient', email: 'patient@smartcare.com', password: 'Patient@123', role: 'patient', phone: '9000000000' }
  ]);
  console.log('Seed complete. Demo users created.');
  process.exit(0);
})().catch(err => { console.error(err); process.exit(1); });
