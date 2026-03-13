// Simulate fetching products
async function fetchProducts() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([
                { id: 1, name: "Laptop", price: 999 },
                { id: 2, name: "Phone", price: 699 },
                { id: 3, name: "Headphones", price: 149 },
            ]);
        }, 1000);
    });
}
