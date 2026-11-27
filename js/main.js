import {} from "./funcionesCarrito.js";
import { actualizarContador } from "./ui.js";
import { obtenerCarrito } from "./storage.js";
import { renderizar_productos } from "./productos.js";
import { renderizar_carrito } from "./carrito.js";

if (document.getElementById("main-index")) {
    document.addEventListener("DOMContentLoaded", function () {
    const carrito = obtenerCarrito();
    actualizarContador(carrito);
  });
}

if (document.getElementById("contenedor-productos")) {
  document.addEventListener("DOMContentLoaded", function () {
    const carrito = obtenerCarrito();
    renderizar_productos();
    actualizarContador(carrito);
  });
}

if (document.getElementById("contenedor-carrito")) {
  document.addEventListener("DOMContentLoaded", function () {
    const carrito = obtenerCarrito();
    renderizar_carrito();
  });
}

if (document.getElementById("main-contacto")) {
  document.addEventListener("DOMContentLoaded", function () {
    const carrito = obtenerCarrito();
    actualizarContador(carrito);
  });
}
