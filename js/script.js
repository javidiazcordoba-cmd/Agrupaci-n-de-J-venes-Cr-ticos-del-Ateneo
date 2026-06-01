/* =========================================================
   Agrupación de Jóvenes Críticos del Ateneo
   JavaScript del sitio: menú móvil + filtros de categoría
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

  /* ----- Menú móvil ----- */
  var botonMenu = document.querySelector(".nav-boton-menu");
  var enlaces = document.querySelector(".nav-enlaces");
  if (botonMenu && enlaces) {
    botonMenu.addEventListener("click", function () {
      enlaces.classList.toggle("abierto");
    });
    // Cerrar el menú al pulsar un enlace (en móvil)
    enlaces.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        enlaces.classList.remove("abierto");
      });
    });
  }

  /* ----- Filtros de categoría (página de artículos) ----- */
  var botonesFiltro = document.querySelectorAll(".filtro");
  var tarjetas = document.querySelectorAll("[data-categoria]");
  var sinResultados = document.querySelector(".sin-resultados");

  if (botonesFiltro.length > 0) {
    botonesFiltro.forEach(function (boton) {
      boton.addEventListener("click", function () {
        var categoria = boton.getAttribute("data-filtro");

        // Marcar el botón activo
        botonesFiltro.forEach(function (b) { b.classList.remove("activo"); });
        boton.classList.add("activo");

        // Mostrar u ocultar tarjetas
        var visibles = 0;
        tarjetas.forEach(function (tarjeta) {
          var catTarjeta = tarjeta.getAttribute("data-categoria");
          if (categoria === "todas" || categoria === catTarjeta) {
            tarjeta.style.display = "";
            visibles++;
          } else {
            tarjeta.style.display = "none";
          }
        });

        // Mensaje si no hay resultados
        if (sinResultados) {
          sinResultados.style.display = visibles === 0 ? "block" : "none";
        }
      });
    });
  }

});
