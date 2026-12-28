import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import MainPage from './components/MainPage/MainPage';
import Navbar from './components/Navbar/Navbar';
import RegisterPage from './components/RegisterPage/RegisterPage';
import LoginPage from './components/LoginPage/LoginPage';
import Profile from './components/Profile/Profile';
import DetailsPage from './components/DetailsPage/DetailsPage';
import SearchPage from './components/SearchPage/SearchPage';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import './GiftLink.css';

function LandingPage() {
  return <main className="gift-landing"><div className="landing-copy">
    <span className="landing-kicker">Give a second life to good things.</span>
    <h1>GiftLink</h1>
    <p>Share useful items with your community, discover something you need, and give gifts a new home.</p>
    <Link className="btn gift-primary btn-lg" to="/app">Get Started</Link>
  </div><div className="landing-photo"><img src="/images/side-table.jpeg" alt="A pre-loved side table ready for a new home" /></div></main>;
}
function App() {
  return <><Navbar/><Routes>
    <Route path="/" element={<LandingPage/>}/>
    <Route path="/app" element={<MainPage/>}/>
    <Route path="/app/register" element={<RegisterPage/>}/>
    <Route path="/app/login" element={<LoginPage/>}/>
    <Route path="/app/profile" element={<Profile/>}/>
    <Route path="/app/search" element={<SearchPage/>}/>
    <Route path="/app/details/:productId" element={<DetailsPage/>}/>
    <Route path="*" element={<main className="container py-5"><h1>Page not found</h1><Link to="/">Return home</Link></main>}/>
  </Routes></>;
}
export default App;
