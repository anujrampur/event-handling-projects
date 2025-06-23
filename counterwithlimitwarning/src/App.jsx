import { useState } from 'react';


function App() {
  const [clicks, setClicks] = useState(0);
  const limit = 5;

  return (
    <>
    <div style={{textAlign:'center',marginTop:'50px'}}>
      <h1>Click Limit Counter</h1>
      <h2>{clicks}</h2>
      <button
        onClick={() => setClicks(prev => prev+1)}
        disabled={clicks >= limit}>
          Click Me
        </button>
        {clicks >= limit && <p style={{color:'red'}}>Limit Reached</p>}

    </div>
      
    </>
  );
}

export default App;
