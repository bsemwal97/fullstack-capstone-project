import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AuthContext';
export default function Navbar() {
  const { isLoggedIn, userName, setIsLoggedIn, setUserName } = useAppContext();
  const navigate = useNavigate();
  const logout = () => {
    ['auth-token','name','email'].forEach(key => sessionStorage.removeItem(key));
    setIsLoggedIn(false); setUserName(''); navigate('/');
  };
  return <nav className="gift-nav"><div className="container d-flex align-items-center justify-content-between flex-wrap gap-3">
    <Link className="navbar-brand" to="/">GiftLink</Link>
    <div className="nav-links"><Link to="/">Home</Link><Link to="/app">Gifts</Link><Link to="/app/search">Search</Link>
      {isLoggedIn ? <><Link to="/app/profile">{userName || 'Profile'}</Link><button className="btn btn-outline-secondary btn-sm" onClick={logout}>Log out</button></> :
        <><Link to="/app/login">Log in</Link><Link to="/app/register" className="btn gift-primary text-white">Register</Link></>}
    </div></div></nav>;
}
