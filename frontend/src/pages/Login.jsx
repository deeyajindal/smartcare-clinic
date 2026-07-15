import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Stethoscope } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' }); const [error, setError] = useState(''); const [loading, setLoading] = useState(false);
  const { login } = useAuth(); const navigate = useNavigate();
  const submit = async e => { e.preventDefault(); setError(''); setLoading(true); try { await login(form); navigate('/dashboard'); } catch (e) { setError(e.response?.data?.message || 'Login failed'); } finally { setLoading(false); } };
  return <div className="auth-page"><section className="auth-panel intro"><div className="brand large"><span><Stethoscope/></span><b>SmartCare</b></div><h1>Healthcare management made simple.</h1><p>One secure platform for patients, doctors, appointments and clinic operations.</p><div className="demo-box"><b>Demo accounts after seed</b><small>Admin: admin@smartcare.com / Admin@123</small><small>Doctor: aditi@smartcare.com / Doctor@123</small><small>Patient: patient@smartcare.com / Patient@123</small></div></section><section className="auth-panel form-panel"><form onSubmit={submit}><h2>Sign in</h2><p>Access your secure workspace.</p>{error && <div className="alert">{error}</div>}<label>Email<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label><label>Password<input type="password" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/></label><button disabled={loading}>{loading?'Signing in...':'Sign in'}</button><small>New patient? <Link to="/register">Create an account</Link></small></form></section></div>;
}
