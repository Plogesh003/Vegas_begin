// Save user to localStorage
function saveUser(user) {
    localStorage.setItem("user", JSON.stringify(user));
}

// Get user from localStorage
function getUser() {
    return JSON.parse(localStorage.getItem("user"));
}

// Save cart to localStorage
function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Get cart from localStorage
function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

// Clear localStorage
function clearStorage() {
    localStorage.removeItem("user");
    localStorage.removeItem("cart");
}

// Expose functions globally
window.storage = {
    saveUser,
    getUser,
    saveCart,
    getCart,
    clearStorage,
};
