import { useState } from 'react'

import './App.css'

function App() {
  const [dice, setDice] = useState(1);
  const rollDice = () => {
    setDice(Math.floor(Math.random()*6 +1))
  }

  return (
    <>
      <div className='container'>
        <h2>🎲 Dice Roller</h2>
        <p className='dice'>{dice}</p>
        <button onClick={rollDice}>Roll</button>
        
      </div>
      
      
      
    </>
  );
}

export default App
