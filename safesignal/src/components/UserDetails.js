import React, { useState } from 'react';

const UserDetails = ({ user, setUser, onNext }) => {
  const [email,setEmail] = useState('');
  const [age,setAge] = useState('');
  const [city,setCity] = useState('');
  const [state,setState] = useState('');
  const [ref,setRef] = useState('');

  const handleNext = () => {
    setUser({...user,email,age,city,state});
    onNext();
  };

  return (
    <div style={{display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center', height:'100vh'}}>
      <h2>User Details</h2>
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} style={{margin:'5px', padding:'10px'}} />
      <input placeholder="Age" value={age} onChange={e=>setAge(e.target.value)} style={{margin:'5px', padding:'10px'}} />
      <input placeholder="City" value={city} onChange={e=>setCity(e.target.value)} style={{margin:'5px', padding:'10px'}} />
      <input placeholder="State" value={state} onChange={e=>setState(e.target.value)} style={{margin:'5px', padding:'10px'}} />
      <input placeholder="How did you hear about us?" value={ref} onChange={e=>setRef(e.target.value)} style={{margin:'5px', padding:'10px'}} />
      <button onClick={handleNext} style={{marginTop:'10px', padding:'10px 20px'}}>Next</button>
    </div>
  );
};

export default UserDetails;