import { useState } from 'react'


function App() {
 const [fruitlist,addFruits] = useState(["apple","mango","banana"]);
 const[input,setInput] = useState("");
 function handleInput(e){
  setInput(e.target.value);
 }
  function addFruit(e){
    addFruits([...fruitlist,input]);
  }
  return (
    <>
    <input type="text" value={input} onChange={handleInput}/>
    <button onClick={addFruit}>add fruit</button>
     <ul>
      {
        fruitlist.map((fruit,index)=>{ 
      return <li key={index}>fruit {index}: {fruit}</li> 
          })
      }
     </ul>
    </>
  )
}

export default App
