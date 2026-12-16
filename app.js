/* =========================================================
   LIA STORE - CATÁLOGO PREMIUM, VISTA RÁPIDA Y WHATSAPP
   ========================================================= */

const WHATSAPP_NUMBER = "573144606534";
const STORAGE_KEY = "lia_store_carrito_v1";

const CATEGORY_LABELS = {
  "manos-libres": "Manos Libres",
  tote: "Tote Bags",
  mochilas: "Mochilas",
  fiesta: "Fiesta"
};

const productos = [
  {
    id: 1,
    nombre: "Bolso Crossbody Siena",
    categoria: "manos-libres",
    etiqueta: "Top ventas",
    descripcion: "Práctico y ligero con correa ajustable para acompañarte cada día.",
    precio: 85000,
    img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 2,
    nombre: "Tote Bag Minimal Roma",
    categoria: "tote",
    etiqueta: "Nuevo",
    descripcion: "Espacioso y estructurado, ideal para trabajo, estudio o salidas.",
    precio: 110000,
    img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 3,
    nombre: "Mochila Urbana Milán",
    categoria: "mochilas",
    etiqueta: "Versátil",
    descripcion: "Cómoda y moderna para llevar tus esenciales con libertad.",
    precio: 95000,
    img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 4,
    nombre: "Clutch Noche Gala",
    categoria: "fiesta",
    etiqueta: "Especial",
    descripcion: "Diseño elegante pensado para cenas, eventos y ocasiones especiales.",
    precio: 75000,
    img: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 5,
    nombre: "Bolso Acolchado Crema",
    categoria: "manos-libres",
    etiqueta: "Nuevo",
    descripcion: "Detalle acolchado con broche metálico y correa delgada.",
    precio: 88000,
    img: "img/bolso-1.jpeg",
    fallback: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 6,
    nombre: "Bolso Estilo Instagram 2",
    categoria: "manos-libres",
    etiqueta: "Destacado",
    descripcion: "Modelo exclusivo de la colección de LIA STORE.",
    precio: 92000,
    img: "img/bolso-2.jpeg",
    fallback: "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 7,
    nombre: "Bolso Estilo Instagram 3",
    categoria: "manos-libres",
    etiqueta: "Destacado",
    descripcion: "Diseño compacto y chic de la colección de LIA STORE.",
    precio: 65000,
    img: "img/bolso-3.jpeg",
    fallback: "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 8,
    nombre: "Bolso Estilo Instagram 4",
    categoria: "manos-libres",
    etiqueta: "Destacado",
    descripcion: "Silueta moderna con acabados finos de LIA STORE.",
    precio: 80000,
    img: "img/bolso-4.jpeg",
    fallback: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 9,
    nombre: "Bolso Estilo Instagram 5",
    categoria: "manos-libres",
    etiqueta: "Destacado",
    descripcion: "Modelo versátil ideal para combinar con cualquier outfit.",
    precio: 70000,
    img: "img/bolso-5.jpeg",
    fallback: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 10,
    nombre: "Bolso Estilo Instagram 6",
    categoria: "manos-libres",
    etiqueta: "Destacado",
    descripcion: "Edición especial de la colección de LIA STORE.",
    precio: 95000,
    img: "img/bolso-6.jpeg",
    fallback: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=800&q=85"
  }
];

let carrito = cargarCarrito();
let categoriaActiva = "todos";
let busqueda = "";
let ordenActivo = "destacados";
let productoVistaRapida = null;

// =========================================================
// UTILIDADES
// =========================================================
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
  } catch {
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

function mostrarToast(texto) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = texto;
  toast.classList.add("show");
  clearTimeout(window.__liaToastTimer);
  window.__liaToastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

// =========================================================
// RENDER DE CATÁLOGO
// =========================================================
function renderizarProductos() {
  const grid = document.getElementById("products-grid");
  if (!grid) return;

  const q = busqueda.trim().toLowerCase();
  let lista = productos.filter((p) => {
    const matchCat = categoriaActiva === "todos" || p.categoria === categoriaActiva;
    const matchSearch =
      p.nombre.toLowerCase().includes(q) ||
      p.descripcion.toLowerCase().includes(q) ||
      (CATEGORY_LABELS[p.categoria] || "").toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  if (ordenActivo === "precio-asc") {
    lista = [...lista].sort((a, b) => a.precio - b.precio);
  } else if (ordenActivo === "precio-desc") {
    lista = [...lista].sort((a, b) => b.precio - a.precio);
  }

  if (lista.length === 0) {
    grid.innerHTML = `<p class="empty-state">No encontramos bolsos que coincidan con tu búsqueda.</p>`;
    return;
  }

  grid.innerHTML = lista
    .map((prod) => {
      const fallbackImg = prod.fallback || "logo-lia.png";
      return `
        <article class="product-card" data-id="${prod.id}">
          <div class="product-media" data-quickview="${prod.id}">
            ${prod.etiqueta ? `<span class="product-badge">${prod.etiqueta}</span>` : ""}
            <img
              src="${prod.img}"
              alt="${prod.nombre}"
              loading="lazy"
              onerror="this.onerror=null;this.src='${fallbackImg}';"
            />
            <button type="button" class="quickview-pill" data-quickview="${prod.id}">
              Vista rápida
            </button>
          </div>

          <div class="product-body">
            <span class="product-cat">${CATEGORY_LABELS[prod.categoria] || prod.categoria}</span>
            <h3 class="product-title" data-quickview="${prod.id}">${prod.nombre}</h3>
            <p class="product-desc">${prod.descripcion}</p>
            <div class="product-foot">
              <strong class="product-price">${formatearCOP(prod.precio)}</strong>
              <button type="button" class="btn-add" data-add="${prod.id}">
                + Agregar
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  grid.querySelectorAll("[data-add]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      agregarAlCarrito(Number(btn.dataset.add));
    });
  });

  grid.querySelectorAll("[data-quickview]").forEach((el) => {
    el.addEventListener("click", () => abrirVistaRapida(Number(el.dataset.quickview)));
  });
}

function seleccionarCategoria(categoria) {
  categoriaActiva = categoria || "todos";
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.category === categoriaActiva);
  });
  renderizarProductos();
}

// =========================================================
// VISTA RÁPIDA (MODAL)
// =========================================================
function abrirVistaRapida(idProducto) {
  const prod = productos.find((p) => p.id === idProducto);
  if (!prod) return;
  productoVistaRapida = prod;

  const imgEl = document.getElementById("qv-img");
  imgEl.src = prod.img;
  imgEl.alt = prod.nombre;
  imgEl.onerror = () => {
    imgEl.onerror = null;
    imgEl.src = prod.fallback || "logo-lia.png";
  };

  document.getElementById("qv-badge").textContent =
    prod.etiqueta || CATEGORY_LABELS[prod.categoria] || "Colección";
  document.getElementById("qv-title").textContent = prod.nombre;
  document.getElementById("qv-price").textContent = formatearCOP(prod.precio);
  document.getElementById("qv-desc").textContent = prod.descripcion;

  const modal = document.getElementById("quickview-modal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function cerrarVistaRapida() {
  const modal = document.getElementById("quickview-modal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

// =========================================================
// CARRITO
// =========================================================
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
      fallback: producto.fallback || "logo-lia.png",
      cantidad: 1
    });
  }

  guardarCarrito();
  renderizarCarrito();
  mostrarToast(`"${producto.nombre}" agregado al carrito`);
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
  document.getElementById("cart-drawer").classList.add("open");
  document.getElementById("overlay").classList.add("open");
}

function cerrarCarrito() {
  document.getElementById("cart-drawer").classList.remove("open");
  document.getElementById("overlay").classList.remove("open");
}

function renderizarCarrito() {
  const contenedor = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total-price");
  const contadorEl = document.getElementById("cart-count");

  const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const totalPrecio = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

  if (contadorEl) contadorEl.textContent = totalUnidades;
  if (totalEl) totalEl.textContent = formatearCOP(totalPrecio);
  if (!contenedor) return;

  if (carrito.length === 0) {
    contenedor.innerHTML = `<p class="empty-state">Tu carrito está vacío. Agrega tus bolsos favoritos.</p>`;
    return;
  }

  contenedor.innerHTML = carrito
    .map(
      (item) => `
      <div class="cart-item">
        <img
          src="${item.img}"
          alt="${item.nombre}"
          class="cart-thumb"
          onerror="this.onerror=null;this.src='${item.fallback || "logo-lia.png"}';"
        />
        <div class="cart-meta">
          <div class="cart-name">${item.nombre}</div>
          <div class="cart-sub">${formatearCOP(item.precio)} c/u · ${formatearCOP(item.precio * item.cantidad)}</div>
          <div class="cart-item-actions">
            <div class="qty-box">
              <button type="button" class="qty-btn" data-qty-minus="${item.id}" aria-label="Restar">-</button>
              <span class="qty-val">${item.cantidad}</span>
              <button type="button" class="qty-btn" data-qty-plus="${item.id}" aria-label="Sumar">+</button>
            </div>
            <button type="button" class="btn-remove" data-remove="${item.id}">Eliminar</button>
          </div>
        </div>
      </div>
    `
    )
    .join("");

  contenedor.querySelectorAll("[data-qty-minus]").forEach((btn) => {
    btn.addEventListener("click", () => cambiarCantidad(Number(btn.dataset.qtyMinus), -1));
  });
  contenedor.querySelectorAll("[data-qty-plus]").forEach((btn) => {
    btn.addEventListener("click", () => cambiarCantidad(Number(btn.dataset.qtyPlus), 1));
  });
  contenedor.querySelectorAll("[data-remove]").forEach((btn) => {
    btn.addEventListener("click", () => eliminarDelCarrito(Number(btn.dataset.remove)));
  });
}

// =========================================================
// WHATSAPP CHECKOUT
// =========================================================
function enviarPedidoWhatsApp() {
  if (carrito.length === 0) {
    mostrarToast("Agrega al menos un bolso antes de pedir.");
    return;
  }

  const lineas = carrito.map(
    (item) => `• ${item.cantidad}x ${item.nombre} — ${formatearCOP(item.precio * item.cantidad)}`
  );
  const totalPrecio = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

  const mensaje = [
    "Hola *LIA STORE* ✨, quiero realizar el siguiente pedido:",
    "",
    ...lineas,
    "",
    `*Total estimado:* ${formatearCOP(totalPrecio)}`
  ].join("\n");

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

// =========================================================
// INICIALIZACIÓN
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
  // Filtros
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => seleccionarCategoria(btn.dataset.category));
  });

  // Tarjetas visuales de categoría
  document.querySelectorAll("[data-jump-category]").forEach((card) => {
    card.addEventListener("click", () => {
      seleccionarCategoria(card.dataset.jumpCategory);
      document.getElementById("coleccion").scrollIntoView({ behavior: "smooth" });
    });
  });

  // Buscador y orden
  document.getElementById("search-input").addEventListener("input", (e) => {
    busqueda = e.target.value;
    renderizarProductos();
  });

  document.getElementById("sort-select").addEventListener("change", (e) => {
    ordenActivo = e.target.value;
    renderizarProductos();
  });

  // Carrito drawer
  document.getElementById("open-cart-btn").addEventListener("click", abrirCarrito);
  document.getElementById("close-cart-btn").addEventListener("click", cerrarCarrito);
  document.getElementById("overlay").addEventListener("click", cerrarCarrito);
  document.getElementById("clear-cart-btn").addEventListener("click", vaciarCarrito);
  document.getElementById("whatsapp-checkout-btn").addEventListener("click", enviarPedidoWhatsApp);

  // Modal vista rápida
  document.getElementById("close-quickview").addEventListener("click", cerrarVistaRapida);
  document.getElementById("quickview-modal").addEventListener("click", (e) => {
    if (e.target.id === "quickview-modal") cerrarVistaRapida();
  });
  document.getElementById("qv-add-btn").addEventListener("click", () => {
    if (productoVistaRapida) {
      agregarAlCarrito(productoVistaRapida.id);
      cerrarVistaRapida();
      abrirCarrito();
    }
  });

  renderizarProductos();
  renderizarCarrito();
});
