import React, { useState } from 'react';

const SecretCode = ({ user, onNext }) => {
  const [code, setCode] = useState('');

  const handleProceed = () => {
    // For now, accept any code
    onNext();
  };

  return (
    <div style={{display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center', height:'100vh'}}>
      <h2>Enter Secret Code</h2>
      <input placeholder="Secret Code" value={code} onChange={e=>setCode(e.target.value)} style={{margin:'10px', padding:'10px'}} />
      <button onClick={handleProceed} style={{padding:'10px 20px'}}>Proceed</button>
    </div>
  );
};

export default SecretCode;