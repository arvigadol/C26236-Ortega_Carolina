let productos = [
  {
    id: 1,
    nombre: "Polenta Dia",
    descripcion: "Polenta",
    precio: 500,
    src: "../imagenes/carrito/articulos/Polenta Dia.jpg",
    alt: "Imagen de Polenta Dia",
  },
  {
    id: 2,
    nombre: "Arroz Cañuelas",
    descripcion: "arroz",
    precio: 1000,
    src: "../imagenes/carrito/articulos/Arroz Cañuelas.jpg",
    alt: "Imagen de Arroz Cañuelas",
  },
  {
    id: 3,
    nombre: "Bizcochitos Salados",
    descripcion: "galletitas",
    precio: 550,
    src: "../imagenes/carrito/articulos/Bizcochitos Don Satur salados.jpg",
    alt: "Imagen de Bizcochitos Don Satur salados",
  },
  {
    id: 4,
    nombre: "Bizcochitos Dulces 9 de oro",
    descripcion: "galletitas",
    precio: 700,
    src: "../imagenes/carrito/articulos/Bizcochitos 9 de oro dulces.jpg",
    alt: "Imagen de Bizcochitos Dulces marca 9 de oro",
  },
  {
    id: 5,
    nombre: "Fideos Arcor",
    descripcion: "fideos",
    precio: 950,
    src: "../imagenes/carrito/articulos/Fideos Arcor.jpg",
    alt: "Imagen de Fideos Arcor",
  },
  {
    id: 6,
    nombre: "Pan Lactal Integral",
    descripcion: "pan",
    precio: 3500,
    src: "../imagenes/carrito/articulos/Pan Lactal.jpg",
    alt: "Imagen de Pan Lactal Integral",
  },
  {
    id: 7,
    nombre: "Polenta Molinos Ala",
    descripcion: "polenta",
    precio: 600,
    src: "../imagenes/carrito/articulos/Polenta Molinos Ala.jpg",
    alt: "Imagen de Polenta Molinos Ala",
  },
];

let contenedor_productos = document.getElementById("contenedor-productos");

productos.forEach(({id, nombre, descripcion, precio, src, alt}) => {
  let tarjeta = document.createElement("article");

  let titulo_tarjeta = document.createElement("h2");
  titulo_tarjeta.textContent = nombre;

  let imagen_tarjeta = document.createElement("img");
  imagen_tarjeta.className = "foto_articulo";
  imagen_tarjeta.setAttribute("src", src);
  imagen_tarjeta.setAttribute("alt", alt);

  let precio_tarjeta = document.createElement("p");
  precio_tarjeta.textContent = "Precio: " + precio;

  let boton_tarjeta = document.createElement("button");
  boton_tarjeta.textContent = "Agregar al carrito";
  boton_tarjeta.className = "btn";
  boton_tarjeta.setAttribute("type", "submit");

  let boton_descripcion = document.createElement("button");
  boton_descripcion.className = "btn-desc";
  boton_descripcion.textContent = "Ver descripción";

  let descripcion_tarjeta = document.createElement("p");
  descripcion_tarjeta.className = "p-descripcion";
  descripcion_tarjeta.textContent = descripcion;
  descripcion_tarjeta.setAttribute("hidden", "");
  //[object HTMLParagraphElement]
  console.log("Esto es descripcion_tarjeta: " + descripcion_tarjeta);

  contenedor_productos.appendChild(tarjeta);
  tarjeta.appendChild(titulo_tarjeta);
  tarjeta.appendChild(imagen_tarjeta);
  tarjeta.appendChild(precio_tarjeta);
  tarjeta.appendChild(boton_tarjeta);
  tarjeta.appendChild(boton_descripcion);
  tarjeta.appendChild(descripcion_tarjeta);
});

let botones_coleccion = document.getElementsByClassName("btn");
let botones = [...botones_coleccion];
botones.forEach((boton) => {
  boton.addEventListener("click", () => {
    console.log("Agregaste algo al carrito");
  });
});

// let botones = document.getElementById("contenedor-productos");
// botones.addEventListener("click", (evento) => {
//   if (evento.target.tagName === "BUTTON") {
//     console.slog("Agregaste algo al carrito");
//   }
// });

let botones_desc_coleccion = document.getElementsByClassName("btn-desc");
let botones_desc = [...botones_desc_coleccion];

let descripcion_coleccion = document.getElementsByClassName("p-descripcion");
let descripcion_p = [...descripcion_coleccion];

botones_desc.forEach((boton, i) => {
  boton.addEventListener("click", (evento) => {
    if (descripcion_p[i].getAttribute("hidden") === null) {
      descripcion_p[i].setAttribute("hidden", "");
      console.log("Ya no la ves");
    } else {
      descripcion_p [i].removeAttribute("hidden");
      console.log("Viste una descripción");
    }    
  });
});
