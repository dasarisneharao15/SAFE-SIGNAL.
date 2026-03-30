import React, { useState } from 'react';

const generateKrishnaCode = (name) => {
  const suffix = Math.floor(Math.random() * 900 + 100);
  return `${name}_Krishna${suffix}`;
};

const Login = ({ user, setUser, onNext }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const handleLogin = () => {
    const codeName = generateKrishnaCode(name);
    setUser({...user, name, phone, codeName});
    onNext();
  };

  return (
    <div style={{display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center', height:'100vh'}}>
      <h2>Login</h2>
      <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} style={{margin:'10px', padding:'10px'}} />
      <input placeholder="Phone Number" value={phone} onChange={e=>setPhone(e.target.value)} style={{margin:'10px', padding:'10px'}} />
      <button onClick={handleLogin} style={{padding:'10px 20px', marginTop:'10px'}}>Next</button>
    </div>
  );
};

export default Login;