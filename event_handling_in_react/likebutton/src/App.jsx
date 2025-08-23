import { useState } from 'react'

import './App.css'

function App() {
  const [liked, setLiked] = useState(false);

  return (
    <>
      <div className='container'>
        <h1>❤️ Like Button</h1>
        <button className={liked ? "liked" : "unliked"} onClick={() => setLiked(!liked)}>
          {liked ? "💔 Unlike" : "❤️ Like"}

        </button>
        
      </div>
      
          
    </>
  );
}

export default App
