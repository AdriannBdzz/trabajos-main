
# 🌐 Portafolio — Proyectos de Adrián Bermúdez Muñoz

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-181717?style=flat&logo=github)

## 📖 Descripción  

Este proyecto es una **página web personal** que presenta todos los trabajos y proyectos de **Adrián Bermúdez Muñoz**, organizados mediante un diseño limpio con *cards interactivas*.  

Cada tarjeta enlaza directamente a un proyecto alojado en GitHub o GitHub Pages, incluyendo tanto ejercicios de clase como proyectos personales de **Inteligencia Artificial y Machine Learning**.

---

## 🧩 Estructura del proyecto  

```
trabajos-main/
├── index.html       ← Página principal con las cards
├── style.css        ← Estilos visuales (responsive + animaciones)
├── app.js           ← Interactividad: animaciones y efectos
└── /assets/         ← Imágenes o iconos decorativos (si los hay)
```

---

## 🖼️ Vista general  

La página muestra una cabecera con tu nombre y un grid de tarjetas (cards).  
Cada tarjeta incluye:
- Un número identificativo.  
- El título del proyecto.  
- Una breve descripción.  
- Etiquetas con las tecnologías empleadas.  
- Un enlace que abre el proyecto en una nueva pestaña.  

Ejemplo visual:

```
┌────────────────────────────┐
│ 1  Movie-app · Recomendador│
│ ---------------------------│
│ Sistema de recomendación...│
│ [Python] [FastAPI] [ML]    │
└────────────────────────────┘
```

---

## 🚀 Despliegue  

Este sitio está publicado con **GitHub Pages**:  
👉 [https://adriannbdzz.github.io/trabajos-main/](https://adriannbdzz.github.io/trabajos-main/)

### Cómo publicarlo tú mismo:
1. Sube el repositorio a GitHub.  
2. Ve a **Settings → Pages**.  
3. En *Source*, selecciona:  
   ```
   Branch: main  
   Folder: /(root)
   ```
4. Guarda y espera unos segundos.  
5. Tu portafolio estará disponible en:  
   ```
   https://<tu_usuario>.github.io/trabajos-main/
   ```

---

## 🧠 Personalización  

### ➕ Añadir un nuevo proyecto
Abre `index.html` y agrega una nueva card dentro del `<main class="tarjetas">`:

```html
<a href="https://tu-enlace.github.io/proyecto/" target="_blank" class="tarjeta">
  <span class="tarjeta__numero">6</span>
  <h2 class="tarjeta__titulo">Nuevo Proyecto</h2>
  <p class="tarjeta__descripcion">
    Breve descripción del proyecto.
  </p>
  <div>
    <span class="tarjeta__etiqueta">HTML</span>
    <span class="tarjeta__etiqueta">CSS</span>
    <span class="tarjeta__etiqueta">JS</span>
  </div>
</a>
```

### 🎨 Cambiar estilos  
Edita `style.css` para:
- Cambiar colores, tipografía o fondo.  
- Ajustar el diseño responsive para móviles.  
- Agregar animaciones (hover, transiciones, etc.).  

### ⚡ Animaciones JS  
En `app.js` puedes añadir efectos visuales o eventos sobre las tarjetas (por ejemplo, destacar una al pasar el cursor).

---

## 🧰 Tecnologías usadas  

| Tecnología | Uso |
|-------------|-----|
| **HTML5** | Estructura semántica del sitio |
| **CSS3** | Estilos, layout y animaciones |
| **JavaScript** | Interactividad y efectos visuales |
| **GitHub Pages** | Despliegue gratuito del sitio web |

---

## 🧾 Créditos y autoría  

Desarrollado por **Adrián Bermúdez Muñoz**  
🎯 Proyecto de presentación de trabajos personales y académicos.  
💡 Objetivo: centralizar en un único sitio todos los proyectos web, IA y ML.  
