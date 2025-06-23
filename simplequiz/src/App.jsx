import { useState } from 'react';


function App() {
  const [result, setResult] = useState("");
  const handleAnswer = (isCorrect) => {
    setResult(isCorrect ? "Correct ✅" : 'Wrong ❌');
  };

  return (
    <>
      <div style={{textAlign:'center', marginTop:'50px'}}>
        <h1>Simple Quiz</h1>
        <p>What is 2 + 2 ?</p>
        <button onClick={() => handleAnswer(false)}>3</button>
        <button onClick={() => handleAnswer(true)} style={{marginLeft:'10px'}}>4</button>
        <h2>{result}</h2>

      </div>
    </>
  );
}

export default App;
