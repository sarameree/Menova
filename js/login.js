let email = document.querySelector("#email")
let password = document.querySelector("#password")
let loginBtn = document.querySelector("#login")
let getEmail = localStorage.getItem("email" , email.value)
let getPassword = localStorage.getItem("password" , password.value)


loginBtn.addEventListener("click", function(e){
    e.preventDefault()
    if (email.value ==="" || password.value === ""){
        alert("Please Fill Data")
    } else {
        if ( (getEmail && getEmail.trim() === email.value && getPassword && getPassword === password.value) )
            {
                setTimeout( () => {
                    window.location = "index.html"
                }, 500 )
            } else {
                alert("Email Or Password is Wrong") 
            }
        }
    })