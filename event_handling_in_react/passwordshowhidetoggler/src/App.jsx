import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);

  return (
    <>
      <div className='container'>
        <h2>🔒Password Field</h2>
        <input 
          type=  {visible ? 'text' : 'password'}
          placeholder='Enter password'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          />
          <button onClick={() => setVisible(!visible)}>
            {visible ? '🙈Hide' :'👀Show'}
          </button>
        
      </div>
      
      
    </>
  );
}

export default App
