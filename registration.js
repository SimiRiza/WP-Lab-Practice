
 function validate(){
    // clear old errors
    document.getElementById("n-err").innerHTML = "";
    document.getElementById("p-err").innerHTML = "";
    document.getElementById("e-err").innerHTML = "";
    document.getElementById("t-err").innerHTML = "";
    
    let check = true;
    let namepat = /^[a-zA-Z]+$/;
    let emailpat = /^[a-zA-Z0-9]+@[a-zA-Z]+\.[a-zA-Z]+$/;
    let name = document.getElementById("name").value;
    let password = document.getElementById("password").value;
    let email = document.getElementById("email").value;
    let tel = document.getElementById("phone").value;
    if(tel.length!=10){
        let terr = document.getElementById("t-err");
        terr.innerHTML="Phone num must be 10 numbers";
        check = false;
    }


if(name.length < 3){
    let nerr = document.getElementById("n-err");
    nerr.innerHTML = "Name must be at least 3 characters";
    check = false;
    
}
if(!namepat.test(name)){
    let nerr = document.getElementById("n-err");
    nerr.innerHTML = "Numbers not allowed!";
    check = false;
    
}


if(password.length < 6){
    let perr = document.getElementById("p-err");
    perr.innerHTML = "Password must be at least 6 characters";
    check = false;
}


if(!emailpat.test(email)){
    let eerr = document.getElementById("e-err");
    eerr.innerHTML = "Invalid email address";
    check = false;
    
}
if(check){
    alert("Form submitted successfully!");
 }
 return check;
}
