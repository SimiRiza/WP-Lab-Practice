import react,{useState} from 'react'
function Email(){
  const [mail,setMail] = useState("");
  const handleChange = (e) => {
  setMail(e.target.value);
  }
  return(
    <div>
      <input type="text" value={mail} onChange={handleChange} />
      <p>email {mail}</p>
    </div>
  );
}
export default Email;