import { useState } from 'react'

import './App.css'

function App() {
  const [size, setSize] = useState(16);

  return (
    <>
      <div className='container'>
        <h2 style={{fontSize: `${size}px`}}>Resize This Text</h2>
        <div className='buttons'>
          <button onClick={() => setSize(size+2)}>Increase</button>
          <button onClick={() => setSize(size-2)}>Decrease</button>
          <button onClick={() => setSize(16)}>Reset</button>




        </div>
        
      
        
      </div>
      
    </>
  );
}

export default App
