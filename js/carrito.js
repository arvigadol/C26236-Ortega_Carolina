import { obtenerCarrito } from "./storage.js";
import { vaciarCarrito, eliminarProducto } from "./funcionesCarrito.js";
import { actualizarContador, mostrarMensaje } from "./ui.js";

export const renderizar_carrito = () => {
  let carrito = obtenerCarrito();
  actualizarContador(carrito);

  let contenedor_carrito = document.getElementById("contenedor-carrito");
  contenedor_carrito.innerHTML = "";

  if (actualizarContador(carrito).textContent === "0") {
    let carrito_vacio = document.createElement("h2");
    carrito_vacio.className = "h2-vacio";
    carrito_vacio.id = "h2-vacio";
    carrito_vacio.textContent =
      "¡Carrito vacío! Agregá lo que quieras desde la sección Productos";
    contenedor_carrito.append(carrito_vacio);
  } else {
    carrito.forEach((producto, index) => {
      let tarjeta = document.createElement("article");

      let titulo_tarjeta = document.createElement("h2");
      titulo_tarjeta.textContent = producto.nombre;

      let imagen_tarjeta = document.createElement("img");
      imagen_tarjeta.className = "foto_articulo";
      imagen_tarjeta.setAttribute("src", `../${producto.src}`);
      imagen_tarjeta.setAttribute("alt", producto.alt);

      let precio_tarjeta = document.createElement("p");
      precio_tarjeta.textContent = "Precio: " + producto.precio;

      let boton_descripcion = document.createElement("button");
      boton_descripcion.className = "btn-desc";
      boton_descripcion.textContent = "Ver descripción";

      let descripcion_tarjeta = document.createElement("p");
      descripcion_tarjeta.className = "p-descripcion";
      descripcion_tarjeta.textContent = producto.descripcion;
      descripcion_tarjeta.setAttribute("hidden", "");

      boton_descripcion.addEventListener("click", () => {
        if (descripcion_tarjeta.getAttribute("hidden") === null) {
          descripcion_tarjeta.setAttribute("hidden", "");
          console.log("Ya no la ves");
        } else {
          descripcion_tarjeta.removeAttribute("hidden");
          console.log("Viste una descripción");
        }
      });

      let boton_eliminar = document.createElement("button");
      boton_eliminar.className = "btn-eliminar";
      boton_eliminar.textContent = "Eliminar";
      boton_eliminar.addEventListener("click", () => {
        eliminarProducto(producto.id);
        tarjeta.remove();
        renderizar_carrito();
      });

      contenedor_carrito.appendChild(tarjeta);
      tarjeta.appendChild(titulo_tarjeta);
      tarjeta.appendChild(imagen_tarjeta);
      tarjeta.appendChild(precio_tarjeta);
      tarjeta.appendChild(boton_eliminar);
      tarjeta.appendChild(boton_descripcion);
      tarjeta.appendChild(descripcion_tarjeta);
    });
  }
};

export const accionesCarrito = () => {
  let contenedor_acciones = document.getElementById("acciones-carrito");
  contenedor_acciones.innerHTML = "";

  let boton_eliminar_todo = document.createElement("button");
  boton_eliminar_todo.className = "btn-eliminar-todo";
  boton_eliminar_todo.textContent = "Vaciar carrito";
  boton_eliminar_todo.addEventListener("click", () => {
    vaciarCarrito();
    alert("Vaciaste el carrito");
    location.reload();
  });

  let boton_finalizar_compra = document.createElement("button");
  boton_finalizar_compra.className = "btn-finalizar";
  boton_finalizar_compra.textContent = "Finalizar compra";
  boton_finalizar_compra.addEventListener("click", () => {
    mostrarMensaje("Para finalizar la compra, abonarás el carrito");
  });

  let total = "suma precios";

  let total_compra = document.createElement("p");
  total_compra.className = "p-totalCompra";
  total_compra.textContent = `El total de tu compra es: ${total}`;

  contenedor_acciones.append(
    boton_eliminar_todo,
    boton_finalizar_compra,
    total_compra,
  );
};
