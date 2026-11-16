export const actualizarContador = (carrito) => {
  const contador = document.getElementById("contador-carrito");
  if (contador) {
    contador.textContent = carrito.length || "0";
  }
  return contador;
};

export const mostrarMensaje = (texto) => {
  alert(texto);
};
