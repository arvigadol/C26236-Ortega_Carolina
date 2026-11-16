import { agregarAlCarrito } from "./funcionesCarritos.js";

let url = "../data/productos.json";
console.log(url)

export const renderizar_productos = () => {
  
fetch(url)
.then((response) => response.json())
.then((productos) => 
  productos.forEach(
    ({ nombre, descripcion, precio, src, alt }, index, array) => {
      let contenedor_productos = document.getElementById(
        "contenedor-productos",
      );

      let tarjeta = document.createElement("article");

      let titulo_tarjeta = document.createElement("h2");
      titulo_tarjeta.textContent = nombre;

      let imagen_tarjeta = document.createElement("img");
      imagen_tarjeta.className = "foto_articulo";
      imagen_tarjeta.setAttribute("src", `../${src}`);
      imagen_tarjeta.setAttribute("alt", alt);

      let precio_tarjeta = document.createElement("p");
      precio_tarjeta.textContent = "Precio: " + precio;

      let boton_tarjeta = document.createElement("button");
      boton_tarjeta.textContent = "Agregar al carrito";
      boton_tarjeta.className = "btn";
      boton_tarjeta.setAttribute("type", "submit");
      boton_tarjeta.addEventListener("click", () => {
        const producto = array[index];
        agregarAlCarrito(producto);
      });

      let boton_descripcion = document.createElement("button");
      boton_descripcion.className = "btn-desc";
      boton_descripcion.textContent = "Ver descripción";

      let descripcion_tarjeta = document.createElement("p");
      descripcion_tarjeta.className = "p-descripcion";
      descripcion_tarjeta.textContent = descripcion;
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

      contenedor_productos.appendChild(tarjeta);
      tarjeta.appendChild(titulo_tarjeta);
      tarjeta.appendChild(imagen_tarjeta);
      tarjeta.appendChild(precio_tarjeta);
      tarjeta.appendChild(boton_tarjeta);
      tarjeta.appendChild(boton_descripcion);
      tarjeta.appendChild(descripcion_tarjeta);
    }),
  );
};
