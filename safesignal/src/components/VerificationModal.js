import React, { useState } from 'react';

const VerificationModal = ({ data, user, onClose }) => {
  const [input,setInput] = useState('');
  const [result,setResult] = useState(null);

  const handleCheck = () => {
    // Simulated API result
    const isScam = input.includes('999'); // fake scam simulation
    setResult({ isScam, details: isScam ? 'This looks like a scam!' : 'Safe!' });
  };

  return (
    <div style={{position:'fixed', top:0,left:0,width:'100%',height:'100%',backgroundColor:'rgba(0,0,0,0.6)', display:'flex', justifyContent:'center', alignItems:'center'}}>
      <div style={{backgroundColor:'#fff', padding:'20px', borderRadius:'10px', textAlign:'center', width:'80%', maxWidth:'400px'}}>
        <h3>{data.type} Verification</h3>
        <input placeholder={`Enter ${data.type}`} value={input} onChange={e=>setInput(e.target.value)} style={{margin:'10px', padding:'10px', width:'80%'}} />
        <button onClick={handleCheck} style={{margin:'10px', padding:'10px 20px'}}>Check</button>
        {result && <div>
          <p>{result.isScam ? '⚠️ Scam Detected!' : '✅ Safe'}</p>
          {result.isScam && <button style={{padding:'10px 20px'}}>Block Number</button>}
        </div>}
        <button onClick={onClose} style={{marginTop:'10px', padding:'10px 20px'}}>Close</button>
      </div>
    </div>
  );
};

export default VerificationModal;