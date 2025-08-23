import { useState } from 'react'

import './App.css'

function App() {
  const [text, setText] = useState('');

  return (
    <>
      <div className='container'>
        <h2>Typing Speed Tester</h2>
        <textarea 
          placeholder='Start typing....'
          value={text}
          onChange={(e) => setText(e.target.value)}
           />
          <p>Characters Typed: {text.length}</p> 
        
      
      </div>
      
    </>
  );
}

export default App
