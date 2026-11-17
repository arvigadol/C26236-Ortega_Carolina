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
  mostrarMensaje("Producto agregado al carrito");
};

//slice no sirve porque no modifica el array en localstorage. Splice tampoco porque se modifica el indice y borra cualquier cosa
export const eliminarProducto = (id) => {
  let carrito = obtenerCarrito();
  carrito = carrito.filter((producto) => Number(producto.id) !== Number(id))

  guardarCarrito(carrito);
  actualizarContador(carrito);
  mostrarMensaje("Producto eliminado");
  location.reload();
};

export const vaciarCarrito = () => {
  vaciarCarritoStorage();
  actualizarContador([]);
  mostrarMensaje("Vaciaste el carrito");
};
