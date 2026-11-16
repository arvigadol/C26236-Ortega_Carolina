import { renderizar_carrito } from "./carrito.js";

const KEY = "carrito";

export const guardarCarrito = (carrito) => {
  localStorage.setItem(KEY, JSON.stringify(carrito));
};

export const obtenerCarrito = () => {
  return JSON.parse(localStorage.getItem(KEY)) || [];
};

export const vaciarCarritoStorage = (carrito) => {
  localStorage.removeItem(KEY);
  renderizar_carrito();
};
