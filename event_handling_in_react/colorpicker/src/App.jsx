import { useState } from 'react'

import './App.css'

function App() {
  const [color, setColor] = useState('#3498db');

  return (
    <>
      <div className='container' style={{backgroundColor: color}}>
        <h2>Pick a Color</h2>
        <input 
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
        />
        <p>Selected Color: {color}</p>
        
        
      </div>
      
    </>
  );
}

export default App
