import { useState } from 'react'

import './App.css'

function App() {
  const [liked, setLiked] = useState(false);

  return (
    <>
      <div className='container'>
        <img src="https://picsum.photos/300" alt="Random" />
        <button onClick={() => setLiked(!liked)}>
          {liked ? '❤️Liked' : '🤍Like'}
        </button>
        
      </div>
      
      
    </>
  );
}

export default App
