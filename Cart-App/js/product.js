document.addEventListener("DOMContentLoaded", async () => {
    const user = storage.getUser();
    if (!user) {
        window.location.href = "index.html";
        return;
    }

    const productsContainer = document.getElementById("products");
    const cartItemsContainer = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const logoutBtn = document.getElementById("logoutBtn");
    const loading = document.getElementById("loading");

    // Load products
    const products = await fetchProducts();
    loading.style.display = "none";
    renderProducts(products);

    // Load cart
    const cart = storage.getCart();
    renderCart(cart);

    // Logout
    logoutBtn.addEventListener("click", () => {
        storage.clearStorage();
        window.location.href = "index.html";
    });

    // Add to cart
    window.addToCart = (product) => {
        const cart = storage.getCart();
        cart.push(product);
        storage.saveCart(cart);
        renderCart(cart);
    };

    // Render products
    function renderProducts(products) {
        productsContainer.innerHTML = products.map(product => `
            <div class="product">
                <h3>${product.name}</h3>
                <p>$${product.price}</p>
                <button onclick="addToCart(${JSON.stringify(product)})">Add to Cart</button>
            </div>
        `).join("");
    }

    // Render cart
    function renderCart(cart) {
        cartItemsContainer.innerHTML = cart.map(item => `
            <li>${item.name} - $${item.price}</li>
        `).join("");
        cartCount.textContent = cart.length;
    }
});
