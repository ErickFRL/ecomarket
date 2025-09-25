// producto.js

// Lista de productos (mismos IDs que en main.js)
const products = [
  { id: "manzanas", name: "Manzanas orgánicas", price: 4.50, img: "https://rodaleinstitute.org/wp-content/uploads/Organic-apples-are-challenging-to-grow-in-the-humid-northeast.jpg", desc: "Manzanas frescas y orgánicas, cultivadas sin pesticidas." },
  { id: "platanos", name: "Plátanos", price: 3.20, img: "https://www.anproex.com/storage/2022/05/tipos-de-platanos-peru.jpg", desc: "Plátanos maduros y dulces, ideales para postres o batidos." },
  { id: "quinoa", name: "Quinoa", price: 12.50, img: "https://imag.bonviveur.com/como-cocinar-quinoa-perfecta.jpg", desc: "Grano andino rico en proteínas y minerales." }
];

// Función para obtener parámetros de la URL
function getURLParam(param) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(param);
}

// Obtener el id del producto desde la URL
const productId = getURLParam("id");

// Buscar el producto en la lista
const product = products.find(p => p.id === productId);

// Contenedor en el HTML
const container = document.getElementById("detalle-producto");

// Si existe el producto, lo mostramos
if (product) {
  document.getElementById("product-title").textContent = product.name;

  container.innerHTML = `
    <div class="card shadow-sm">
      <img src="${product.img}" class="card-img-top" alt="${product.name}">
      <div class="card-body">
        <h2 class="card-title text-success">${product.name}</h2>
        <p class="card-text">${product.desc}</p>
        <p class="fw-bold">Precio: S/ ${product.price.toFixed(2)} <small class="text-muted">/kg</small></p>
        <button class="btn btn-success" id="addToCart">Agregar al carrito</button>
      </div>
    </div>
  `;

  // Agregar al carrito usando localStorage
  document.getElementById("addToCart").addEventListener("click", () => {
    let cart = JSON.parse(localStorage.getItem("EcoCart")) || {};
    cart[product.id] = (cart[product.id] || 0) + 1;
    localStorage.setItem("EcoCart", JSON.stringify(cart));
    alert(`${product.name} agregado al carrito ✅`);
  });

} else {
  // Si no encuentra el producto
  container.innerHTML = `
    <div class="alert alert-danger" role="alert">
      Producto no encontrado.
    </div>
  `;
}
