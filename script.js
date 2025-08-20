const products = [
  { id: 1, name: "Laptop", price: 50000, img: "https://via.placeholder.com/150" },
  { id: 2, name: "Smartphone", price: 30000, img: "https://via.placeholder.com/150" },
  { id: 3, name: "Headphones", price: 2000, img: "https://via.placeholder.com/150" },
];

let cart = [];

const productContainer = document.querySelector('.products');
const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const checkoutBtn = document.getElementById('checkoutBtn');
const cartItemsList = document.getElementById('cartItems');
const totalPriceElement = document.getElementById('totalPrice');
const cartCount = document.getElementById('cartCount');

function renderProducts() {
  products.forEach(product => {
    const productDiv = document.createElement('div');
    productDiv.classList.add('product');
    productDiv.innerHTML = `
      <img src="${product.img}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productContainer.appendChild(productDiv);
  });
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  const existingProduct = cart.find(p => p.id === productId);

  if (existingProduct) {
    existingProduct.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCart();
}

function updateCart() {
  cartCount.textContent = cart.length;
  renderCartItems();
  updateTotalPrice();
}

function renderCartItems() {
  cartItemsList.innerHTML = '';
  cart.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.name} - ₹${item.price} x ${item.quantity}`;
    cartItemsList.appendChild(li);
  });
}

function updateTotalPrice() {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  totalPriceElement.textContent = total;
}

cartBtn.addEventListener('click', () => {
  cartModal.style.display = 'flex';
});

closeModalBtn.addEventListener('click', () => {
  cartModal.style.display = 'none';
});

checkoutBtn.addEventListener('click', () => {
  alert('Proceeding to checkout...');
  cart = [];
  updateCart();
  cartModal.style.display = 'none';
});

window.onload = renderProducts;
