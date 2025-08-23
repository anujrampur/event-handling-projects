import { useState } from 'react'

import './App.css'

function App() {
  const [reactions, setReactions] = useState({like : 0, love : 0, laugh : 0});
  const handleClick = (type) => {
    setReactions({ ...reactions, [type]: reactions[type] +1})
  };

  return (
    <>
      <div className='container'>
        <h2>😀 Emoji Reactions</h2>
        <button onClick={() => handleClick("like")}>👍{reactions.like}</button>
        <button onClick={() => handleClick("love")}>❤️{reactions.love}</button>
        <button onClick={() => handleClick("laugh")}>😂{reactions.laugh}</button>
        
      </div>
      
      
    </>
  );
}

export default App
