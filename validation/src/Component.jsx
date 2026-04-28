import react,{useState} from 'react'
function Component(){
  const [name,setName] = useState("");
  const handleChange = (e)=>{
  setName(e.target.value);
  }
  return(
    <div>
      <input type="text" value={name} onChange={handleChange} />
      <p>hello {name}</p>
    </div>

  );
}
export default Component;