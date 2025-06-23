import { useState } from 'react';

function App() {
  const [text, setText] = useState("");

  return (
    <>
      <div style={{textAlign:'center',marginTop:'50px'}}>
        <h1>Character Counter</h1>
        <textarea value={text} onChange={(e) => setText(e.target.value)} rows='5' cols='30' />
          <h2>Characters:{text.length}</h2>

      </div>
    </>
  )
}

export default App
