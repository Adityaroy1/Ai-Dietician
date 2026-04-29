import React, { useState } from 'react';
import StartView from './components/StartView';
import InputView from './components/InputView';
import ResultView from './components/ResultView';

export default function App() {
  const [view, setView] = useState('start');
  const [profile, setProfile] = useState(null);

  const handleSubmit = (data) => {
    setProfile(data);
    setView('result');
    window.scrollTo(0, 0);
  };

  return (
    <div className="app-container">
      {view === 'start' && (
        <StartView onStart={() => setView('input')} />
      )}
      {view === 'input' && (
        <InputView
          onHome={() => setView('start')}
          onSubmit={handleSubmit}
        />
      )}
      {view === 'result' && profile && (
        <ResultView
          profile={profile}
          onEdit={() => setView('input')}
        />
      )}
    </div>
  );
}
