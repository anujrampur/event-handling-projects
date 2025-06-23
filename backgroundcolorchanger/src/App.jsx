import { useState } from 'react';

function App() {
  const [color, setColor] = useState("white");

  const changeColor = () => {
    const colors = ["red","green","blue","yellow","orange","purple"];
    const randomColor = colors[Math.floor(Math.random()* colors.length)];
    setColor(randomColor);
  };

  return (
    <>
      <div style={{backgroundColor:color,height:'100vh',textAlign:'center',paddingTop:'50px',width:'100vw'}}>
        <h1>Background Color Changer</h1>
        <button onClick={changeColor}>Change Color</button>

      </div>
    </>
  );
}

export default App;
