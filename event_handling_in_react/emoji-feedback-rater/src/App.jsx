import { useState } from 'react'

import './App.css'

function App() {
  const [feedback, setFeedback] = useState('');
  const handleFeedback = (emoji) => {
    setFeedback(`You selected: ${emoji}`);
  };

  return (
    <>
      <div className='emoji-container'>
        <h1>How Was your experience?</h1>
        <div className='emoji-buttons'>
          <button onClick={() => handleFeedback('🙂')}>🙂</button>
          <button onClick={() => handleFeedback('😊')}>😊</button>
          <button onClick={() => handleFeedback('😫')}>😫</button>
        </div>
        {feedback && <p className='feedback-message'>{feedback}</p>}
        
      </div>
      
      
          
    </>
  );
}

export default App
