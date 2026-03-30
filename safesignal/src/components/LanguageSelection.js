import React from 'react';

const LanguageSelection = ({ user, setUser, onNext }) => {
  const languages = ['English','Hindi','Kannada','Tamil','Telugu'];

  return (
    <div style={{display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center', height:'100vh'}}>
      <h2>Select Language</h2>
      {languages.map(lang => (
        <button key={lang} style={{margin:'10px', padding:'10px 20px'}} 
          onClick={() => { setUser({...user, language:lang}); onNext(); }}>
          {lang}
        </button>
      ))}
    </div>
  );
};

export default LanguageSelection;