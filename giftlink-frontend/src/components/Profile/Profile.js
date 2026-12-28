import React,{useEffect,useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {urlConfig} from '../../config';
import {useAppContext} from '../../context/AuthContext';
export default function Profile(){
  const navigate=useNavigate();const {setUserName}=useAppContext();
  const [name,setName]=useState(sessionStorage.getItem('name')||'');const [email,setEmail]=useState(sessionStorage.getItem('email')||'');const [message,setMessage]=useState('');
  useEffect(()=>{const token=sessionStorage.getItem('auth-token');if(!token){navigate('/app/login');return;}
    fetch(urlConfig.backendUrl+'/api/auth/profile',{headers:{Authorization:'Bearer '+token}})
      .then(r=>{if(!r.ok)throw new Error('Please log in again');return r.json();}).then(data=>{setName(data.name);setEmail(data.email);}).catch(e=>setMessage(e.message));
  },[navigate]);
  async function submit(e){e.preventDefault();setMessage('');try{
    const r=await fetch(urlConfig.backendUrl+'/api/auth/update',{method:'PUT',headers:{'Content-Type':'application/json','Authorization':'Bearer '+sessionStorage.getItem('auth-token')},body:JSON.stringify({name})});
    const data=await r.json();if(!r.ok)throw new Error(data.error||'Unable to update profile');
    sessionStorage.setItem('name',data.user.name);setUserName(data.user.name);setMessage('Profile updated.');
  }catch(err){setMessage(err.message);}}
  return <main className="gift-auth"><h1>My profile</h1><form onSubmit={submit}><label htmlFor="profile-email">Email</label><input className="form-control" id="profile-email" type="email" value={email} disabled/>
  <label htmlFor="profile-name">Name</label><input className="form-control" id="profile-name" value={name} required maxLength={100} onChange={e=>setName(e.target.value)}/>
  <button className="btn gift-primary">Save changes</button></form>{message&&<p role="status" className="mt-3">{message}</p>}</main>;
}
