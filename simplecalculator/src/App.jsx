import { useState } from 'react';


function App() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(0);
  const add = ()=> {
    setResult(Number(num1)+ Number(num2));
  };

  return (
    <>
      <div style={{textAlign:'center',marginTop:'50px'}}>
        <h1>Simple Addition Calculator</h1>
        <input type="number" value={num1} onChange={(e) => setNum1(e.target.value)} /> +
        <input type="number" value={num2} onChange={(e) => setNum2(e.target.value)} />
        <div>
          <button onClick={add}>Add</button>
        </div>
        <h2>Result: {result}</h2>
      </div>
    </>
  );
}

export default App;
