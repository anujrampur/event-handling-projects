import { useState } from 'react';

function App() {
  const [message, setMessage] = useState("Welcome!");

  const toggleMessage = () => {
    setMessage(prev => prev === "Welcome!" ? "Goodbye!" : "Welcome!");
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      flexDirection: 'column',
      //border:'2px solid black',
      width: '100vw',  // or any fixed width
      backgroundColor:'#f0f0f0',
    }}>
      <h1>{message}</h1>
      <button 
        onClick={toggleMessage} 
        style={{ backgroundColor: 'red', padding: '10px 20px', fontSize: '16px' }}
      >
        Toggle
      </button>
    </div>
  );
}

export default App;
