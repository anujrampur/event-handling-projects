import { useState } from 'react'

import './App.css'

function App() {
  const [text, setText] = useState("");

  return (
    <>
      <div className='container'>
        <h1>🔢 Character Counter</h1>
        <input 
        type="text" 
        placeholder='Start Typing...'
        value={text}
        onChange={(e) => setText(e.target.value)}
          />
        <p className='count'>Characters: {text.length}</p>
        
          
      </div>
      
      
    </>
  );
}

export default App
