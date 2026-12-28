import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { urlConfig } from '../../config';
import { useAppContext } from '../../context/AuthContext';
export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const { setIsLoggedIn, setUserName } = useAppContext();
  const navigate = useNavigate();
  const location = useLocation();
  async function login(e) {
    e.preventDefault(); setBusy(true); setError('');
    try {
      const priorToken = sessionStorage.getItem('auth-token');
      const response = await fetch(urlConfig.backendUrl + '/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': priorToken ? 'Bearer ' + priorToken : ''
        },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Login failed');
      sessionStorage.setItem('auth-token', data.token);
      sessionStorage.setItem('name', data.user.name);
      sessionStorage.setItem('email', data.user.email);
      setUserName(data.user.name); setIsLoggedIn(true);
      navigate('/app');
    } catch (err) { setError(err.message); } finally { setBusy(false); }
  }
  return <main className="gift-auth"><h1>Welcome back</h1>
    {location.state?.registered && <p className="alert alert-success">Account created. You can now log in.</p>}
    {error && <p role="alert" className="alert alert-danger">{error}</p>}
    <form onSubmit={login}><label htmlFor="login-email">Email</label><input className="form-control" type="email" autoComplete="email" id="login-email" value={email} onChange={e=>setEmail(e.target.value)} required/>
      <label htmlFor="login-password">Password</label><input className="form-control" type="password" autoComplete="current-password" id="login-password" value={password} onChange={e=>setPassword(e.target.value)} required/>
      <button className="btn gift-primary w-100" disabled={busy}>{busy ? 'Logging in…' : 'Log in'}</button></form>
    <p className="mt-3">New to GiftLink? <Link to="/app/register">Register</Link></p></main>;
}
