import { useState } from 'react'

import './App.css'

function App() {
  const [showSecret, setShowSecret] = useState(false);
  const toggleSecret = () => {
    setShowSecret(prev => !prev);
  };

  return (
    <>
      <div className='secret-container'>
        <h1>🔐 Secret Message</h1>
        <button onClick={toggleSecret} className='toggle-btn'>
          {showSecret ? "Hide Secret 🔒" : "Reveal Secret 🔓"}
        </button>
        {showSecret && (
          <p className='secret-text'>
            🎅 The secret is: "Believe in yourself. You are more powerful than you think."
          </p>
        )}
        
        
      </div>
      
         
    </>
  );
}

export default App
