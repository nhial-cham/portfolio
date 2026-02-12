const products = [
    {
        id: 1,
        name: "Tomatoes",
        description: "Locally grown tomatoes.",
        price: 5.0,
        image: "images/tomato.jpg"
    },
    {
        id: 2,
        name: "Handmade Basket",
        description: "Traditional South Sudanese basket.",
        price: 2.00,
        image: "images/basket.jpg"
    },
    {
        id: 3,
        name: "Africa Wall Art",
        description: "Durable handmade Art.",
        price: 4.00,
        image: "images/art.jpg"
    }
];

// Cart
let cart = [];

// Load products
const productGrid = document.getElementById('product-grid');

products.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <p>Price: $${product.price.toFixed(2)}</p>
        <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productGrid.appendChild(card);
});

// Add to cart function
function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    document.getElementById('cart-count').textContent = cart.length;
    alert(`${product.name} added to cart!`);
}
