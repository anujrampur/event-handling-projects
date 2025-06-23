import { useState } from 'react'


function App() {
  const [player1, setPlayer1] = useState(0);
  const [player2, setPlayer2] = useState(0);
  
  

  return (
    <>
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      flexDirection: 'column',
      //border:'2px solid black',
      width: '100vw',  // or any fixed width
      backgroundColor:'#f0f0f0',
      color:'red'
    }}>
      <h1>Score Keeper</h1>
      <div><h2>Player1: {player1}</h2>
      <button style={{color:'blue',backgroundColor:'black'}} onClick={() => setPlayer1(player1+1)}>Player 1 Score+1</button>
      </div>
      <div style={{marginTop:'20px',color:'red'}}>
        <h2>Player 2:{player2}</h2>
        <button onClick={() => setPlayer2(player2+1)}>Player 2 Score+1</button>
        
        

      </div>
      
        
      
    </div>
    </>
      
  );
}
export default App;




























































