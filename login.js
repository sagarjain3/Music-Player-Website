let user = document.getElementById("user")
let pass = document.getElementById("pass")
let btn = document.getElementById("btn")

function fun(){
    
    if(user.value ==="sagar@gmail.com" && pass.value==="30072004"){
        alert("Login Successfull");
        window.location.assign("index.html")
    }else{
        alert("Invalid User Name or Password");
    }
}
btn.addEventListener("click",fun)
