import React,{useState} from "react";

function App() {
  const [count,setCount] = useState(100);
  
  return (
    <div style={{textAlign : 'center',marginTop : '50px'}}>
      <h1>Counter App</h1>
      <h2>
        {count}
      </h2>
      <button onClick={() => setCount(count+1)}>Increase</button>
      <button onClick={() => setCount(count - 1)} style={{ marginLeft: '10px' }}>Decrease</button>
      <button onClick={() => setCount(0)} style={{ marginLeft: '10px' }}>Reset</button>
      <button onClick={() => setCount(count*2)} style={{ marginLeft: '10px' }}>Double</button>


    </div>
  );
}
export default App;
