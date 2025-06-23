import { useState } from 'react';

function App() {
  const [visible, setVisible] = useState(false);

  return (
    <>
    <div style={{textAlign:'center',marginTop:'50px',width:'100vw'}}>
      <h1>Password Visibility Toggle</h1>
      <input type={visible ? 'text' :'password'} placeholder='Enter Password' />
      <div>
        <input type="checkbox" onChange={() =>setVisible(!visible)} />
        show Password
      </div>
    </div>
    </>
    );
      
}

export default App;
