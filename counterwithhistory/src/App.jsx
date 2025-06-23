import { useState } from 'react';


function App() {
  const [count, setCount] = useState(0);
  const [history,setHistory] = useState([]);

  const increase = () => {
    setCount(prev => {
      const newCount = prev + 1;
      setHistory(historyPrev => [...historyPrev, newCount]);
      return newCount;
    });
  };


  return (
    <>
      <div style={{textAlign:'center',marginTop:'50px'}}>
        <h1>Counter With History</h1>
        <h2>{count}</h2>
        <button onClick={increase}>Increase</button>
        <h3>History:</h3>
        <ul>
          {history.map((val,index) =>(
            <li key={index}>{val}</li>
          ))}
        </ul>

      </div>
    </>
  );
}

export default App;
