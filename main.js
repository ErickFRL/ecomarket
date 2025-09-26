// main.js

// Lista de productos (puedes cambiar imágenes y precios)
const products = [
  { id: "manzanas", name: "Manzanas orgánicas", price: 4.50, img: "https://rodaleinstitute.org/wp-content/uploads/Organic-apples-are-challenging-to-grow-in-the-humid-northeast.jpg" },
  { id: "platanos", name: "Plátanos", price: 3.20, img: "https://www.anproex.com/storage/2022/05/tipos-de-platanos-peru.jpg" },
  { id: "quinoa", name: "Quinoa", price: 12.50, img: "https://imag.bonviveur.com/como-cocinar-quinoa-perfecta.jpg" }
];

// Estado del carrito
let cart = {};

// ---------------- FUNCIONES PRINCIPALES ---------------- //

// Cargar carrito desde localStorage
function loadCart() {
  const data = localStorage.getItem("EcoCart");
  if (data) cart = JSON.parse(data);
}

// Guardar carrito en localStorage
function saveCart() {
  localStorage.setItem("EcoCart", JSON.stringify(cart));
}

// Renderizar productos en la página principal
function renderProducts(filter = "") {
  const grid = document.getElementById("productGrid");
  grid.innerHTML = "";

  // Filtrar productos según lo que escriba el usuario
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(filter.toLowerCase())
  );

  // Mostrar los productos filtrados
  filtered.forEach(p => {
    const col = document.createElement("div");
    col.className = "col";
    col.innerHTML = `
      <div class="card product-card h-100 shadow-sm">
        <img src="${p.img}" class="card-img-top product-img" alt="${p.name}">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${p.name}</h5>
          <p class="price">S/ ${p.price.toFixed(2)} <small class="text-muted">/kg</small></p>
          <a href="producto.html?id=${p.id}" class="btn btn-sm btn-primary mb-2">Ver detalle</a>
          <button class="btn btn-sm btn-outline-success mt-auto" data-id="${p.id}">Agregar al carrito</button>
        </div>
      </div>
    `;
    grid.appendChild(col);
  });

  // si no hay resultados
  if (filtered.length === 0) {
    grid.innerHTML = `<p class="text-muted">No se encontraron productos.</p>`;
  }
}

// Renderizar el carrito en el offcanvas
function renderCart() {
  const container = document.getElementById("cartItems");
  container.innerHTML = "";

  let total = 0;
  Object.keys(cart).forEach(id => {
    const product = products.find(p => p.id === id);
    const qty = cart[id];
    const line = qty * product.price;
    total += line;

    const item = document.createElement("div");
    item.className = "d-flex justify-content-between align-items-center mb-2";
    item.innerHTML = `
      <div>
        <strong>${product.name}</strong><br>
        <small>S/ ${product.price.toFixed(2)} x ${qty} = S/ ${line.toFixed(2)}</small>
      </div>
      <button class="btn btn-sm btn-danger" data-remove="${id}">X</button>
    `;
    container.appendChild(item);
  });

  document.getElementById("cartTotal").textContent = `S/ ${total.toFixed(2)}`;
  document.getElementById("cartCount").textContent = Object.values(cart).reduce((a,b) => a+b, 0);
}

// Agregar producto al carrito
function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  saveCart();
  renderCart();
}

// Quitar producto del carrito
function removeFromCart(id) {
  delete cart[id];
  saveCart();
  renderCart();
}

// ---------------- EVENTOS ---------------- //

// Click en agregar al carrito
document.addEventListener("click", e => {
  if (e.target.matches("button[data-id]")) {
    const id = e.target.getAttribute("data-id");
    addToCart(id);
  }
  if (e.target.matches("button[data-remove]")) {
    const id = e.target.getAttribute("data-remove");
    removeFromCart(id);
  }
});

// Formulario de contacto
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  alert("Mensaje enviado. Gracias por contactarnos!");
  e.target.reset();
});
// Botón de pagar
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (Object.keys(cart).length === 0) {
    alert("Tu carrito está vacío 🛒");
    return;
  }

  // Limpiar carrito después de pagar
  cart = {};
  saveCart();
  renderCart();

  // Mostrar mensaje de compra
  const container = document.getElementById("cartItems");
  container.innerHTML = `
    <div class="text-center p-4">
      <div style="font-size: 48px; color: green;">✔</div>
      <h5>¡Gracias por su compra!</h5>
      <p class="text-muted">Su pedido ha sido procesado correctamente.</p>
    </div>
  `;
});
// evento del buscador
document.getElementById("searchInput").addEventListener("input", e => {
  renderProducts(e.target.value);
});



// ---------------- INICIALIZACIÓN ---------------- //

loadCart();
renderProducts();
renderCart();
