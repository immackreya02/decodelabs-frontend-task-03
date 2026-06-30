// Dark Mode Toggle

let darkModeBtn = document.getElementById("darkModeBtn");

darkModeBtn.addEventListener("click", function () {

    document.body.classList.toggle("darkMode");

    if (document.body.classList.contains("darkMode")) {
        darkModeBtn.innerHTML = "☀️ Light Mode";
    } else {
        darkModeBtn.innerHTML = "🌙 Dark Mode";
    }

});

// Shop Now Button

let shopNowBtn = document.getElementById("shopNowBtn");

shopNowBtn.addEventListener("click", function () {

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });

});

// Cart Counter

let cartCount = 0;

let cartButtons = document.querySelectorAll(".cartBtn");

let cartDisplay = document.getElementById("cartCount");

cartButtons.forEach(function(button){

    button.addEventListener("click", function(){

        cartCount++;

        cartDisplay.innerHTML = cartCount;

        alert("Product added to cart!");

    });

});

// Show / Hide Product Price

let detailButtons = document.querySelectorAll(".detailsBtn");

detailButtons.forEach(function(button){

    button.addEventListener("click", function(){

        let product = button.parentElement;

        let price = product.querySelector(".price");

        if(price.style.display === "none")
        {
            price.style.display = "block";
            button.innerHTML = "Hide Details";
        }
        else
        {
            price.style.display = "none";
            button.innerHTML = "Show Details";
        }

    });

});

// Search Products

let searchBox = document.getElementById("searchBox");

searchBox.addEventListener("keyup", function(){

    let value = searchBox.value.toLowerCase();

    let products = document.querySelectorAll(".product");

    products.forEach(function(product){

        let name = product.querySelector("h3").innerHTML.toLowerCase();

        if(name.includes(value))
        {
            product.style.display = "block";
        }
        else
        {
            product.style.display = "none";
        }

    });

});