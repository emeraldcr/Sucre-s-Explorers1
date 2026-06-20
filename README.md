# Sucre Explorer 🌿⛰️

Sitio web de **Sucre Explorer**, marca de turismo comunitario de aventura y turismo rural en **Sucre, San Carlos, Costa Rica**.

> *Explorá Sucre desde sus raíces.*

Sucre Explorer nace de la pasión de un grupo de amigos del pueblo de Sucre por mostrar la belleza natural, la cultura, la historia y la esencia local, sirviendo de puente entre los visitantes y la comunidad.

## Secciones

- **Hero** — "Explorá Sucre desde sus raíces"
- **Nuestra esencia** — el origen local del proyecto
- **Experiencias** — 5 categorías de tours:
  - Aventura y cañones
  - Montañas y volcanes dormidos
  - Birdwatching y vida silvestre
  - Cultura rural y comunidad
  - Experiencias nocturnas
- **Somos de aquí** — origen local del proyecto
- **Nuestro propósito** — misión, visión y propósito
- **¿Por qué elegir Sucre Explorer?** — guías locales, experiencias auténticas, turismo sostenible, aventura segura, impacto comunitario
- **Reserva** — formulario y botones de WhatsApp

## Tecnología

Sitio estático organizado por responsabilidades: `index.html` contiene la estructura semántica, `assets/css/styles.css` concentra la identidad visual y el diseño responsive, y `assets/js/app.js` maneja navegación, tours, animaciones y microinteracciones. No requiere build ni dependencias.

## Cómo verlo en local

```bash
python3 -m http.server 8000
# abrir http://localhost:8000/index.html
```

O simplemente abrí `index.html` en el navegador.

## Arquitectura

```text
.
├── index.html              # Contenido y estructura semántica de la página
└── assets
    ├── css
    │   └── styles.css      # Sistema visual, responsive y estados accesibles
    └── js
        └── app.js          # Navegación móvil, tours, animaciones y año dinámico
```

## Pendientes

- Reemplazar el número de WhatsApp placeholder (`50600000000`) por el real.
- Actualizar el email de contacto (`hola@sucreexplorer.com`).
- Sustituir imágenes genéricas por fotos reales de la comunidad y los tours.
