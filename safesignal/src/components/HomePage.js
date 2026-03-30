import React, { useState } from 'react';
import VerificationModal from './VerificationModal';
import FearFlowModal from './FearFlowModal';
import Rating from './Rating';

const HomePage = ({ user }) => {
  const [modalData,setModalData] = useState(null);
  const [fearModal,setFearModal] = useState(false);
  const [ratingModal,setRatingModal] = useState(false);

  const handleClick = (type) => {
    setModalData({ type });
  };

  const handleFear = () => setFearModal(true);

  const handleRating = () => setRatingModal(true);

  return (
    <div style={{padding:'20px'}}>
      <div style={{marginBottom:'20px'}}>
        <h2>Hey {user.name}!</h2>
        <p style={{fontSize:'14px'}}>(just choose the below options and we will help you clear it out)</p>
      </div>
      <div style={{display:'flex', gap:'10px', flexWrap:'wrap'}}>
        {['Phone Number','Email','Message','Links','Other'].map(btn => (
          <button key={btn} onClick={()=>handleClick(btn)} style={{padding:'15px 25px', borderRadius:'10px', cursor:'pointer'}}>{btn}</button>
        ))}
      </div>
      <div style={{marginTop:'20px'}}>
        <button onClick={handleFear} style={{padding:'10px 20px'}}>Are you afraid?</button>
        <button onClick={handleRating} style={{marginLeft:'10px', padding:'10px 20px'}}>Rate your experience</button>
      </div>
      {modalData && <VerificationModal data={modalData} user={user} onClose={()=>setModalData(null)} />}
      {fearModal && <FearFlowModal onClose={()=>setFearModal(false)} />}
      {ratingModal && <Rating onClose={()=>setRatingModal(false)} />}
    </div>
  );
};

export default HomePage;