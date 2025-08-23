import { useState } from 'react'

import './App.css'

function App() {
  const [mood, setMood] = useState('');


  return (
    <>
      <div className='container'>
        <h2>How are you feeling?</h2>
        <div className='buttons'>
          <button onClick={() => setMood('😊 Happy')}>Happy</button>
          <button onClick={() => setMood('🥲 Sad')}>Sad</button>
          <button onClick={() => setMood('😠 Angry')}>Angry</button>
          <button onClick={() => setMood('😲Surprised')}>Surprised</button>

        </div>
        {mood && <p className='mood-display'>You are feeling:{mood}</p>}
        
        
      </div>
      
    </>
  );
}

export default App
