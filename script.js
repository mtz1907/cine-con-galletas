// script.js

window.addEventListener("DOMContentLoaded", () => {
  const cartBtn = document.getElementById("cartBtn");

  // Cargar carrito desde localStorage (o array vacío)
  let carrito = JSON.parse(localStorage.getItem("carritoCine")) || [];
  let contadorCarrito = carrito.reduce((acc, item) => acc + item.cantidad, 0);

  actualizarTextoBoton();

  // Función para agregar productos desde index.html
  window.agregar = function (nombre, precio) {
    const existente = carrito.find((item) => item.nombre === nombre);

    if (existente) {
      existente.cantidad += 1;
    } else {
      carrito.push({ nombre, precio, cantidad: 1 });
    }

    contadorCarrito += 1;
    guardarCarrito();
    actualizarTextoBoton();
  };

  // Ir a la página del carrito
  window.irAlCarrito = function () {
    window.location.href = "carrito.html";
  };

  function guardarCarrito() {
    localStorage.setItem("carritoCine", JSON.stringify(carrito));
  }

  function actualizarTextoBoton() {
    if (!cartBtn) return;
    cartBtn.innerText = `Carrito (${contadorCarrito})`;
  }

  // Año del footer de index
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
});
