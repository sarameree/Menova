let fname = document.querySelector("#fname")
let lname = document.querySelector("#lname")
let email = document.querySelector("#email")
let password = document.querySelector("#password")
let registerBtn = document.querySelector("#register")

registerBtn.addEventListener("click" , function(e){
    e.preventDefault()
    if(fname.value ==="" || lname.value ==="" || email.value ==="" || password.value === ""){
        alert("Please Fill Data")
    } else {
        localStorage.setItem("fname" , fname.value)
        localStorage.setItem("lname" , lname.value)
        localStorage.setItem("email" , email.value)
        localStorage.setItem("password" , password.value)
        alert("Account created successfully")
        setTimeout( () => {
            window.location="login.html"
        },500)
    }
})