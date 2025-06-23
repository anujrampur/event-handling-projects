import React, {useState} from "react";

function App(){
  const [likes,setLikes] = useState(0);

  return (
    <div style={{textAlign:'center',marginTop:'%0px'}}>
       <h1>Like Button</h1>
       <h2>{likes} Likes</h2>
       <button onClick={() => setLikes(likes+1)}>Like 👍</button>
    </div>
  );
}
export default App;
