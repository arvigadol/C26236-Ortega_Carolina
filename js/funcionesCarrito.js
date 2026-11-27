import {
  guardarCarrito,
  obtenerCarrito,
  vaciarCarritoStorage,
} from "./storage.js";
import { actualizarContador, mostrarMensaje } from "./ui.js";

export const agregarAlCarrito = (producto) => {
  const carrito = obtenerCarrito();
  carrito.push(producto);

  guardarCarrito(carrito);
  actualizarContador(carrito);
};

export const eliminarProducto = (index) => {
  let carrito = obtenerCarrito();
  carrito.splice(index, 1);

  guardarCarrito(carrito);
  actualizarContador(carrito);
};

export const vaciarCarrito = () => {
  vaciarCarritoStorage();
  actualizarContador([]);
};
