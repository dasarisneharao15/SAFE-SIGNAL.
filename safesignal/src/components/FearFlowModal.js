import React, { useState } from 'react';

const FearFlowModal = ({ onClose }) => {
  const [step,setStep] = useState(1);

  const nextStep = () => setStep(step+1);

  return (
    <div style={{position:'fixed', top:0,left:0,width:'100%',height:'100%',backgroundColor:'rgba(0,0,0,0.6)', display:'flex', justifyContent:'center', alignItems:'center'}}>
      <div style={{backgroundColor:'#fff', padding:'20px', borderRadius:'10px', textAlign:'center', width:'80%', maxWidth:'400px'}}>
        {step===1 && <>
          <p>Are you afraid?</p>
          <button onClick={nextStep} style={{marginRight:'10px'}}>Yes</button>
          <button onClick={()=>{alert("You are very brave! Nice to meet you."); onClose();}}>No</button>
        </>}
        {step===2 && <>
          <p>Did you answer the call?</p>
          <button onClick={nextStep}>Yes</button>
        </>}
        {step===3 && <>
          <p>Don't worry! Everything will be alright.</p>
          <img src="/images/shinchan_dont_worry.png" alt="Shinchan" style={{width:'150px', margin:'20px 0'}} />
          <button onClick={onClose}>Close</button>
        </>}
      </div>
    </div>
  );
};

export default FearFlowModal;