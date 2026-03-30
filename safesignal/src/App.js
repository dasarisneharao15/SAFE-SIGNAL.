import React, { useState } from 'react';
import SplashScreen from './components/SplashScreen';
import WelcomeScreen from './components/WelcomeScreen';
import LanguageSelection from './components/LanguageSelection';
import Login from './components/Login';
import SecretCode from './components/SecretCode';
import UserDetails from './components/UserDetails';
import HomePage from './components/HomePage';

function App() {
  const [step, setStep] = useState('splash'); // splash, welcome, language, login, code, details, home
  const [user, setUser] = useState({
    name: '',
    phone: '',
    codeName: '',
    email: '',
    age: '',
    city: '',
    state: '',
    language: 'English'
  });

  return (
    <div className="App">
      {step === 'splash' && <SplashScreen onComplete={() => setStep('welcome')} />}
      {step === 'welcome' && <WelcomeScreen onGetStarted={() => setStep('language')} />}
      {step === 'language' && <LanguageSelection user={user} setUser={setUser} onNext={() => setStep('login')} />}
      {step === 'login' && <Login user={user} setUser={setUser} onNext={() => setStep('code')} />}
      {step === 'code' && <SecretCode user={user} onNext={() => setStep('details')} />}
      {step === 'details' && <UserDetails user={user} setUser={setUser} onNext={() => setStep('home')} />}
      {step === 'home' && <HomePage user={user} />}
    </div>
  );
}

export default App;