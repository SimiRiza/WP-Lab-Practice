import { useState } from "react";

function Register(){
    const[error,setError] = useState({
        name : "",
        password : "",
        email :"",
        phone : ""
    });
    const[data,setData]=useState({
        name : "",
        password : "",
        email :"",
        phone : ""
    });

    const handleChange = (e)=>{
        setData({
            ...data,
            [e.target.id] : e.target.value,
        })
    }

    const handleSubmit = (e)=>{
        e.preventDefault();

        let errors = {};
        let check = true;
        let namepat = /^[a-zA-Z]+$/;
        let emailpat = /^[a-zA-Z0-9]+@[a-zA-Z]+\.[a-zA-Z]+$/;
        
        if(data.phone.length!=10){
            errors.phone="Phone num must be 10 numbers";
            check = false;
        }

        if(data.name.length < 3 || !namepat.test(data.name)){
            errors.name = "Name must be at least 3 characters";
            check = false;
        }

        if(data.password.length < 6){
            errors.password= "Password must be at least 6 characters";
            check = false;
        }

        if(!emailpat.test(data.email)){
            errors.email = "Invalid email address";
            check = false;
        }

        if(check){
            alert("Form submitted successfully!");
        }

        setError(errors);
    }

    return(
    <div>
    <h2 style={{textAlign: "center"}}>Registration Form</h2>
    <form onSubmit={handleSubmit}>
    Name
    <input type="text" id="name" required onChange={handleChange}/>
    <div>{data.name}</div>
    <div>{error.name}</div>

    password
    <input type="password" id="password"  onChange={handleChange}/>
    <div>{data.password}</div>
    <div>{error.password}</div>

    Email
    <input type="email" id="email" required onChange={handleChange}/>
    <div>{data.email}</div>
    <div>{error.email}</div>

    Phone
    <input type="tel" id="phone" required onChange={handleChange}/>
    <div>{data.phone}</div>
    <div>{error.phone}</div>

    <br/><br/>
     click submit to validate the form
     <br/><br/>

    <input type="submit" value="Submit" />
    <input type="reset" value="Reset"/>
</form>
        </div>
        );
  
}
export default Register;