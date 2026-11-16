import {} from "./funcionesCarritos.js";
import { actualizarContador } from "./ui.js";
import { obtenerCarrito } from "./storage.js";
import { renderizar_productos } from "./productos.js";
import { accionesCarrito, renderizar_carrito } from "./carrito.js";

if (document.getElementById("contenedor-productos")) {
  document.addEventListener("DOMContentLoaded", function () {
    const carrito = obtenerCarrito();
    renderizar_productos();
    actualizarContador(carrito);
  });
}

if (document.getElementById("contenedor-carrito")) {
  document.addEventListener("DOMContentLoaded", function () {
    renderizar_carrito();
    const carrito = obtenerCarrito();
    if (carrito.length !== 0) {
      accionesCarrito();
    }
  });
}
