import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { urlConfig } from '../../config';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  async function register(e) {
    e.preventDefault(); setBusy(true); setError('');
    try {
      const response = await fetch(urlConfig.backendUrl + '/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Registration failed');
      navigate('/app/login', { state: { registered: true } });
    } catch (err) { setError(err.message); } finally { setBusy(false); }
  }
  return <main className="gift-auth"><h1>Create an account</h1><p>Join the GiftLink community.</p>
    {error && <p role="alert" className="alert alert-danger">{error}</p>}
    <form onSubmit={register}>
      <label htmlFor="register-name">Name</label><input className="form-control" id="register-name" autoComplete="name" name="name" value={form.name} onChange={change} required maxLength={100}/>
      <label htmlFor="register-email">Email</label><input className="form-control" id="register-email" type="email" autoComplete="email" name="email" value={form.email} onChange={change} required/>
      <label htmlFor="register-password">Password (at least 8 characters)</label><input className="form-control" id="register-password" type="password" autoComplete="new-password" name="password" value={form.password} onChange={change} required minLength={8}/>
      <button className="btn gift-primary w-100" disabled={busy}>{busy ? 'Registering…' : 'Register'}</button>
    </form><p className="mt-3">Already registered? <Link to="/app/login">Log in</Link></p></main>;
}
