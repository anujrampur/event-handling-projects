import { useState } from 'react'


function App() {
  const [number, setNumber] = useState(0);
  const generateRandom = () => {
    const randomNum = Math.floor(Math.random()*100)+1;
    setNumber(randomNum);
  };

  return (
    <>
      <div style={{textAlign:'center',marginTop:'50px',width:'100vw'}}>
        <h1>Random Number Generator</h1>
        <h2>{number}</h2>
        <button onClick={generateRandom} style={{backgroundColor:'black',color:'yellow'}}>Generate</button>
        
      </div>
      
    </>
  );
}

export default App
