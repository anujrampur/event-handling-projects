import { useState } from 'react'

import './App.css'

function App() {
  const [text, setText] = useState("");
  const limit = 50;

  return (
    <>
      <div className='container'>
        <h2>Character Counter</h2>
        <textarea 
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={limit}
          placeholder='Write something....'
         />
         <p>{limit - text.length} characters left</p>
        
      </div>
      
      
    </>
  );
}

export default App
