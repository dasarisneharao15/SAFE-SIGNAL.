import React, { useState } from 'react';

const Rating = ({ onClose }) => {
  const ratings = [
    {label:'Okay', img:'/images/shinchan_rating_okay.png'},
    {label:'Good', img:'/images/shinchan_rating_good.png'},
    {label:'Very Good', img:'/images/shinchan_rating_very_good.png'},
    {label:'Excellent', img:'/images/shinchan_rating_excellent.png'},
    {label:'Bad', img:'/images/shinchan_rating_bad.png'}
  ];

  const [selected,setSelected] = useState(null);

  const handleSubmit = () => {
    alert(`You rated: ${ratings[selected].label}`);
    onClose();
  };

  return (
    <div style={{position:'fixed', top:0,left:0,width:'100%',height:'100%',backgroundColor:'rgba(0,0,0,0.6)', display:'flex', justifyContent:'center', alignItems:'center'}}>
      <div style={{backgroundColor:'#fff', padding:'20px', borderRadius:'10px', textAlign:'center', width:'80%', maxWidth:'400px'}}>
        <p>Please rate your experience:</p>
        <div style={{display:'flex', justifyContent:'space-around', margin:'20px 0'}}>
          {ratings.map((r,idx)=>(
            <img key={idx} src={r.img} alt={r.label} style={{width:'60px', cursor:'pointer', border:selected===idx?'2px solid #4CAF50':'2px solid transparent', borderRadius:'10px'}}
              onClick={()=>setSelected(idx)} />
          ))}
        </div>
        <button onClick={handleSubmit} disabled={selected===null} style={{padding:'10px 20px'}}>Submit</button>
      </div>
    </div>
  );
};

export default Rating;