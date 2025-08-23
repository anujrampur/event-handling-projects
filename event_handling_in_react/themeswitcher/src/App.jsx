import { useState } from 'react'

import './App.css'

function App() {
  const [dark, setdark] = useState(false);

  return (
    <>
      <div className= {dark ? "container dark" : "container light"}>
        <h1>🟤 Theme Switcher</h1>
        <button onClick={() => setdark(!dark)}>
          Switch to {dark ? "🌞 Light" : "🌙 Dark"} 

        </button>
        
      </div>
      
          
    </>
  );
}

export default App
