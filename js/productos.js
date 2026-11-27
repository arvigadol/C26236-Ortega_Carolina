import { agregarAlCarrito } from "./funcionesCarrito.js";
import { mostrarMensaje } from "./ui.js";

const url = "../data/productos.json";

//Muestra las tarjetas de producto contenidos en productos.json
export const renderizar_productos = () => {
  fetch(url)
    .then((response) => response.json())
    .then((productos) =>
      productos.forEach(
        ({ id, nombre, descripcion, precio, src, alt }, index, array) => {
          const contenedor_productos = document.getElementById(
            "contenedor-productos",
          );

          const tarjeta = document.createElement("article");
          tarjeta.className = "articulos-catalogo";

          const titulo_tarjeta = document.createElement("h2");
          titulo_tarjeta.textContent = nombre;

          const imagen_tarjeta = document.createElement("img");
          imagen_tarjeta.className = "foto_articulo";
          imagen_tarjeta.setAttribute("src", `../${src}`);
          imagen_tarjeta.setAttribute("alt", alt);

          const precio_tarjeta = document.createElement("p");
          precio_tarjeta.textContent = "Precio: " + precio;

          const boton_tarjeta = document.createElement("button");
          boton_tarjeta.textContent = "Agregar al carrito";
          boton_tarjeta.className = "btn";
          boton_tarjeta.setAttribute("type", "submit");
          boton_tarjeta.addEventListener("click", () => {
            const producto = array[index];
            agregarAlCarrito(producto);
            mostrarMensaje(
              "¡Gracias!",
              "Agregaste un producto al carrito",
              "success",
            );
          });

          const boton_descripcion = document.createElement("button");
          boton_descripcion.className = "btn-desc";
          boton_descripcion.textContent = "Ver descripción";

          boton_descripcion.addEventListener("click", () => {
            mostrarMensaje(nombre, descripcion, "info");
          });

          tarjeta.appendChild(titulo_tarjeta);
          tarjeta.appendChild(imagen_tarjeta);
          tarjeta.appendChild(precio_tarjeta);
          tarjeta.appendChild(boton_tarjeta);
          tarjeta.appendChild(boton_descripcion);

          contenedor_productos.appendChild(tarjeta);
        },
      ),
    )
    .catch((error) => console.log(error));
};
