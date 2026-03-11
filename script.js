/* NAVIGATION */
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

/* CART */
function addToCart(item) {
    const list = document.getElementById("cartList");
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
    scrollToSection("order");
}

function placeOrder() {
    alert("Your order has been placed!");
}

/* LOGIN */
function openModal() { document.getElementById("modal").style.display = "flex"; }
function closeModal() { document.getElementById("modal").style.display = "none"; }
function login() {
    alert("Welcome to Mil's Cafe!");
    closeModal();
}