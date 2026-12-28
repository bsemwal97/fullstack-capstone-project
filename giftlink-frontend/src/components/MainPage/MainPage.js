import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { urlConfig } from '../../config';
export function GiftCard({gift}) {
  return <article className="card gift-card">
    {gift.image ? <img className="card-img-top" src={gift.image} alt={gift.name}/> : <div className="image-missing">No image available</div>}
    <div className="card-body d-flex flex-column"><h2 className="h5">{gift.name}</h2>
      <p>{gift.category} · {gift.condition}</p><p className="text-muted small">Added {new Date(gift.date_added * 1000).toLocaleDateString()}</p>
      <Link to={'/app/details/'+encodeURIComponent(gift.id)} className="btn gift-primary mt-auto">View details</Link>
    </div></article>;
}
export default function MainPage() {
  const [gifts, setGifts] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    fetch(urlConfig.backendUrl + '/api/gifts').then(r=>{if(!r.ok) throw new Error('Unable to load gifts'); return r.json();})
      .then(data=>{if(active) setGifts(data);}).catch(err=>{if(active) setError(err.message);}).finally(()=>{if(active) setLoading(false);});
    return ()=>{active=false;};
  }, []);
  return <main className="container py-5"><div className="d-flex justify-content-between align-items-center mb-4"><h1>Available gifts</h1><Link to="/app/search" className="btn btn-outline-secondary">Search gifts</Link></div>
    {loading && <p>Loading gifts…</p>}{error && <p role="alert">{error}</p>}
    {!loading && !error && !gifts.length && <p>No gifts available.</p>}
    <div className="row g-4">{gifts.map(gift=><div key={gift.id} className="col-sm-6 col-lg-4"><GiftCard gift={gift}/></div>)}</div></main>;
}
