import React, {useState} from 'react';
export default function Login(){ const [email,setEmail]=useState(''),[pwd,setPwd]=useState('');
  return (<div style={{maxWidth:420,margin:'24px auto',padding:20,background:'#fff',borderRadius:8}}>
    <h2>Login</h2>
    <label>Email<input value={email} onChange={e=>setEmail(e.target.value)} style={{width:'100%',padding:8,marginTop:8}}/></label>
    <label style={{display:'block',marginTop:12}}>Password<input type='password' value={pwd} onChange={e=>setPwd(e.target.value)} style={{width:'100%',padding:8}}/></label>
    <button style={{marginTop:12,padding:'8px 14px',background:'#111',color:'#fff',borderRadius:6}}>Sign in</button>
    <div style={{marginTop:12}}><small>Demo login doesn't connect to backend.</small></div>
  </div>) }