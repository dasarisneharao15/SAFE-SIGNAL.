import React, { useEffect } from 'react';

const SplashScreen = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => onComplete(), 2000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div style={{ display:'flex', justifyContent:'center', alignItems:'center', height:'100vh', backgroundColor:'#f7f7f7' }}>
      <img src="/images/logo.png" alt="SafeSignal Logo" style={{ width:'200px', height:'200px' }} />
    </div>
  );
};

export default SplashScreen;