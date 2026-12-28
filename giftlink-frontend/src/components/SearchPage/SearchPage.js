import React,{useEffect,useState} from 'react';
import {urlConfig} from '../../config';
import { GiftCard } from '../MainPage/MainPage';
export default function SearchPage(){
  const [filters,setFilters]=useState({name:'',category:'',condition:'',age_years:''});
  const [results,setResults]=useState([]); const [error,setError]=useState('');const [loading,setLoading]=useState(false);
  useEffect(()=>{fetch(urlConfig.backendUrl+'/api/gifts').then(r=>{if(!r.ok)throw new Error('Unable to load gifts');return r.json();}).then(setResults).catch(e=>setError(e.message));},[]);
  const change=e=>setFilters({...filters,[e.target.name]:e.target.value});
  async function search(e){e.preventDefault();setLoading(true);setError('');try{
    const query=new URLSearchParams(Object.entries(filters).filter(([,v])=>v!==''));
    const r=await fetch(urlConfig.backendUrl+'/api/search?'+query.toString());if(!r.ok)throw new Error('Search failed');setResults(await r.json());
  }catch(err){setError(err.message);}finally{setLoading(false);}}
  return <main className="container py-5"><h1>Find a gift</h1><form onSubmit={search} className="row g-3 my-4">
  <div className="col-md-3"><label htmlFor="search-name">Name</label><input className="form-control" id="search-name" name="name" value={filters.name} onChange={change}/></div>
  <div className="col-md-3"><label htmlFor="search-category">Category</label><select className="form-select" id="search-category" name="category" value={filters.category} onChange={change}><option value="">All categories</option>{['Kitchen','Office','Living','Bedroom','Office Furniture','Living Room'].map(v=><option key={v}>{v}</option>)}</select></div>
  <div className="col-md-3"><label htmlFor="search-condition">Condition</label><select className="form-select" id="search-condition" name="condition" value={filters.condition} onChange={change}><option value="">Any condition</option>{['New','Like New','Older'].map(v=><option key={v}>{v}</option>)}</select></div>
  <div className="col-md-3"><label htmlFor="search-age">Maximum age (years)</label><input className="form-control" type="number" min="0" step="0.1" id="search-age" name="age_years" value={filters.age_years} onChange={change}/></div>
  <div><button className="btn gift-primary" disabled={loading}>{loading?'Searching…':'Search'}</button></div></form>
  {error&&<p role="alert">{error}</p>}{!loading&&!error&&!results.length&&<p>No matching gifts found.</p>}
  <div className="row g-4">{results.map(gift=><div className="col-sm-6 col-lg-4" key={gift.id}><GiftCard gift={gift}/></div>)}</div></main>;
}
