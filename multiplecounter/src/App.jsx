import { useState } from 'react';


function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div style={{textAlign:'center',marginTop:'50px',width:'100vw',backgroundColor:'grey',height:'100vh'}}>
        <h1>Multi-Step Counter</h1>
        <h2>{count}</h2>
        <button onClick={() => setCount(count+5)}>+5</button>
        <button onClick={() => setCount(count+10)} style={{marginLeft:'10px'}}>+10</button>
        <button onClick={() => setCount(0)} style={{marginLeft:'10px'}}>Reset</button>

      </div>
    </>
  );
}

export default App
