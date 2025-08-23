import { useState } from 'react'

import './App.css'
const jokes = [
    "Why dont scientists trust atoms? Because they make up everything!",
    "Why did the math book lokk sad? Because it had too many problems.",
    "Why dont programmers like nature? Too many bugs.",
    "How do you organize a space party? You planet",


  ];

function App() {

  const [joke,setJoke] = useState('');
  const handleJoke = () => {
    const randomIndex = Math.floor(Math.random()*jokes.length);
    setJoke(jokes[randomIndex])
  };
  

  return (
    <>
      <div className='joke-box'>
        <h2>Get a Random Joke</h2>
        <button onClick={handleJoke}>Tell me a joke</button>
        {joke && <p className='joke'>{joke}</p>}
      </div>
        
      
    </>
  );
}

export default App
