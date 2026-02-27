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
logOutBtn.addEventListener("click", function () {
    localStorage.clear();
    setTimeout(() => {
        window.location = "index.html";
    }, 500)
})


// Open & Close Cart list

let shoppingCartIcon = document.querySelector(".shopping_cart")
let cartsProducts = document.querySelector(".carts_products")
shoppingCartIcon.addEventListener("click", opencart)
function opencart() {
    if (cartProductDiv.innerHTML != "") {
        if (cartsProducts.style.display == "block") {
            cartsProducts.style.display = "none"
        } else {
            cartsProducts.style.display = "block"
        }
    }
}
cartsProducts.addEventListener("click", function (e) {
    e.stopPropagation();
});


// Create Products

let favorites =localStorage.getItem("favorites") ? JSON.parse(localStorage.getItem("favorites")) : [];
let allProducts = document.querySelector(".products")
let products = [
    {
        id: 1,
        name: "Classic Gray Jacket",
        price: "130",
        category: "Jackets",
        imgUrl: "images/card1.png"
    },
    {
        id: 2,
        name: "Hermes Bag",
        price: "80",
        category: "Bags",
        imgUrl: "images/card2.png"
    },
    {
        id: 3,
        name: "Casual Shirt",
        price: "95",
        category: "Shirts",
        imgUrl: "images/card3.png"
    },
    {
        id: 4,
        name: "Dior Bag",
        price: "65",
        category: "Bags",
        imgUrl: "images/card4.png"
    },
    {
        id: 5,
        name: "Oversized Hoodie",
        price: "75",
        category: "Hoodies",
        imgUrl: "images/card5.png"
    },
    {
        id: 6,
        name: "Leather Jacket",
        price: "175",
        category: "Jackets",
        imgUrl: "images/card6.png"
    },
    {
        id: 7,
        name: "Leather Jacket",
        price: "190",
        category: "Jackets",
        imgUrl: "images/card9.png"
    },
    {
        id: 8,
        name: "Casual White Shirt",
        price: "150",
        category: "Shirts",
        imgUrl: "images/card8.png"
    },
    {
        id: 9,
        name: "Fur Jacket",
        price: "220",
        category: "Jackets",
        imgUrl: "images/card7.png"
    },
]

function syncCartButtons(){
    let cartItems = JSON.parse(localStorage.getItem("ProductsInCart")) || [];
    let allButtons = document.querySelectorAll(".add_to_cart");

    allButtons.forEach(btn => {
        let id = Number(btn.value);
        let exists = cartItems.find(item => item.id === id);
        if (exists) {
            btn.textContent = "Remove From Cart";
            btn.style.backgroundColor = "red";
            btn.style.borderColor = "red";
        } else {
            btn.textContent = "Add To Cart";
            btn.style.backgroundColor = "";
            btn.style.borderColor = "";
        }
    });
}

function drawItems(list = products) {
    allProducts.innerHTML = ""
    list.forEach(item => {
        const div = document.createElement("div");
        div.classList.add("product-item");
        div.innerHTML = `
        <img class="product-item-img" src=${item.imgUrl} alt="">  
        <div class="product-item-desc">
            <h3>${item.name}</h3>
            <p>Price: ${item.price} $</p>
            <span>Category: ${item.category}</span>
        </div>
        <div class="product_item_action">
            <i id="fav" class="fa-heart fav ${favorites.some(fav => fav.id === item.id) ? 'fas' : 'far'}"></i>
            <button class="add_to_cart" value ="${item.id}">Add To Cart</button>
        </div>
        `
    const heart = div.querySelector(".fa-heart");
    heart.addEventListener("click", () => {
    toggleFavorite(item);
    });
    allProducts.appendChild(div)
    })
    syncCartButtons()
}
drawItems()


// Search

let searchType = document.querySelector(".select-menu")
let searchInput = document.querySelector(".search-input")

searchInput.addEventListener("input", () => {

    const searchValue = searchInput.value.toLowerCase().trim();
    const type = searchType.value;

    if (!searchValue) {
        drawItems();
        return;
    }
    const filtered = products.filter(product =>
        product[type].toLowerCase().startsWith(searchValue));
    drawItems(filtered)

})



// Check if User Login 
// Running Add To Cart Button 
// Increase Number on Cart

let cartProductDiv = document.querySelector(".carts_products div")
let badge = document.querySelector(".badge")
let addedItem = localStorage.getItem("ProductsInCart") ? JSON.parse(localStorage.getItem("ProductsInCart")) : [];

if (addedItem) {
    addedItem.map(item => {
        cartProductDiv.innerHTML +=
            `<div class="carts_product">
                <img src=${item.imgUrl} alt="">
                <div>
                    <p class="prod-name">${item.name}</p>
                    <p class="prod-price">${item.price}</p>
                    <div class="inc-dec-div">
                        <span class="increase">+</span>
                        <span class="nums-prod">1</span>
                        <span class="decrease">-</span>
                    </div>                   
                </div>
            </div>`;
    })
    badge.style.display = "block";
    badge.innerHTML = addedItem.length;
}

document.addEventListener("click", function (e) {
    if(e.target.classList.contains("add_to_cart")){
        let id = Number(e.target.value);
        addToCart(id, e.target);
    }
    if(e.target.classList.contains("increase")){
        let id = Number(e.target.value);
        increase(id);
    }
    if(e.target.classList.contains("decrease")){
        let id = Number(e.target.value);
        decrease(id);
    }
});

function addToCart(id, btn) {
    const fname = localStorage.getItem("fname")
    if (fname) {
        let choosenItem = products.find((item) => item.id === id);
        let existing = addedItem.find((item) => item.id === id);
        if (!existing) {
            let productCopy = {...choosenItem, quantity: 1};
            addedItem.push(productCopy);
        } else {
            addedItem = addedItem.filter(item => item.id !== id);
        }
        updateCart();
    } else {
        window.location = "login.html"
    }
}
function updateCart() {
    cartProductDiv.innerHTML = ""
    let sum =0
    addedItem.forEach(item => {
        let itemTotal = Number(item.price) * item.quantity;
        sum += item.quantity
        cartProductDiv.innerHTML +=
        `<div class="carts_product">
            <img src=${item.imgUrl} alt="">
            <div>
                <p class="prod-name">${item.name}</p>
                <p class="prod-price">${itemTotal} $</p>
                <div class="inc-dec-div">
                    <button class="increase" value="${item.id}">+</button>
                    <span class="nums-prod">${item.quantity}</span>
                    <button class="decrease" value="${item.id}">-</button>
                </div>                            
            </div>
        </div>`;
    });
    badge.style.display = sum > 0 ? "block" : "none";
    badge.innerHTML = sum;
    localStorage.setItem("ProductsInCart", JSON.stringify(addedItem))
    syncButtons();
}

cartProductDiv.addEventListener("click", function (e) {
    if (e.target.classList.contains("increase")) {
        let id = Number(e.target.value);
        increase(id);
    }
    if (e.target.classList.contains("decrease")) {
        let id = Number(e.target.value);
        decrease(id);
    }
});

function syncButtons(){
    let allButtons = document.querySelectorAll(".add_to_cart");
    allButtons.forEach(btn => {
        let id = Number(btn.value);
        let exists = addedItem.find(item => item.id === id);
        if (exists){
            btn.textContent = "Remove From Cart";
            btn.style.backgroundColor = "red";
            btn.style.borderColor = "red";
        } else {
            btn.textContent = "Add To Cart";
            btn.style.backgroundColor = "";
            btn.style.borderColor = "";
        }
    })
}

function increase(id){
    let item = addedItem.find((item) => item.id === id);
    if(item){
        item.quantity++;
        updateCart()
    }
}

function decrease(id){
    let item = addedItem.find((item) => item.id === id);
    if(!item) return;
    if(item.quantity > 1){
        item.quantity--;
    } else {
        addedItem = addedItem.filter((item) => item.id !== id);
    }
    updateCart();
}
updateCart();
syncButtons();


// Add Product to Favorites

function toggleFavorite(product) {
    const fname = localStorage.getItem("fname")
    if (fname) {
        const index = favorites.findIndex(fav => fav.id === product.id);
        if(index !== -1){
            favorites.splice(index, 1);
        } 
        else {
            favorites.push(product)
        }
        localStorage.setItem("favorites", JSON.stringify(favorites)) 
        drawItems();
        drawFavProducts();
    } else {
        window.location = "login.html"
    }
}
