import { useState } from 'react';

function App() {
  const moods = ["🙂", "😄", "😅", "😆", "🤣", "😂", "🙃", "😉", "😊", "😇", "😎","🤓", "🧐", "🥳"];

  const [mood, setMood] = useState("🙂");
  const changeMood = () => {
    const random = moods[Math.floor(Math.random()*moods.length)];
    setMood(random);
  }

  return (
    <>
      <div style={{textAlign:'center',marginTop:'50px',fontSize:'50px'}}>
        <h1>Mood Switcher</h1>
        <div style={{fontSize:'150px'}}>{mood}</div>
        <button onClick={changeMood} style={{marginTop:'20px'}}>Change Mood</button>
      </div>
    </>
  );
}

export default App
