import { obtenerCarrito } from "./storage.js";
import { vaciarCarrito, eliminarProducto } from "./funcionesCarrito.js";
import { actualizarContador, mostrarMensaje } from "./ui.js";

//Muestra las tarjetas y botones del carrito, si corresponde
export const renderizar_carrito = () => {
  const carrito = obtenerCarrito();
  actualizarContador(carrito);

  const contenedor_carrito = document.getElementById("contenedor-carrito");
  contenedor_carrito.innerHTML = "";

  const contenedor_acciones = document.getElementById("acciones-carrito");
  contenedor_acciones.innerHTML = "";

    const contenedor_vacio = document.getElementById("carrito-vacio");
  contenedor_acciones.innerHTML = "";

  if (carrito.length === 0) {
    const carrito_vacio = document.createElement("h2");
    carrito_vacio.className = "h2-vacio";
    carrito_vacio.className = "carrito-vacio";
    carrito_vacio.id = "h2-vacio";
    carrito_vacio.textContent =
      "¡Carrito vacío! Agregá lo que quieras desde la sección Catálogo";
    contenedor_vacio.append(carrito_vacio);
    return;
  }
  //Crea las tarjetas
  carrito.forEach((producto, index) => {
    const tarjeta = document.createElement("article");

    const titulo_tarjeta = document.createElement("h2");
    titulo_tarjeta.textContent = producto.nombre;

    const imagen_tarjeta = document.createElement("img");
    imagen_tarjeta.className = "foto_articulo";
    imagen_tarjeta.setAttribute("src", `../${producto.src}`);
    imagen_tarjeta.setAttribute("alt", producto.alt);

    const precio_tarjeta = document.createElement("p");
    precio_tarjeta.textContent = "Precio: " + producto.precio;

    const boton_descripcion = document.createElement("button");
    boton_descripcion.className = "btn-desc";
    boton_descripcion.textContent = "Ver descripción";

    boton_descripcion.addEventListener("click", () => {
      mostrarMensaje(producto.nombre, producto.descripcion, "info");
    });

    const boton_eliminar = document.createElement("button");
    boton_eliminar.className = "btn-eliminar";
    boton_eliminar.textContent = "Eliminar";
    boton_eliminar.addEventListener("click", () => {
      mostrarMensaje(
        "¡Producto eliminado!",
        "Podes seguir eligiendo productos desde la sección Catálogo",
        "error",
      );
      tarjeta.remove();
      eliminarProducto(index);
      renderizar_carrito();
    });

    tarjeta.appendChild(titulo_tarjeta);
    tarjeta.appendChild(imagen_tarjeta);
    tarjeta.appendChild(precio_tarjeta);
    tarjeta.appendChild(boton_descripcion);
    tarjeta.appendChild(boton_eliminar);

    contenedor_carrito.appendChild(tarjeta);
  });
  //Si hay productos agregados, crea el botón para vaciar el carrito
  const boton_eliminar_todo = document.createElement("button");
  boton_eliminar_todo.className = "btn-eliminar-todo";
  boton_eliminar_todo.textContent = "Vaciar carrito";
  boton_eliminar_todo.addEventListener("click", () => {
    Swal.fire({
      title: "¿Estás segurx de que querés vaciar el carrito?",
      text: "Esta acción no se puede deshacer",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "¡Si, elminar!",
    }).then((result) => {
      if (!result.isConfirmed) {
        return;
      } else
        Swal.fire({
          title: "¡Carrito eliminado!",
          icon: "success",
        });
      vaciarCarrito();
    });

    renderizar_carrito();
  });
  //Si hay productos agregados, crea el botón para nos llevaría a pagar
  const boton_finalizar_compra = document.createElement("button");
  boton_finalizar_compra.className = "btn-finalizar";
  boton_finalizar_compra.textContent = "Finalizar compra";
  boton_finalizar_compra.addEventListener("click", () => {
    Swal.fire({
      title:
        "Para finalizar la comprar, por favor, hacé click sobre el botón Pagar",
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: `Pagar`,
      denyButtonText: `Seguir comprando`,
    }).then((result) => {
      /* Read more about isConfirmed, isDenied below */
      if (result.isConfirmed) {
        Swal.fire("¡Carrito abonado!", "", "success");
        vaciarCarrito();
      } else if (result.isDenied)
        Swal.fire(
          "Podes agragar más productos en la sección Catálogo",
          "",
          "info",
        );
      return;
    });
    renderizar_carrito();
  });

  const total = carrito.reduce((acumulador, valorActual) => {
    return acumulador + valorActual.precio;
  }, 0);

  //Si hay productos agregados, muestra el total acumulado
  const total_compra = document.createElement("p");
  total_compra.className = "p-totalCompra";
  total_compra.textContent = `El total de tu compra es: $${total}`;

  contenedor_acciones.append(
    boton_eliminar_todo,
    boton_finalizar_compra,
    total_compra,
  );
};
