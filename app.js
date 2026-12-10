const WHATSAPP_NUMBER = "573000000000"; // Reemplaza por el WhatsApp de LIA STORE

const productos = [
  {
    id: 1,
    nombre: "Bolso Crossbody Siena",
    categoria: "manos-libres",
    etiqueta: "Top ventas",
    descripcion: "Práctico y ligero con correa ajustable para acompañarte cada día.",
    precio: 85000,
    img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600"
  },
  {
    id: 2,
    nombre: "Tote Bag Minimal Roma",
    categoria: "tote",
    etiqueta: "Nuevo",
    descripcion: "Espacioso y estructurado, ideal para trabajo, estudio o salidas.",
    precio: 110000,
    img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600"
  },
  {
    id: 3,
    nombre: "Mochila Urbana Milán",
    categoria: "mochilas",
    etiqueta: "Versátil",
    descripcion: "Cómoda y moderna para llevar tus esenciales con libertad.",
    precio: 95000,
    img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
  },
  {
    id: 4,
    nombre: "Clutch Noche Gala",
    categoria: "fiesta",
    etiqueta: "Especial",
    descripcion: "Diseño elegante pensado para cenas, eventos y ocasiones especiales.",
    precio: 75000,
    img: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=600"
  },
  {
    id: 5,
    nombre: "Bolso Acolchado Crema",
    categoria: "manos-libres",
    etiqueta: "Nuevo",
    descripcion: "Detalle acolchado con broche metálico y correa delgada.",
    precio: 88000,
    img: "img/bolso-1.jpeg"
  },
  {
    id: 6,
    nombre: "Bolso Estilo Instagram 2",
    categoria: "manos-libres",
    etiqueta: "Destacado",
    descripcion: "Modelo de la colección de Lia STORE.",
    precio: 92000,
    img: "img/bolso-2.jpeg"
  }
];

let carrito = [];

const grid = document.getElementById("products-grid");
const cartDrawer = document.getElementById("cart-drawer");
const overlay = document.getElementById("overlay");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotalPrice = document.getElementById("cart-total-price");

const formatoCOP = (valor) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0
  }).format(valor);

function mostrarProductos(lista) {
  grid.innerHTML = lista
    .map(
      (prod) => `
      <article class="card">
        <div class="card-media">
          <img src="${prod.img}" alt="${prod.nombre}">
          <span class="badge">${prod.etiqueta}</span>
        </div>
        <div class="card-body">
          <span class="card-cat">${prod.categoria.replace("-", " ")}</span>
          <h3 class="card-title">${prod.nombre}</h3>
          <p class="card-desc">${prod.descripcion}</p>
          <div class="card-footer">
            <span class="price">${formatoCOP(prod.precio)}</span>
            <button class="btn-add" onclick="agregarAlCarrito(${prod.id})">Agregar</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter-btn.active").classList.remove("active");
    btn.classList.add("active");
    const cat = btn.dataset.category;
    const filtrados =
      cat === "todos" ? productos : productos.filter((p) => p.categoria === cat);
    mostrarProductos(filtrados);
  });
});


function agregarAlCarrito(id) {
  const item = carrito.find((p) => p.id === id);
  if (item) {
    item.cantidad++;
  } else {
    const prod = productos.find((p) => p.id === id);
    carrito.push({ ...prod, cantidad: 1 });
  }
  actualizarCarrito();
  abrirCarrito();
}

function eliminarDelCarrito(id) {
  carrito = carrito.filter((p) => p.id !== id);
  actualizarCarrito();
}

function actualizarCarrito() {
  const totalItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const totalPrecio = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );

  cartCount.textContent = totalItems;
  cartTotalPrice.textContent = formatoCOP(totalPrecio);

  if (carrito.length === 0) {
    cartItemsContainer.innerHTML = `<p class="empty-state">Tu carrito está vacío.</p>`;
    return;
  }

  cartItemsContainer.innerHTML = carrito
    .map(
      (item) => `
      <div class="cart-row">
        <div>
          <h4>${item.nombre}</h4>
          <small>${item.cantidad} x ${formatoCOP(item.precio)}</small>
        </div>
        <button class="btn-remove" onclick="eliminarDelCarrito(${item.id})">Quitar</button>
      </div>
    `
    )
    .join("");
}

const abrirCarrito = () => {
  cartDrawer.classList.add("open");
  overlay.classList.add("show");
};

const cerrarCarrito = () => {
  cartDrawer.classList.remove("open");
  overlay.classList.remove("show");
};

document.getElementById("open-cart-btn").addEventListener("click", abrirCarrito);
document.getElementById("close-cart-btn").addEventListener("click", cerrarCarrito);
overlay.addEventListener("click", cerrarCarrito);

document.getElementById("whatsapp-checkout-btn").addEventListener("click", () => {
  if (carrito.length === 0) {
    alert("Agrega al menos un bolso al carrito.");
    return;
  }

  let mensaje = "Hola *LIA STORE* 👋, quiero hacer este pedido:\n\n";
  carrito.forEach((item) => {
    mensaje += `• ${item.cantidad}x ${item.nombre} (${formatoCOP(
      item.precio * item.cantidad
    )})\n`;
  });
  const total = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );
  mensaje += `\n*Total:* ${formatoCOP(total)}\n\n¿Me ayudas a confirmar disponibilidad y envío?`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank");
});

mostrarProductos(productos);
