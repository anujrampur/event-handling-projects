import { useState } from 'react'

import './App.css'

function App() {
  const [isLight, setIsLight] = useState(true);
  const toggleLight = () => setIsLight(prev => !prev);

  return (
    <>
      <div className={isLight ? 'light-mode' : 'dark-mode'}>
        <h1>{isLight ? "🔆 Light Mode" : "🌙 Dark Mode"}</h1>
        <button onClick={toggleLight}>
          {isLight ? "Switch to Dark" : "Switch to Light"}
        </button>
        
      
      </div>
      
    </>
  );
}

export default App
