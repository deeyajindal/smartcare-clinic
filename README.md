# SmartCare – Clinic Appointment & Patient Management System

SmartCare is an industry-style MERN application solving a genuine clinic problem: manual appointment booking, double-booked slots, scattered patient queues, and poor visibility for doctors and admins.

## Main features
- JWT authentication with patient, doctor, and admin roles
- Patient registration and online appointment booking
- Doctor list with specialization, experience, and consultation fee
- Slot collision protection at database level
- Doctor appointment confirmation, completion, and cancellation workflow
- Patient self-service cancellation
- Admin user management and doctor onboarding
- Dashboard statistics, search-ready API, responsive UI, central error handling
- Password hashing, protected routes, role authorization, environment variables

## Technology
Frontend: React 18, Vite, React Router, Axios, Lucide icons
Backend: Node.js, Express, MongoDB, Mongoose, JWT, bcrypt

## Run locally
### 1. Start MongoDB
Make sure MongoDB is running locally.

### 2. Backend
```bash
cd backend
npm install
copy .env.example .env
npm run seed
npm run dev
```
On macOS/Linux use `cp .env.example .env` instead of `copy`.

### 3. Frontend
Open a second terminal:
```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```
Then open http://localhost:5173

## Demo accounts
- Admin: admin@smartcare.com / Admin@123
- Doctor: aditi@smartcare.com / Doctor@123
- Patient: patient@smartcare.com / Patient@123

## Suggested future upgrades
Payment gateway, email/SMS reminders, prescriptions, medical records, audit logs, cloud deployment, automated tests, and Docker.
