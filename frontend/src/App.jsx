import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import Login from './pages/Login';import Register from './pages/Register';import Dashboard from './pages/Dashboard';import BookAppointment from './pages/BookAppointment';import Users from './pages/Users';
export default function App(){return <BrowserRouter><AuthProvider><Routes><Route path="/login" element={<Login/>}/><Route path="/register" element={<Register/>}/><Route element={<ProtectedRoute><Layout/></ProtectedRoute>}><Route path="/dashboard" element={<Dashboard/>}/><Route path="/book" element={<ProtectedRoute roles={['patient']}><BookAppointment/></ProtectedRoute>}/><Route path="/users" element={<ProtectedRoute roles={['admin']}><Users/></ProtectedRoute>}/></Route><Route path="*" element={<Navigate to="/dashboard" replace/>}/></Routes></AuthProvider></BrowserRouter>}
