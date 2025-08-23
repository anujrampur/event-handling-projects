import { useState } from 'react'

import './App.css'

function App() {
  const [dark, setDark] = useState(false)

  return (
    <>
      <div className= {dark ? "dark container" : "container"}>
        <h2>{dark ? "🌙 Dark Mode" : "☀️ Light Mode"}</h2>
        <button onClick={() => setDark(!dark)}>
          Toggle {dark ? "Light" : "Dark"}
        </button>
        
      </div>
      
      
    </>
  );
}

export default App
