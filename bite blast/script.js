// ===== MOBILE NAV =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
if(hamburger){
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
  });
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      hamburger.textContent = '☰';
    });
  });
}

// ===== NAVBAR SCROLL =====
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if(window.scrollY > 40){
    nav.style.padding = '12px 5%';
    nav.style.background = 'rgba(10,10,10,0.88)';
  } else {
    nav.style.padding = '18px 5%';
    nav.style.background = 'rgba(10,10,10,0.55)';
  }
});

// ===== CONTACT FORM =====
const form = document.getElementById('contactForm');
if(form){
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = document.getElementById('formMsg');
    msg.classList.add('show');
    form.reset();
    setTimeout(() => msg.classList.remove('show'), 5000);
  });
}

// ===== CART SYSTEM (localStorage) =====
let cart = JSON.parse(localStorage.getItem('biteBlastCart')) || [];

function saveCart(){ localStorage.setItem('biteBlastCart', JSON.stringify(cart)); }

function updateCartCount(){
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('.cart-count').forEach(el => el.textContent = count);
}

function renderCart(){
  const cartItems = document.getElementById('cartItems');
  const cartTotal = document.getElementById('cartTotal');
  if(!cartItems) return;

  if(cart.length === 0){
    cartItems.innerHTML = '<div class="cart-empty">🛒 Your cart is empty.<br>Add some big bites!</div>';
    if(cartTotal) cartTotal.textContent = '₹0';
    return;
  }

  let total = 0;
  cartItems.innerHTML = cart.map((item, index) => {
    total += item.price * item.qty;
    return `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <div class="ci-price">₹${item.price} × ${item.qty} = ₹${item.price * item.qty}</div>
          <div class="qty-controls">
            <button onclick="changeQty(${index}, -1)">−</button>
            <span>${item.qty}</span>
            <button onclick="changeQty(${index}, 1)">+</button>
          </div>
        </div>
        <button class="remove-item" onclick="removeItem(${index})">🗑</button>
      </div>
    `;
  }).join('');

  if(cartTotal) cartTotal.textContent = '₹' + total;
}

function addToCart(name, price, img){
  const existing = cart.find(item => item.name === name);
  if(existing){ existing.qty++; }
  else { cart.push({name, price, img, qty:1}); }
  saveCart();
  updateCartCount();
  renderCart();
  openCart();
}

function changeQty(index, delta){
  cart[index].qty += delta;
  if(cart[index].qty <= 0) cart.splice(index, 1);
  saveCart();
  updateCartCount();
  renderCart();
}

function removeItem(index){
  cart.splice(index, 1);
  saveCart();
  updateCartCount();
  renderCart();
}

function openCart(){
  const drawer = document.getElementById('cartDrawer');
  const overlay = document.getElementById('cartOverlay');
  if(drawer){ drawer.classList.add('open'); overlay.classList.add('open'); }
}

function closeCart(){
  const drawer = document.getElementById('cartDrawer');
  const overlay = document.getElementById('cartOverlay');
  if(drawer){ drawer.classList.remove('open'); overlay.classList.remove('open'); }
}

// ===== WHATSAPP CHECKOUT =====
function checkoutWhatsApp(){
  if(cart.length === 0){
    alert('Cart khaali hai bhai! Pehle kuch add karo. 🍔');
    return;
  }
  let total = 0;
  let message = '🍔 *BITE BLAST ORDER* 🍔%0A%0A';
  cart.forEach((item, i) => {
    total += item.price * item.qty;
    message += `${i+1}. ${item.name} x ${item.qty} = ₹${item.price * item.qty}%0A`;
  });
  message += `%0A*TOTAL: ₹${total}*%0A%0ABig Bites. Bigger Cravings. 🔥`;
  const phone = '919876543210'; // apna number yahan daalo
  window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  renderCart();

  const cartToggle = document.getElementById('cartToggle');
  if(cartToggle) cartToggle.addEventListener('click', openCart);

  const closeCartBtn = document.getElementById('closeCart');
  if(closeCartBtn) closeCartBtn.addEventListener('click', closeCart);

  const overlay = document.getElementById('cartOverlay');
  if(overlay) overlay.addEventListener('click', closeCart);

  const checkoutBtn = document.getElementById('checkoutBtn');
  if(checkoutBtn) checkoutBtn.addEventListener('click', checkoutWhatsApp);
});