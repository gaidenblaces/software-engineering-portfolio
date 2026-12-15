/**
 * Utilidades DOM compartidas para los componentes del portafolio.
 * Evita duplicación al construir nodos de forma segura sin interpolar HTML.
 */

window.PortfolioComponents = window.PortfolioComponents || {};

(function initUiHelpers(ns) {
  /**
   * Crea un elemento HTML con clases opcionales y texto seguro.
   * @param {string} tag - Nombre de la etiqueta HTML.
   * @param {Object} [options] - Opciones de configuración.
   * @param {string} [options.className] - Clases CSS separadas por espacio.
   * @param {string} [options.text] - Contenido de texto (textContent).
   * @param {Object<string, string>} [options.attrs] - Atributos HTML adicionales.
   * @returns {HTMLElement}
   */
  function createEl(tag, options = {}) {
    const element = document.createElement(tag);
    if (options.className) {
      element.className = options.className;
    }
    if (options.text !== undefined && options.text !== null) {
      element.textContent = String(options.text);
    }
    if (options.attrs) {
      Object.entries(options.attrs).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          element.setAttribute(key, String(value));
        }
      });
    }
    return element;
  }

  /**
   * Valida que una URL utilice un esquema permitido para navegación segura.
   * @param {string} url
   * @returns {string} URL segura o "#" si no es válida.
   */
  function sanitizeUrl(url) {
    if (typeof url !== "string") return "#";
    const trimmed = url.trim();
    if (
      trimmed.startsWith("#") ||
      trimmed.startsWith("./") ||
      trimmed.startsWith("/") ||
      trimmed.startsWith("https://") ||
      trimmed.startsWith("http://") ||
      trimmed.startsWith("mailto:")
    ) {
      return trimmed;
    }
    return "#";
  }

  /**
   * Crea un botón o enlace con icono SVG opcional.
   * @param {Object} params
   * @param {string} params.label
   * @param {string} params.href
   * @param {string} [params.variant="secondary"] - "primary" | "secondary"
   * @param {string} [params.size=""] - "" | "sm"
   * @param {SVGElement|null} [params.icon=null]
   * @param {boolean} [params.external=false]
   * @returns {HTMLAnchorElement}
   */
  function createLinkButton({
    label,
    href,
    variant = "secondary",
    size = "",
    icon = null,
    external = false,
  }) {
    const classes = ["btn", `btn--${variant}`];
    if (size) classes.push(`btn--${size}`);

    const attrs = { href: sanitizeUrl(href) };
    if (external) {
      attrs.target = "_blank";
      attrs.rel = "noopener noreferrer";
    }

    const link = createEl("a", {
      className: classes.join(" "),
      attrs,
    });

    if (icon) {
      link.appendChild(icon);
    }
    link.appendChild(document.createTextNode(label));
    return link;
  }

  ns.helpers = {
    createEl,
    sanitizeUrl,
    createLinkButton,
  };
})(window.PortfolioComponents);
