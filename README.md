# Portafolio Web — Software Engineering Student

Portafolio web estático, minimalista y adaptable, diseñado para un estudiante de Ingeniería de Software. Construido con **HTML5, CSS3 y JavaScript modular sin dependencias externas**, lo que garantiza mantenimiento sencillo, carga rápida y despliegue directo en **GitHub Pages**.

> **Nota importante:** Toda la información incluida actualmente es ficticia y sirve como marcador de posición. Edita el archivo central de configuración para sustituirla con tus datos reales.

---

## Estructura de carpetas

```text
software-engineering-portfolio/
├── index.html                  # Documento HTML principal y puntos de montaje semánticos
├── README.md                   # Documentación de uso, personalización y despliegue
├── .nojekyll                   # Indica a GitHub Pages servir los archivos directamente sin Jekyll
├── .gitignore                  # Exclusiones para Git (archivos de editor y sistema operativo)
├── assets/
│   └── images/                 # Capturas de pantalla de proyectos
│       ├── project-admin-system.svg
│       ├── project-aws-infra.svg
│       └── project-python-monitor.svg
└── src/
    ├── data/
    │   └── portfolio.config.js # Archivo central con todo el contenido editable
    ├── components/             # Componentes reutilizables de interfaz
    │   ├── uiHelpers.js        # Utilidades compartidas para crear nodos y validar URLs
    │   ├── Icons.js            # Iconos SVG minimalistas sin librerías externas
    │   ├── ProjectCard.js      # Tarjeta de proyecto (captura, stack y botones)
    │   ├── TechGroup.js        # Grupo y etiquetas simples de tecnologías
    │   ├── EducationItem.js    # Elemento de formación universitaria o curso
    │   └── ContactCard.js      # Tarjeta de contacto (correo con copiado rápido, GitHub, LinkedIn)
    ├── js/
    │   └── main.js             # Orquestador principal, menú móvil y animaciones sutiles
    └── styles/
        ├── tokens.css          # Variables de diseño (paleta blanco/grises/negro, tipografía, espaciado)
        ├── base.css            # Reset moderno, accesibilidad, botones y estilos base
        └── main.css            # Layout de secciones, componentes y diseño adaptable
```

---

## Cómo personalizar tus datos

1. Abre **`src/data/portfolio.config.js`** en tu editor de código.
2. Modifica los campos que necesites:
   - `hero`: tu nombre, el título (`Software Engineering Student`), presentación y botones.
   - `about`: párrafos de presentación y áreas de interés.
   - `projects.items`: nombre, descripción, tecnologías, ruta de captura y enlaces (`demoUrl`, `repoUrl`).
   - `technologies.categories`: categorías y etiquetas de tecnologías (sin barras de porcentaje).
   - `education`: formación universitaria y cursos realizados.
   - `contact`: correo electrónico, enlace de GitHub y enlace de LinkedIn.
3. Para cambiar las capturas de los proyectos:
   - Guarda tus imágenes (`.png`, `.jpg` o `.webp`) dentro de `assets/images/`.
   - Actualiza la propiedad `screenshot` de cada proyecto en `src/data/portfolio.config.js`, por ejemplo:
     ```js
     screenshot: "./assets/images/captura-fastapi.png",
     ```

---

## Instalación y ejecución local

Este proyecto **no requiere instalar paquetes ni herramientas de compilación** (`node_modules` = 0).

### Opción 1: Descargar o clonar el proyecto
```bash
git clone https://github.com/tu-usuario/tu-repositorio.git
cd tu-repositorio
```
*(O simplemente abre la carpeta en Visual Studio Code.)*

### Opción 2: Ejecutar localmente

Puedes abrirlo de cualquiera de estas formas:

1. **Apertura directa (más rápida):** haz doble clic en `index.html` para abrirlo directamente en tu navegador.
2. **Con Visual Studio Code (recomendado para editar):**
   - Instala la extensión **Live Server**.
   - Haz clic derecho sobre `index.html` → **Open with Live Server**.
3. **Con Python (si lo tienes instalado):**
   ```bash
   python -m http.server 8080
   ```
   Luego abre `http://localhost:8080` en tu navegador.
4. **Con Node.js (si lo tienes instalado):**
   ```bash
   npx serve .
   ```

---

## Publicar en GitHub Pages

1. Crea un nuevo repositorio público en GitHub (por ejemplo, `portfolio` o `tu-usuario.github.io`).
2. Inicializa Git y sube los archivos del proyecto:
   ```bash
   git init
   git add .
   git commit -m "feat: portafolio personal inicial"
   git branch -M main
   git remote add origin https://github.com/tu-usuario/tu-repositorio.git
   git push -u origin main
   ```
3. En GitHub, entra a tu repositorio y ve a **Settings** → **Pages**.
4. En **Build and deployment**:
   - **Source:** selecciona `Deploy from a branch`.
   - **Branch:** selecciona `main` y la carpeta `/ (root)`.
   - Haz clic en **Save**.
5. Espera 1–2 minutos y GitHub mostrará la URL pública de tu sitio (por ejemplo: `https://tu-usuario.github.io/tu-repositorio/`).

---

## Seguridad

- No guardes contraseñas, tokens personales, llaves privadas ni credenciales en `portfolio.config.js` ni en ningún archivo del repositorio.
- Todo el código de este portafolio se ejecuta en el navegador como sitio estático público.
