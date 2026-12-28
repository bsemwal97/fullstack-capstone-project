import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { urlConfig } from '../../config';
export default function DetailsPage() {
  const { productId } = useParams();
  const [gift,setGift]=useState(null);const [error,setError]=useState('');
  useEffect(()=>{
    let active=true; setGift(null);setError('');
    window.scrollTo(0,0);
    fetch(urlConfig.backendUrl+'/api/gifts/'+encodeURIComponent(productId)).then(r=>{if(!r.ok)throw new Error('Gift not found');return r.json();})
      .then(data=>{if(active)setGift(data);}).catch(err=>{if(active)setError(err.message);});
    return ()=>{active=false;};
  },[productId]);
  return <main className="container py-5"><Link to="/app">Back to gifts</Link>
    {error ? <p role="alert">{error}</p> : !gift ? <p>Loading…</p> : <article className="row g-4 mt-3"><div className="col-md-6">{gift.image && <img className="gift-detail-img rounded" src={gift.image} alt={gift.name}/>}</div>
      <div className="col-md-6"><h1>{gift.name}</h1><p>{gift.description}</p><dl><dt>Category</dt><dd>{gift.category}</dd><dt>Condition</dt><dd>{gift.condition}</dd><dt>Date added</dt><dd>{new Date(gift.date_added*1000).toLocaleDateString()}</dd><dt>Age (years)</dt><dd>{gift.age_years}</dd></dl></div></article>}
  </main>;
}
