import { useState } from 'react';


function App() {
  const [timeLeft, setTimeLeft] = useState(10);
  const countdown = () => {
    if (timeLeft > 0) {
      setTimeLeft(prev => prev-1);
    }
  };

  return (
    <>
      <div style={{textAlign:'center',marginTop:'50px'}}>
        <h1>Countdown Timer</h1> 
        <h2>{timeLeft} seconds left</h2>
        <button onClick={countdown} disabled = {timeLeft === 0}>Decrease</button>

      </div>
        
    </>
  );
}

export default App
