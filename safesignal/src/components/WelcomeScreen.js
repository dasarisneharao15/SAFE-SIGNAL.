import React from 'react';

const WelcomeScreen = ({ onGetStarted }) => {
  return (
    <div style={{ display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center', height:'100vh', padding:'20px', backgroundColor:'#fff' }}>
      <h1 style={{ fontSize:'36px', marginBottom:'10px' }}>Welcome to SafeSignal</h1>
      <p style={{ fontSize:'16px', textAlign:'center', marginBottom:'40px' }}>
        Your personal safety companion. Detect numbers, emails, messages and stay safe!
      </p>
      <button 
        onClick={onGetStarted} 
        style={{
          position:'absolute',
          bottom:'40px',
          right:'40px',
          padding:'15px 25px',
          fontSize:'16px',
          backgroundColor:'#4CAF50',
          color:'#fff',
          border:'none',
          borderRadius:'10px',
          cursor:'pointer'
        }}
      >Get Started</button>
    </div>
  );
};

export default WelcomeScreen;