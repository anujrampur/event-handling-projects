import { useState } from 'react'

import './App.css'

function App() {
  const [light, setLight] = useState('red');
  const nextLight = () => {
    if (light === 'red') setLight('yellow');
    else if (light === 'yellow') setLight('green');
    else setLight('red')
  };

  return (
    <>
      <div className='traffic-container'>
        <div className={`light ${light === 'red' ? 'active red' : ''}`}></div>
        <div className={`light ${light === 'yellow' ? 'active yellow' : ''}`}></div>
        <div className={`light ${light === 'green' ? 'active green' : ''}`}></div>
        <button onClick={nextLight}>Change Light</button>
        
        
      </div>
      
    </>
  )
}

export default App
