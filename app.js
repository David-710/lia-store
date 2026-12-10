const WHATSAPP_NUMBER = "3144606534";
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
  ,{
    id: 7,
    nombre: "Bolso Estilo Instagram 3",
    categoria: "manos-libres",
    etiqueta: "Destacado",
    descripcion: "Modelo de la colección de LIA STORE.",
    precio: 65000,
    img: "img/bolso-3.jpeg"
  }
  ,{
    id: 8,
    nombre: "Bolso Estilo Instagram 4",
    categoria: "manos-libres",
    etiqueta: "Destacado",
    descripcion: "Modelo de la colección de LIA STORE.",
    precio: 80000,
    img: "img/bolso-4.jpeg"
  }
  ,{
    id: 9,
    nombre: "Bolso Estilo Instagram 5",
    categoria: "manos-libres",
    etiqueta: "Destacado",
    descripcion: "Modelo de la colección de LIA STORE.",
    precio: 70000,
    img: "img/bolso-5.jpeg"
  }
  ,{
    id: 10,
    nombre: "Bolso Estilo Instagram 6",
    categoria: "manos-libres",
    etiqueta: "Destacado",
    descripcion: "Modelo de la colección de LIA STORE.",
    precio: 95000,
    img: "img/bolso-6.jpeg"
  }
];

let carrito = cargarCarrito();
let categoriaActiva = "todos";

function inyectarEstilosBase() {
  if (document.getElementById("lia-estilos-base")) return;
  const style = document.createElement("style");
  style.id = "lia-estilos-base";
  style.textContent = `
    :root {
      --lia-bg: #faf7f5;
      --lia-card: #ffffff;
      --lia-ink: #1e1b18;
      --lia-muted: #6b625b;
      --lia-accent: #1e1b18;
      --lia-accent-soft: #f2ece6;
      --lia-border: #e8dfd7;
      --lia-danger: #9e2a2b;
      --lia-radius: 16px;
      --lia-shadow: 0 10px 28px rgba(30, 27, 24, 0.06);
    }

    #productos-grid.lia-grid,
    #catalogo.lia-grid,
    .lia-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 22px;
      padding: 20px 0;
      align-items: stretch;
    }

    .lia-card {
      background: var(--lia-card);
      border: 1px solid var(--lia-border);
      border-radius: var(--lia-radius);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      box-shadow: var(--lia-shadow);
      transition: transform 0.22s ease, box-shadow 0.22s ease;
    }

    .lia-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 16px 34px rgba(30, 27, 24, 0.1);
    }

    .lia-img-box {
      position: relative;
      width: 100%;
      aspect-ratio: 4 / 4;
      background: var(--lia-accent-soft);
      overflow: hidden;
    }

    .lia-img-box img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transition: transform 0.3s ease;
    }

    .lia-card:hover .lia-img-box img {
      transform: scale(1.04);
    }

    .lia-badge {
      position: absolute;
      top: 12px;
      left: 12px;
      background: rgba(30, 27, 24, 0.86);
      color: #fff;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.4px;
      padding: 5px 10px;
      border-radius: 999px;
      backdrop-filter: blur(4px);
    }

    .lia-card-body {
      padding: 16px 18px 18px;
      display: flex;
      flex-direction: column;
      flex: 1;
      gap: 8px;
    }

    .lia-card-title {
      margin: 0;
      font-size: 17px;
      font-weight: 700;
      color: var(--lia-ink);
    }

    .lia-card-desc {
      margin: 0;
      font-size: 13.5px;
      line-height: 1.45;
      color: var(--lia-muted);
      flex: 1;
    }

    .lia-card-foot {
      margin-top: 10px;
      padding-top: 12px;
      border-top: 1px solid var(--lia-border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    .lia-price {
      font-size: 16px;
      font-weight: 700;
      color: var(--lia-ink);
    }

    .lia-btn-add {
      background: var(--lia-accent);
      color: #fff;
      border: none;
      border-radius: 10px;
      padding: 9px 14px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      transition: opacity 0.2s ease, transform 0.15s ease;
    }

    .lia-btn-add:hover {
      opacity: 0.9;
    }

    .lia-btn-add:active {
      transform: scale(0.97);
    }

    .lia-fab-cart {
      position: fixed;
      right: 20px;
      bottom: 20px;
      z-index: 998;
      background: var(--lia-ink);
      color: #fff;
      border: 1px solid rgba(255, 255, 255, 0.14);
      border-radius: 999px;
      padding: 12px 18px;
      font-size: 14px;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 10px;
      box-shadow: 0 12px 28px rgba(30, 27, 24, 0.22);
      cursor: pointer;
      transition: transform 0.2s ease;
    }

    .lia-fab-cart:hover {
      transform: translateY(-2px);
    }

    .lia-fab-badge {
      background: #fff;
      color: var(--lia-ink);
      border-radius: 999px;
      min-width: 22px;
      height: 22px;
      padding: 0 6px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
      font-weight: 700;
    }

    .lia-cart-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(20, 17, 15, 0.45);
      backdrop-filter: blur(2px);
      z-index: 999;
      display: none;
      justify-content: flex-end;
    }

    .lia-cart-backdrop.abierto {
      display: flex;
    }

    .lia-cart-drawer {
      width: 100%;
      max-width: 400px;
      height: 100%;
      background: var(--lia-bg);
      color: var(--lia-ink);
      display: flex;
      flex-direction: column;
      box-shadow: -12px 0 36px rgba(30, 27, 24, 0.16);
    }

    .lia-cart-header {
      padding: 18px 20px;
      background: var(--lia-card);
      border-bottom: 1px solid var(--lia-border);
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .lia-cart-header h3 {
      margin: 0;
      font-size: 18px;
      font-weight: 700;
    }

    .lia-btn-close {
      background: var(--lia-accent-soft);
      color: var(--lia-ink);
      border: none;
      width: 34px;
      height: 34px;
      border-radius: 10px;
      font-size: 16px;
      cursor: pointer;
    }

    .lia-cart-body {
      flex: 1;
      overflow-y: auto;
      padding: 16px 20px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .lia-cart-empty {
      text-align: center;
      color: var(--lia-muted);
      margin-top: 40px;
      font-size: 14.5px;
    }

    .lia-cart-item {
      background: var(--lia-card);
      border: 1px solid var(--lia-border);
      border-radius: 14px;
      padding: 12px;
      display: flex;
      gap: 12px;
      align-items: center;
    }

    .lia-cart-thumb {
      width: 62px;
      height: 62px;
      border-radius: 10px;
      object-fit: cover;
      background: var(--lia-accent-soft);
      flex-shrink: 0;
    }

    .lia-cart-meta {
      flex: 1;
      min-width: 0;
    }

    .lia-cart-name {
      font-size: 14.5px;
      font-weight: 700;
      color: var(--lia-ink);
      margin: 0 0 3px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .lia-cart-sub {
      font-size: 12.5px;
      color: var(--lia-muted);
      margin: 0 0 8px;
    }

    .lia-cart-actions {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .lia-qty-box {
      display: inline-flex;
      align-items: center;
      border: 1px solid var(--lia-border);
      border-radius: 8px;
      background: var(--lia-bg);
      overflow: hidden;
    }

    .lia-qty-btn {
      width: 28px;
      height: 28px;
      border: none;
      background: transparent;
      color: var(--lia-ink);
      font-size: 15px;
      font-weight: 700;
      cursor: pointer;
    }

    .lia-qty-btn:hover {
      background: var(--lia-accent-soft);
    }

    .lia-qty-val {
      padding: 0 9px;
      font-size: 13px;
      font-weight: 700;
    }

    .lia-btn-remove {
      background: transparent;
      color: var(--lia-danger);
      border: 1px solid rgba(158, 42, 43, 0.25);
      border-radius: 8px;
      padding: 5px 10px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.18s ease, color 0.18s ease;
    }

    .lia-btn-remove:hover {
      background: var(--lia-danger);
      color: #fff;
    }

    .lia-cart-footer {
      padding: 16px 20px 20px;
      background: var(--lia-card);
      border-top: 1px solid var(--lia-border);
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .lia-cart-total-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 16px;
      font-weight: 700;
    }

    .lia-cart-footer-btns {
      display: flex;
      gap: 10px;
    }

    .lia-btn-clear {
      background: var(--lia-accent-soft);
      color: var(--lia-ink);
      border: none;
      border-radius: 12px;
      padding: 12px 14px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
    }

    .lia-btn-wa {
      flex: 1;
      background: #1b7f4b;
      color: #fff;
      border: none;
      border-radius: 12px;
      padding: 12px 16px;
      font-size: 14px;
      font-weight: 700;
      cursor: pointer;
      transition: opacity 0.2s ease;
    }

    .lia-btn-wa:hover {
      opacity: 0.92;
    }
  `;
  document.head.appendChild(style);
}

function asegurarUIEnPagina() {
  inyectarEstilosBase();

  let grid =
    document.getElementById("productos-grid") ||
    document.getElementById("catalogo") ||
    document.getElementById("lista-productos") ||
    document.querySelector(".productos-grid, .catalogo, #productos, .grid-productos");

  if (!grid) {
    const destino = document.querySelector("main") || document.body;
    grid = document.createElement("section");
    grid.id = "productos-grid";
    destino.appendChild(grid);
  }
  grid.classList.add("lia-grid");

  let backdrop = document.getElementById("lia-cart-backdrop");
  if (!backdrop) {
    backdrop = document.createElement("div");
    backdrop.id = "lia-cart-backdrop";
    backdrop.className = "lia-cart-backdrop";
    backdrop.innerHTML = `
      <aside class="lia-cart-drawer" role="dialog" aria-label="Carrito de compras">
        <div class="lia-cart-header">
          <h3>Tu carrito · LIA STORE</h3>
          <button type="button" class="lia-btn-close" aria-label="Cerrar carrito" onclick="cerrarCarrito()">✕</button>
        </div>
        <div id="carrito-items" class="lia-cart-body"></div>
        <div class="lia-cart-footer">
          <div class="lia-cart-total-row">
            <span>Total</span>
            <strong id="carrito-total">$0</strong>
          </div>
          <div class="lia-cart-footer-btns">
            <button type="button" class="lia-btn-clear" onclick="vaciarCarrito()">Vaciar</button>
            <button type="button" id="btn-whatsapp" class="lia-btn-wa" onclick="enviarPedidoWhatsApp()">
              Pedir por WhatsApp
            </button>
          </div>
        </div>
      </aside>
    `;
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) cerrarCarrito();
    });
    document.body.appendChild(backdrop);
  }

  let fab = document.getElementById("lia-fab-cart");
  if (!fab) {
    fab = document.createElement("button");
    fab.id = "lia-fab-cart";
    fab.type = "button";
    fab.className = "lia-fab-cart";
    fab.onclick = abrirCarrito;
    fab.innerHTML = `
      <span>Carrito</span>
      <span id="carrito-contador" class="lia-fab-badge">0</span>
    `;
    document.body.appendChild(fab);
  }
}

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
    console.error("Error cargando carrito:", err);
    return [];
  }
}

function guardarCarrito() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(carrito));
  } catch (err) {
    console.error("Error guardando carrito:", err);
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
  asegurarUIEnPagina();
  const grid =
    document.getElementById("productos-grid") ||
    document.getElementById("catalogo") ||
    document.querySelector(".lia-grid");

  if (!grid) return;

  const lista =
    categoriaActiva === "todos"
      ? productos
      : productos.filter((p) => p.categoria === categoriaActiva);

  if (lista.length === 0) {
    grid.innerHTML = `<p class="lia-cart-empty">No hay bolsos disponibles en esta categoría.</p>`;
    return;
  }

  grid.innerHTML = lista
    .map(
      (prod) => `
      <article class="lia-card" data-id="${prod.id}">
        <div class="lia-img-box">
          ${prod.etiqueta ? `<span class="lia-badge">${prod.etiqueta}</span>` : ""}
          <img
            src="${prod.img}"
            alt="${prod.nombre}"
            loading="lazy"
            onerror="this.onerror=null;this.src='logo-lia.png';"
          />
        </div>
        <div class="lia-card-body">
          <h3 class="lia-card-title">${prod.nombre}</h3>
          <p class="lia-card-desc">${prod.descripcion}</p>
          <div class="lia-card-foot">
            <strong class="lia-price">${formatearCOP(prod.precio)}</strong>
            <button type="button" class="lia-btn-add" onclick="agregarAlCarrito(${prod.id})">
              + Agregar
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
  asegurarUIEnPagina();
  const backdrop = document.getElementById("lia-cart-backdrop");
  if (backdrop) backdrop.classList.add("abierto");
}

function cerrarCarrito() {
  const backdrop = document.getElementById("lia-cart-backdrop");
  if (backdrop) backdrop.classList.remove("abierto");
}

function renderizarCarrito() {
  asegurarUIEnPagina();

  const contenedor = document.getElementById("carrito-items");
  const totalEl = document.getElementById("carrito-total");
  const contadorEl = document.getElementById("carrito-contador");

  const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const totalPrecio = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

  if (contadorEl) contadorEl.textContent = totalUnidades;
  if (totalEl) totalEl.textContent = formatearCOP(totalPrecio);
  if (!contenedor) return;

  if (carrito.length === 0) {
    contenedor.innerHTML = `<p class="lia-cart-empty">Tu carrito está vacío. Toca "+ Agregar" en cualquier bolso.</p>`;
    return;
  }

  contenedor.innerHTML = carrito
    .map(
      (item) => `
      <div class="lia-cart-item">
        <img
          src="${item.img}"
          alt="${item.nombre}"
          class="lia-cart-thumb"
          onerror="this.onerror=null;this.src='logo-lia.png';"
        />
        <div class="lia-cart-meta">
          <h4 class="lia-cart-name">${item.nombre}</h4>
          <p class="lia-cart-sub">${formatearCOP(item.precio)} c/u · Subtotal: ${formatearCOP(item.precio * item.cantidad)}</p>
          <div class="lia-cart-actions">
            <div class="lia-qty-box">
              <button type="button" class="lia-qty-btn" aria-label="Restar cantidad" onclick="cambiarCantidad(${item.id}, -1)">-</button>
              <span class="lia-qty-val">${item.cantidad}</span>
              <button type="button" class="lia-qty-btn" aria-label="Sumar cantidad" onclick="cambiarCantidad(${item.id}, 1)">+</button>
            </div>
            <button type="button" class="lia-btn-remove" onclick="eliminarDelCarrito(${item.id})">Eliminar</button>
          </div>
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

  const btnWhatsApp = document.getElementById("btn-whatsapp");
  if (btnWhatsApp) {
    btnWhatsApp.addEventListener("click", enviarPedidoWhatsApp);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  conectarEventosFiltros();
  renderizarProductos();
  renderizarCarrito();
});