import { useState } from 'react'
function App() {
  const [celsius, setCelcius] = useState(0);
  const handleChange = (e) => {
    setCelcius(e.target.value);
  };
  const fahrenheit = (celsius*9/5)+32;

  return (
    <div style={{textAlign:'center',marginTop:'50px'}}>
      <h1>Temprature Converter</h1>
      <input type='number' value={celsius} onChange={handleChange} />
      <h2>{celsius} °C = {fahrenheit.toFixed(2)} °F </h2>

    </div>
  );
}
export default App;