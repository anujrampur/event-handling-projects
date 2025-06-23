import React, { useState } from "react";

function App() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  const updateTime = () => {
    setTime(new Date().toLocaleTimeString);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Digital Clock</h1>
      <h2>{time}</h2>
      <button onClick={updateTime} >Refresh Time</button>
    </div>
  );
}

export default App;
