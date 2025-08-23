import { useState } from 'react'

import './App.css'

function App() {
  const [text, setText] = useState("");

  return (
    <>
      <div className='container'>
        <h1>🖋️ Live Preview</h1>
        <input 
          type="text" 
          placeholder='Type Something...'
          value={text}
          onChange={(e) => setText(e.target.value)}
          />
          <p className='preview'>Preview: {text}</p>
        
      </div>
      
          
      

    </>
  );
}
export default App
