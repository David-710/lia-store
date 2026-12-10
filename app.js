const WHATSAPP_NUMBER = "3144606534"; // Cambia esto por el WhatsApp real

// Catálogo inicial de prueba
const productos = [
  { id: 1, nombre: "Bolso Crossbody Siena", categoria: "manos-libres", precio: 85000, img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600" },
  { id: 2, nombre: "Tote Bag Minimal Roma", categoria: "tote", precio: 110000, img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600" },
  { id: 3, nombre: "Mochila Urbana Milán", categoria: "mochilas", precio: 95000, img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600" },
  { id: 4, nombre: "Clutch Noche Gala", categoria: "fiesta", precio: 75000, img: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=600" }
];

let carrito = [];

const grid = document.getElementById("products-grid");
const cartDrawer = document.getElementById("cart-drawer");
const overlay = document.getElementById("overlay");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotalPrice = document.getElementById("cart-total-price");

const formatoCOP = (valor) => new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(valor);

// Renderizar productos
function mostrarProductos(lista) {
  grid.innerHTML = lista.map(prod => `
    <article class="product-card">
      <img src="${prod.img}" alt="${prod.nombre}">
      <div class="product-info">
        <span class="product-cat">${prod.categoria.replace("-", " ")}</span>
        <h3 class="product-title">${prod.nombre}</h3>
        <p class="product-price">${formatoCOP(prod.precio)}</p>
        <button class="add-btn" onclick="agregarAlCarrito(${prod.id})">Agregar al carrito</button>
      </div>
    </article>
  `).join("");
}

// Filtros
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter-btn.active").classList.remove("active");
    btn.classList.add("active");
    const cat = btn.dataset.category;
    const filtrados = cat === "todos" ? productos : productos.filter(p => p.categoria === cat);
    mostrarProductos(filtrados);
  });
});

// Funciones del carrito
function agregarAlCarrito(id) {
  const item = carrito.find(p => p.id === id);
  if (item) {
    item.cantidad++;
  } else {
    const prod = productos.find(p => p.id === id);
    carrito.push({ ...prod, cantidad: 1 });
  }
  actualizarCarrito();
  abrirCarrito();
}

function eliminarDelCarrito(id) {
  carrito = carrito.filter(p => p.id !== id);
  actualizarCarrito();
}

function actualizarCarrito() {
  const totalItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const totalPrecio = carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);

  cartCount.textContent = totalItems;
  cartTotalPrice.textContent = formatoCOP(totalPrecio);

  if (carrito.length === 0) {
    cartItemsContainer.innerHTML = `<p class="empty-msg">Tu carrito está vacío.</p>`;
    return;
  }

  cartItemsContainer.innerHTML = carrito.map(item => `
    <div class="cart-item">
      <div>
        <h4>${item.nombre}</h4>
        <small>${item.cantidad} x ${formatoCOP(item.precio)}</small>
      </div>
      <button onclick="eliminarDelCarrito(${item.id})" style="color:red; border:none; background:none; cursor:pointer;">Eliminar</button>
    </div>
  `).join("");
}

// Abrir y cerrar carrito
const abrirCarrito = () => { cartDrawer.classList.add("open"); overlay.classList.add("active"); };
const cerrarCarrito = () => { cartDrawer.classList.remove("open"); overlay.classList.remove("active"); };

document.getElementById("open-cart-btn").addEventListener("click", abrirCarrito);
document.getElementById("close-cart-btn").addEventListener("click", cerrarCarrito);
overlay.addEventListener("click", cerrarCarrito);

// Enviar pedido a WhatsApp
document.getElementById("whatsapp-checkout-btn").addEventListener("click", () => {
  if (carrito.length === 0) return alert("Agrega al menos un bolso al carrito.");

  let mensaje = "Hola *LIA-STORE* 👋, me gustaría hacer el siguiente pedido:\n\n";
  carrito.forEach(item => {
    mensaje += `• ${item.cantidad}x ${item.nombre} - ${formatoCOP(item.precio * item.cantidad)}\n`;
  });
  const total = carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
  mensaje += `\n*Total a pagar:* ${formatoCOP(total)}\n\nQuedo atento/a para coordinar el pago y envío.`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank");
});

// Inicializar tienda
mostrarProductos(productos);