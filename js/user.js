// Display User Name In Navbar

let userInfo = document.querySelector("#user_info")
let userData = document.querySelector("#user")
let links = document.querySelector("#links")

if (localStorage.getItem("fname")) {
    links.remove()
    userInfo.style.display = "flex"
    userData.innerHTML = `<p> Hello, ${localStorage.getItem("fname")}</p>`;
}

let logOutBtn = document.querySelector("#logout")
logOutBtn.addEventListener("click", function (){
    localStorage.clear();
    setTimeout(() => {
        window.location = "index.html";
    } , 500)
})







    
    
    