# Francisco López Lobanova - Portfolio Profesional

[![GitHub Stars](https://img.shields.io/github/stars/Frxnker/Portfolio?style=social)](https://github.com/Frxnker/Portfolio)
[![Status](https://img.shields.io/badge/Status-Activo-brightgreen)](https://github.com/Frxnker/Portfolio)

Este es el repositorio oficial de mi portfolio profesional. Soy **Francisco López Lobanova**, Especialista en IT, Administrador de Sistemas y Desarrollador Web. He diseñado este espacio para centralizar mis proyectos, habilidades y trayectoria profesional de una manera moderna y eficiente.

---

## 🚀 Características Principales

- **🌓 Modo Oscuro/Claro**: La web usa por defecto el tema de tu sistema (`prefers-color-scheme`) y recuerda tu elección si lo cambias con el botón. El tema se aplica antes de pintar la página, sin destellos.
- **✉️ Formulario de Contacto**: Integración con **Formspree** mediante su librería AJAX (`@formspree/ajax`). Los mensajes se envían en segundo plano sin recargar la página, con estado de carga y confirmación visual.
- **📇 Contacto unificado**: Email, teléfono, GitHub y LinkedIn reunidos en la sección de contacto.
- **📱 100% Responsivo**: Diseño fluido que se adapta a móviles (desde 360px), tablets y monitores de alta resolución.
- **♿ Accesible**: Foco visible con teclado, enlace para saltar al contenido, textos alternativos para lectores de pantalla, contraste AA en ambos temas y respeto a `prefers-reduced-motion` (sin animaciones si el sistema lo pide).
- **⚡ Animaciones y Micro-interacciones**:
  - Efecto de máquina de escribir dinámico.
  - Aparición suave de elementos al hacer scroll (*Reveal on Scroll*).
  - Efectos de *glassmorphism* y gradientes.
- **🗂️ Proyectos con capturas reales**: seis proyectos destacados con su captura en WebP, y un bloque «Más proyectos» con tarjetas compactas.
- **🪶 Ligero**: Sin librerías de iconos externas (sprite SVG inline) y solo los pesos de fuente que se usan.

## 🛠️ Tecnologías Utilizadas

- **Frontend**: HTML5 Semántico, CSS3 Puro (Variables, Grid, Flexbox), JavaScript Vanilla (ES6+).
- **Servicios**: [Formspree](https://formspree.io/) (Gestión del formulario de contacto via AJAX).
- **Iconografía**: [Lucide Icons](https://lucide.dev/) (v1.88.0), incluidos como sprite SVG en el HTML.
- **Tipografía**: Google Fonts (Inter & Outfit).

## 📁 Estructura del Proyecto

```text
📦 Portfolio
 ┣ 📂 assets
 ┃ ┣ 🖼️ favicon-32.png        # Favicon de la pestaña.
 ┃ ┣ 🖼️ apple-touch-icon.png  # Icono al añadir la web a la pantalla de inicio.
 ┃ ┣ 🖼️ favicon.png           # Imagen original del logo (1024×1024).
 ┃ ┣ 🖼️ foto-perfil.webp      # Foto de la portada (640×640).
 ┃ ┗ 📂 projects              # Capturas de los proyectos destacados: <nombre>.webp, 1200×800, menos de 150 KB.
 ┣ 📂 css
 ┃ ┗ 📜 style.css  # Sistema de diseño (variables), temas Light/Dark, componentes y responsive.
 ┣ 📂 js
 ┃ ┗ 📜 script.js  # Tema, menú móvil, aparición al hacer scroll y máquina de escribir.
 ┣ 📜 index.html   # Estructura principal, secciones e iconos.
 ┗ 📜 README.md    # Documentación.
```

## 💻 Instalación y Uso Local

El proyecto es estático y no requiere dependencias.

1. **Clona el repositorio**:
   ```bash
   git clone https://github.com/Frxnker/Portfolio.git
   ```
2. **Ejecución**:
   Simplemente abre `index.html` en tu navegador o usa la extensión **Live Server** en VS Code para previsualizar los cambios en tiempo real.

---
*Diseñado y desarrollado con ❤️ por Francisco López Lobanova © 2026*
