import { useState } from 'react'
import Welcome from './Welcome'
import './App.css'

function App() {
  const[msg,setMsg] = useState("");
  function handleMsg(e){
    setMsg(e.target.value);
  }
  
  return (
    <div style={styles.body}>
     <h3 style={{color: "pink" ,textAlign: "center"}}>enter text to display a dynamic msg</h3>
     <input style={styles.input} type="text" id='msgid' onChange={handleMsg}/>
     <Welcome msg={msg} styles={styles}></Welcome>
    </div>
  );
}
const styles={
body: {
  margin: "0",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  flexDirection: "column",
  height: "100vh",
  border: "2px solid black",
  padding: "20px",
  
},
box: {
 display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: "20px",
  border: "2px solid black",
},
input: {
padding: "20px",
margin : "5px 2px",
}

}

export default App;
