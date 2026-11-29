# Portafolio · Miguel Freja

Sitio estático del portafolio personal, programado a partir del wireframe de la Actividad 2
(Diseño de Aplicaciones Web, Corporación Universitaria Iberoamericana).

- **Tecnologías:** HTML5, CSS3, Bootstrap 5.3 y JavaScript sin dependencias de compilación.
- **Hosting:** GitHub Pages.
- **Páginas:** Inicio, Sobre mí, Proyectos, 4 casos de estudio, Glosario, Contacto, Confirmación y Video demo.

## Configuración

Edita `assets/js/config.js`:

```js
videoYoutubeId: "ID_DEL_VIDEO",           // aparece en Inicio y en Video demo
github: "https://github.com/tu-usuario",
linkedin: "https://www.linkedin.com/in/tu-perfil",
correo: ""                                 // vacío = se oculta
```

## Ver en local

```bash
python -m http.server 8000
# abrir http://localhost:8000
```

Bootstrap, los íconos y las fuentes están en `assets/vendor/`, así que el sitio funciona sin CDN.
