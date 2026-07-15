import { CalendarDays, HeartPulse, LogOut, Stethoscope, Users } from 'lucide-react';
import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
export default function Layout() {
  const { user, logout } = useAuth();
  const links = [{ to: '/dashboard', label: 'Dashboard', icon: HeartPulse }];
  if (user.role === 'patient') links.push({ to: '/book', label: 'Book Appointment', icon: CalendarDays });
  if (user.role === 'admin') links.push({ to: '/users', label: 'Users & Doctors', icon: Users });
  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><span><Stethoscope size={22}/></span><div><b>SmartCare</b><small>Clinic OS</small></div></div>
      <nav>{links.map(({to,label,icon:Icon}) => <NavLink key={to} to={to}><Icon size={18}/>{label}</NavLink>)}</nav>
      <button className="logout" onClick={logout}><LogOut size={18}/> Logout</button>
    </aside>
    <main><header className="topbar"><div><p>Welcome back</p><h2>{user.name}</h2></div><span className="role-pill">{user.role}</span></header><Outlet/></main>
  </div>;
}
