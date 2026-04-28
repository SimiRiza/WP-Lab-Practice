import { useState } from 'react'

import './App.css'

function App() {
  function Welcome(props){
    return(
      <div>
       <h3>this is dynamic msg displayed on button click!</h3>
       <h3>Hello {props.msg}</h3>
      </div>
    );
  }
  const [input, setInput] = useState("");
  const [msg, setMsg] = useState("");
  function handleInput(e){
    setInput(e.target.value)
  }
  function handleMsg(e){
    setMsg(input);
  }
  return (
    <>
    <input type="text" value={input} onChange={handleInput}/>
    <button onClick={handleMsg}>show msg</button>
    <Welcome msg={msg}></Welcome>
    </>
  );
}

export default App;
