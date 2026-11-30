/* =====================================================================
   Portafolio Miguel Freja — comportamiento del sitio (JavaScript puro)
   ===================================================================== */
(function () {
  "use strict";
  var cfg = window.MF_CONFIG || {};

  // 1. Marca como activa la opción del menú de la página actual
  var pagina = document.body.getAttribute("data-pagina");
  document.querySelectorAll("[data-nav]").forEach(function (enlace) {
    if (enlace.getAttribute("data-nav") === pagina) {
      enlace.classList.add("active");
      enlace.setAttribute("aria-current", "page");
    }
  });

  // 2. Año actual en el pie de página
  document.querySelectorAll("[data-anio]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // 3. Enlaces personales desde config.js
  [["github", cfg.github], ["linkedin", cfg.linkedin]].forEach(function (par) {
    document.querySelectorAll('[data-enlace="' + par[0] + '"]').forEach(function (a) {
      if (par[1]) { a.href = par[1]; } else { a.hidden = true; }
    });
  });
  document.querySelectorAll('[data-enlace="correo"]').forEach(function (a) {
    if (cfg.correo) { a.href = "mailto:" + cfg.correo; } else { a.hidden = true; }
  });

  // 4. Inserta el video de demostración en los contenedores [data-video]
  document.querySelectorAll("[data-video]").forEach(function (contenedor) {
    if (!cfg.videoYoutubeId) return; // se mantiene el aviso de "video pendiente"
    var iframe = document.createElement("iframe");
    iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(cfg.videoYoutubeId);
    iframe.title = "Video de demostración: cómo se construyó este sitio";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allow = "accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = true;
    iframe.loading = "lazy";
    var envoltura = document.createElement("div");
    envoltura.className = "ratio ratio-16x9";
    envoltura.appendChild(iframe);
    contenedor.replaceChildren(envoltura);
  });
  document.querySelectorAll("[data-video-enlace]").forEach(function (a) {
    if (cfg.videoYoutubeId) {
      a.href = "https://youtu.be/" + encodeURIComponent(cfg.videoYoutubeId);
      a.hidden = false;
    }
  });

  // 5. Filtro de proyectos por categoría
  var botonesFiltro = document.querySelectorAll("[data-filtro]");
  botonesFiltro.forEach(function (boton) {
    boton.addEventListener("click", function () {
      var categoria = boton.getAttribute("data-filtro");
      botonesFiltro.forEach(function (b) {
        var activo = b === boton;
        b.classList.toggle("active", activo);
        b.setAttribute("aria-pressed", activo ? "true" : "false");
      });
      var visibles = 0;
      document.querySelectorAll("[data-categoria]").forEach(function (tarjeta) {
        var mostrar = categoria === "todos" ||
          tarjeta.getAttribute("data-categoria").split(" ").indexOf(categoria) !== -1;
        tarjeta.hidden = !mostrar;
        if (mostrar) visibles++;
      });
      var contador = document.getElementById("contador-proyectos");
      if (contador) {
        contador.textContent = visibles === 1 ? "1 proyecto" : visibles + " proyectos";
      }
    });
  });

  // 6. Botón "Copiar" en los bloques de código
  document.querySelectorAll(".bloque-codigo").forEach(function (bloque) {
    var boton = document.createElement("button");
    boton.type = "button";
    boton.className = "btn-copiar";
    boton.textContent = "Copiar";
    boton.addEventListener("click", function () {
      var texto = bloque.querySelector("pre").innerText;
      var listo = function () {
        boton.textContent = "¡Copiado!";
        setTimeout(function () { boton.textContent = "Copiar"; }, 1800);
      };
      if (navigator.clipboard) {
        navigator.clipboard.writeText(texto).then(listo);
      }
    });
    bloque.appendChild(boton);
  });

  // 7. Validación del formulario de contacto (sitio estático: no envía a un servidor)
  var formulario = document.getElementById("form-contacto");
  if (formulario) {
    formulario.addEventListener("submit", function (evento) {
      evento.preventDefault();
      if (!formulario.checkValidity()) {
        formulario.classList.add("was-validated");
        var primero = formulario.querySelector(":invalid");
        if (primero) primero.focus();
        return;
      }
      var nombre = formulario.querySelector("#nombre").value.trim().split(" ")[0];
      try { sessionStorage.setItem("mf-nombre", nombre); } catch (e) { /* sin almacenamiento */ }
      window.location.href = "confirmacion.html";
    });
  }

  // 8. Saludo personalizado en la página de confirmación
  var saludo = document.getElementById("saludo-confirmacion");
  if (saludo) {
    var guardado = null;
    try { guardado = sessionStorage.getItem("mf-nombre"); } catch (e) { /* sin almacenamiento */ }
    if (guardado) saludo.textContent = "¡Gracias, " + guardado + "!";
  }
})();
