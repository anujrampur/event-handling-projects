import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0);
  const increase = () => {
    if (count<10) {
      setCount(count+1);
    }
  };
  const decrease = () => {
    if (count>0) {
      setCount(count-1);
    }
  };

  return (
    <>
    <div style={{textAlign:'center',marginTop:'50px'}}>
      <h1>Bounded Counter</h1>
      <h2>{count}</h2> 
      <button onClick={increase}>Increase</button>
      <button onClick={decrease} style={{marginLeft:'10px'}}>Decrease</button>   
      </div>
      
    </>
  );
}

export default App
