const WHATSAPP_NUMBER = "573000000000";
const STORAGE_KEY = "lia_store_carrito_v1";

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
    descripcion: "Modelo de la colección de LIA STORE.",
    precio: 92000,
    img: "img/bolso-2.jpeg"
  }
];

let carrito = cargarCarrito();
let categoriaActiva = "todos";

function formatearCOP(valor) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0
  }).format(valor || 0);
}

function cargarCarrito() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error("Error cargando carrito desde localStorage:", err);
    return [];
  }
}

function guardarCarrito() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(carrito));
  } catch (err) {
    console.error("Error guardando carrito en localStorage:", err);
  }
}

function filtrarCategoria(categoria, botonClickeado = null) {
  categoriaActiva = categoria || "todos";

  const botonesFiltro = document.querySelectorAll("[data-categoria], .filtro-btn, .btn-filtro");
  botonesFiltro.forEach((btn) => btn.classList.remove("activo", "active"));

  if (botonClickeado) {
    botonClickeado.classList.add("activo", "active");
  } else {
    const match = Array.from(botonesFiltro).find(
      (btn) => btn.dataset.categoria === categoriaActiva
    );
    if (match) match.classList.add("activo", "active");
  }

  renderizarProductos();
}

function renderizarProductos() {
  const contenedor =
    document.getElementById("productos-grid") ||
    document.getElementById("catalogo") ||
    document.querySelector(".productos-grid, .catalogo, #productos");

  if (!contenedor) return;

  const lista =
    categoriaActiva === "todos"
      ? productos
      : productos.filter((p) => p.categoria === categoriaActiva);

  if (lista.length === 0) {
    contenedor.innerHTML = "<p>No hay bolsos disponibles en esta categoría por ahora.</p>";
    return;
  }

  contenedor.innerHTML = lista
    .map(
      (prod) => `
      <article class="producto-card" data-id="${prod.id}">
        <div class="producto-img-wrap">
          ${prod.etiqueta ? `<span class="producto-etiqueta">${prod.etiqueta}</span>` : ""}
          <img
            src="${prod.img}"
            alt="${prod.nombre}"
            loading="lazy"
            onerror="this.onerror=null;this.src='logo-lia.png';"
          />
        </div>
        <div class="producto-info">
          <h3 class="producto-nombre">${prod.nombre}</h3>
          <p class="producto-desc">${prod.descripcion}</p>
          <div class="producto-pie">
            <strong class="producto-precio">${formatearCOP(prod.precio)}</strong>
            <button type="button" class="btn-agregar" onclick="agregarAlCarrito(${prod.id})">
              Agregar al carrito
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function agregarAlCarrito(idProducto) {
  const producto = productos.find((p) => p.id === Number(idProducto));
  if (!producto) return;

  const existente = carrito.find((item) => item.id === producto.id);
  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({
      id: producto.id,
      nombre: producto.nombre,
      precio: Number(producto.precio) || 0,
      img: producto.img,
      cantidad: 1
    });
  }

  guardarCarrito();
  renderizarCarrito();
  abrirCarrito();
}

function cambiarCantidad(idProducto, delta) {
  const item = carrito.find((p) => p.id === Number(idProducto));
  if (!item) return;

  item.cantidad += Number(delta);
  if (item.cantidad <= 0) {
    carrito = carrito.filter((p) => p.id !== Number(idProducto));
  }

  guardarCarrito();
  renderizarCarrito();
}

function eliminarDelCarrito(idProducto) {
  carrito = carrito.filter((p) => p.id !== Number(idProducto));
  guardarCarrito();
  renderizarCarrito();
}

function vaciarCarrito() {
  carrito = [];
  guardarCarrito();
  renderizarCarrito();
}

function abrirCarrito() {
  const panel =
    document.getElementById("carrito-panel") ||
    document.getElementById("carrito-modal") ||
    document.querySelector(".carrito-panel, .carrito-drawer, .carrito-modal");
  if (panel) {
    panel.classList.add("abierto", "open", "activo");
    panel.style.display = "block";
  }
}

function cerrarCarrito() {
  const panel =
    document.getElementById("carrito-panel") ||
    document.getElementById("carrito-modal") ||
    document.querySelector(".carrito-panel, .carrito-drawer, .carrito-modal");
  if (panel) {
    panel.classList.remove("abierto", "open", "activo");
  }
}

function renderizarCarrito() {
  const contenedor =
    document.getElementById("carrito-items") ||
    document.getElementById("lista-carrito") ||
    document.querySelector(".carrito-items");

  const totalEl =
    document.getElementById("carrito-total") ||
    document.getElementById("total-carrito") ||
    document.querySelector(".carrito-total");

  const contadorEl =
    document.getElementById("carrito-contador") ||
    document.getElementById("contador-carrito") ||
    document.querySelector(".carrito-contador");

  const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const totalPrecio = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

  if (contadorEl) {
    contadorEl.textContent = totalUnidades;
  }

  if (totalEl) {
    totalEl.textContent = formatearCOP(totalPrecio);
  }

  if (!contenedor) return;

  if (carrito.length === 0) {
    contenedor.innerHTML = `<p class="carrito-vacio">Tu carrito está vacío. ¡Agrega un bolso para empezar!</p>`;
    return;
  }

  contenedor.innerHTML = carrito
    .map(
      (item) => `
      <div class="carrito-item">
        <div class="carrito-item-info">
          <strong>${item.nombre}</strong>
          <span>${formatearCOP(item.precio)} c/u</span>
          <small>Subtotal: ${formatearCOP(item.precio * item.cantidad)}</small>
        </div>
        <div class="carrito-item-acciones">
          <button type="button" aria-label="Restar cantidad" onclick="cambiarCantidad(${item.id}, -1)">-</button>
          <span class="carrito-cant">${item.cantidad}</span>
          <button type="button" aria-label="Sumar cantidad" onclick="cambiarCantidad(${item.id}, 1)">+</button>
          <button type="button" aria-label="Eliminar producto" onclick="eliminarDelCarrito(${item.id})">✕</button>
        </div>
      </div>
    `
    )
    .join("");
}

function construirMensajeWhatsApp() {
  const lineas = carrito.map(
    (item) =>
      `• ${item.cantidad}x ${item.nombre} — ${formatearCOP(item.precio * item.cantidad)}`
  );
  const totalPrecio = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

  return [
    "Hola *LIA STORE*, quiero realizar el siguiente pedido:",
    "",
    ...lineas,
    "",
    `*Total a pagar:* ${formatearCOP(totalPrecio)}`
  ].join("\n");
}

function enviarPedidoWhatsApp() {
  if (!Array.isArray(carrito) || carrito.length === 0) {
    alert("Tu carrito está vacío. Agrega al menos un bolso antes de enviar el pedido.");
    return;
  }

  const numeroLimpio = String(WHATSAPP_NUMBER).replace(/\D/g, "");
  if (!numeroLimpio || numeroLimpio === "573000000000") {
    console.warn("Recuerda poner el número real de WhatsApp en WHATSAPP_NUMBER dentro de app.js.");
  }

  const mensaje = construirMensajeWhatsApp();
  const urlWhatsApp = `https://wa.me/${numeroLimpio}?text=${encodeURIComponent(mensaje)}`;

  const nuevaVentana = window.open(urlWhatsApp, "_blank", "noopener,noreferrer");
  if (!nuevaVentana) {
    window.location.href = urlWhatsApp;
  }
}

function conectarEventosFiltros() {
  const botones = document.querySelectorAll("[data-categoria]");
  botones.forEach((btn) => {
    btn.addEventListener("click", () => {
      filtrarCategoria(btn.dataset.categoria, btn);
    });
  });

  const btnWhatsApp =
    document.getElementById("btn-whatsapp") ||
    document.getElementById("enviar-whatsapp") ||
    document.querySelector("[data-whatsapp]");
  if (btnWhatsApp) {
    btnWhatsApp.addEventListener("click", enviarPedidoWhatsApp);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  conectarEventosFiltros();
  renderizarProductos();
  renderizarCarrito();
});
