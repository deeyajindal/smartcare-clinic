import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
export default function Register() {
 const [form,setForm]=useState({name:'',email:'',phone:'',password:''}); const [error,setError]=useState(''); const {register}=useAuth(); const navigate=useNavigate();
 const submit=async e=>{e.preventDefault();try{await register(form);navigate('/dashboard')}catch(e){setError(e.response?.data?.message||'Registration failed')}};
 return <div className="auth-page single"><section className="auth-panel form-panel"><form onSubmit={submit}><h2>Create patient account</h2><p>Book and manage your clinic visits online.</p>{error&&<div className="alert">{error}</div>}<label>Full name<input required onChange={e=>setForm({...form,name:e.target.value})}/></label><label>Email<input type="email" required onChange={e=>setForm({...form,email:e.target.value})}/></label><label>Phone<input onChange={e=>setForm({...form,phone:e.target.value})}/></label><label>Password<input type="password" minLength="6" required onChange={e=>setForm({...form,password:e.target.value})}/></label><button>Create account</button><small>Already registered? <Link to="/login">Sign in</Link></small></form></section></div>;
}
