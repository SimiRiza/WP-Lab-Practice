import react,{useState} from 'react'

function App(){
  const [data,setData] = useState({
    name: "",
    mail: "",
    password :""
  })
  
  const [error,setError] = useState({})
  const [success,setSuccess] = useState("")

  const handleChange = (e)=>{
    setData(
      {
        ...data,
    [e.target.name] : e.target.value
      }
    )
    setError({
      ...error,
      [e.target.name] : ""
    })
  }
  const handleSubmit = (e)=>{
    e.preventDefault()
    const errors = {}
    if(data.name.length < 3){
      errors.name = "name must be at least 3 characters"
      setSuccess("")
    }
    if(data.password.length < 6){
      errors.password = "password must be at least 6 characters"
      setSuccess("")
    }
    if(!data.mail.includes("@")  || !data.mail.includes(".") ){
      errors.mail = "invalid email format"
      setSuccess("")
    }
    if(Object.keys(errors).length == 0){ //empty then 
       setSuccess("Registration successful 😎")
    }
    setError(errors)
  }

  return(
  <div>
    <input type="text" name='name' value={data.name} onChange={handleChange}/>
    <p>name : {data.name}</p>
    <h2 style={{color:"red"}}>{error.name}</h2>
    <input type="text" name='mail' value={data.mail} onChange={handleChange}/>
    <p>mail : {data.mail}</p>
    <h2 style={{color:"red"}}>{error.mail}</h2>
    <input type="password" name='password' value={data.password} onChange={handleChange}/>
    <h2 style={{color:"red"}}>{error.password}</h2>
    <button onClick={handleSubmit} >Submit</button>
    <h1>{success}</h1>
  </div>
  );
}
export default App;