let ProductsInCart = JSON.parse(localStorage.getItem("ProductsInCart")) || [];
let allProducts = document.querySelector(".cartsDiv")
let totalPriceDiv = document.querySelector(".total-price");
let badge = document.querySelector(".badge")

drawCartProducts(ProductsInCart);

function drawCartProducts(products) {
    let total = 0;
    let y = products.map((item) => {
        let itemTotal = Number(item.price) * item.quantity;
        total += itemTotal; 
        return `
        <div class="product_inCarts">
            <img class="img-product" src=${item.imgUrl} alt="">
            <div>
                <h3 class="name-product">${item.name}</h3>
                <p class="cat-product">Category: ${item.category}</p>
                <p class="price-product">Price: ${itemTotal} $</p>
                <div class="dev-btns">
                    <div class="inc-dec-div">
                        <button class="decrease" value="${item.id}">-</button>
                        <span class="nums-prod">${item.quantity}</span>
                        <button class="increase" value="${item.id}">+</button>
                    </div>
                    <button class="btn-remove" value="${item.id}">Remove From Cart</button>
                </div>
            </div>
        </div>`
    }).join('')
    allProducts.innerHTML = y;
    totalPriceDiv.innerHTML = "Total Price: " + total + " $";
    updateBadge();
}

function updateBadge(){
    let sum = ProductsInCart.reduce((acc, item) =>
    acc + item.quantity, 0);
    if(sum > 0){
        badge.style.display = "block";
        badge.textContent = sum;
    } else {
        badge.style.display = "none";
    }
}

function increase(id) {
    let item = ProductsInCart.find(item => item.id === id);
    if (!item) return;
    item.quantity++;
    localStorage.setItem("ProductsInCart", JSON.stringify(ProductsInCart));
    drawCartProducts(ProductsInCart);
}

function decrease(id) {
    let item = ProductsInCart.find(item => item.id === id);
    if (!item) return;
    if (item.quantity > 1) {
        item.quantity--;
    } else {
        ProductsInCart = ProductsInCart.filter(item => item.id !== id);
    }
    localStorage.setItem("ProductsInCart", JSON.stringify(ProductsInCart));
    drawCartProducts(ProductsInCart);
}

function removeFromCart(id) {
  ProductsInCart = ProductsInCart.filter(item => item.id !== id);
  localStorage.setItem("ProductsInCart", JSON.stringify(ProductsInCart));
  drawCartProducts(ProductsInCart);
}

allProducts.addEventListener("click", function (e) {
    let incBtn = e.target.closest(".increase");
    let decBtn = e.target.closest(".decrease");
    let removeBtn = e.target.closest(".btn-remove");

    if (incBtn) {
        let id = Number(incBtn.value);
        increase(id);
    }
    if (decBtn) {
        let id = Number(decBtn.value);
        decrease(id);
    }
    if (removeBtn) {
        let id = Number(removeBtn.value);
        removeFromCart(id);
    }
});

drawCartProducts(ProductsInCart);


// Draw Favorites

let favorites =localStorage.getItem("favorites") ? JSON.parse(localStorage.getItem("favorites")) : [];
let allFav = document.querySelector(".favsDiv")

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
        drawFavProducts();
    } else {
        window.location = "login.html"
    }
}

function drawFavProducts() {
    allFav.innerHTML = ""
    favorites.forEach(item => {
        const div = document.createElement("div");
        div.classList.add("product_fav");
        div.innerHTML = `
        <img class="img-fav" src=${item.imgUrl} alt="">
        <div class="desc-fav">
            <h3 class="name-fav">${item.name}</h3>
            <p class="cat-fav">Category: ${item.category}</p>
            <i id="fav" class="fas fa-heart fav"></i>
        </div>
        `;
        const heart = div.querySelector(".fa-heart");
        heart.addEventListener("click", () => {
        toggleFavorite(item);
    });
    allFav.appendChild(div)
    })
    // let y = favorites.map((item) => {
    //     return `
    //     <div class="product_fav">
    //         <img class="img-fav" src=${item.imgUrl} alt="">
    //         <div class="desc-fav">
    //             <h3 class="name-fav">${item.name}</h3>
    //             <p class="cat-fav">Category: ${item.category}</p>
    //             <i id="fav" class="fas fa-heart fav"></i>
    //         </div>
    //     </div>`
    // }).join('')
    // allFav.innerHTML = y;
    // const heart = div.querySelector(".fa-heart");
    // heart.addEventListener("click", () => {
    //     toggleFavorite(item);
    // });
}
drawFavProducts()



