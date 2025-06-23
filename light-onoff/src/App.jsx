import React, { useState } from 'react';

function App() {
  const [isOn,setIsOn] = useState(false);
  return (
    <div style={{textAlign:'center',marginTop:'50px'}}>
      <h1>Light Switch</h1>
      <div 
        style={{
          height:'100px',
          width:'100px',
          margin:'20px auto',
          backgroundColor:isOn ? 'yellow' : 'grey',
          borderRadius:'50%'

      }}
      ></div>
        
      
      <button onClick={ () => setIsOn(!isOn)}>
        Turn {isOn ? 'Off' :'On'}
      </button>

    </div>
  );
}

export default App;




