// DOM elementlarini olish
const productList = document.getElementById("productList");
const searchBox = document.getElementById("searchBox");
const cartBtn = document.getElementById("cartBtn");
const cartModal = document.getElementById("cartModal");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const totalPrice = document.getElementById("totalPrice");
const cartCount = document.getElementById("cartCount");
const checkoutBtn = document.getElementById("checkoutBtn");
const orderDetails = document.getElementById("orderDetails");
const orderIdEl = document.getElementById("orderId");
const orderItemsEl = document.getElementById("orderItems");
const orderTotalEl = document.getElementById("orderTotal");

// Mahsulotlar
const products = [
  { id: 1, name: "iPhone 14", price: 999, img: "https://via.placeholder.com/120" },
  { id: 2, name: "Samsung Galaxy S23", price: 899, img: "https://via.placeholder.com/120" },
  { id: 3, name: "Xiaomi 13 Pro", price: 799, img: "https://via.placeholder.com/120" },
  { id: 4, name: "Google Pixel 7", price: 749, img: "https://via.placeholder.com/120" },
  { id: 5, name: "OnePlus 11", price: 699, img: "https://via.placeholder.com/120" }
];

// Mahsulotlarni chiqarish
function displayProducts(list) {
  productList.innerHTML = "";
  list.forEach(p => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>${p.price}$</p>
      <button onclick="addToCart(${p.id})">➕ Karzinkaga</button>
    `;
    productList.appendChild(div);
  });
}
displayProducts(products);

// Qidiruv
searchBox.addEventListener("input", () => {
  const val = searchBox.value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(val));
  displayProducts(filtered);
});

// Karzinka funksiyalari
let cart = [];

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  updateCart();
}

function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;
  let count = 0;

  cart.forEach((item, index) => {
    total += item.price * item.quantity;
    count += item.quantity;

    const li = document.createElement("li");
    li.innerHTML = `
      ${item.name} - ${item.price}$ x${item.quantity} = ${item.price * item.quantity}$ 
      <button onclick="increaseQuantity(${index})">➕</button>
      <button onclick="decreaseQuantity(${index})">➖</button>
      <button onclick="removeFromCart(${index})">❌</button>
    `;
    cartItems.appendChild(li);
  });

  totalPrice.textContent = total;
  cartCount.textContent = count;
}

function increaseQuantity(i) {
  cart[i].quantity++;
  updateCart();
}

function decreaseQuantity(i) {
  if (cart[i].quantity > 1) {
    cart[i].quantity--;
  } else {
    cart.splice(i, 1);
  }
  updateCart();
}

function removeFromCart(i) {
  cart.splice(i, 1);
  updateCart();
}

// Modal ochish yopish
cartBtn.onclick = () => cartModal.style.display = "block";
closeCart.onclick = () => cartModal.style.display = "none";
window.onclick = e => { if (e.target == cartModal) cartModal.style.display = "none"; }

// Buyurtma berish
checkoutBtn.onclick = () => {
  if (cart.length === 0) {
    alert("❌ Karzinka bo'sh! Avval mahsulot qo'shing.");
    return;
  }

  // Order ID
  const orderId = "ORD-" + Math.floor(Math.random() * 1000000);

  // Buyurtma tafsiloti
  orderItemsEl.innerHTML = "";
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.quantity;
    const li = document.createElement("li");
    li.textContent = `${item.name} x${item.quantity} = ${item.price * item.quantity}$`;
    orderItemsEl.appendChild(li);
  });

  orderIdEl.textContent = orderId;
  orderTotalEl.textContent = total;

  orderDetails.style.display = "block";

  // Karzinkani tozalash
  cart = [];
  updateCart();
};
