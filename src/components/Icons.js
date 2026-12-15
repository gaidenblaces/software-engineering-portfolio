/**
 * Colección de iconos SVG minimalistas reutilizables (sin dependencias externas).
 */

window.PortfolioComponents = window.PortfolioComponents || {};

(function initIcons(ns) {
  const SVG_NS = "http://www.w3.org/2000/svg";

  const ICON_PATHS = {
    github: [
      {
        tag: "path",
        attrs: {
          d: "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",
        },
      },
      { tag: "path", attrs: { d: "M9 18c-4.51 2-5-2-7-2" } },
    ],
    externalLink: [
      { tag: "path", attrs: { d: "M15 3h6v6" } },
      { tag: "path", attrs: { d: "M10 14 21 3" } },
      {
        tag: "path",
        attrs: {
          d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
        },
      },
    ],
    mail: [
      {
        tag: "rect",
        attrs: { width: "20", height: "16", x: "2", y: "4", rx: "2" },
      },
      {
        tag: "path",
        attrs: { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" },
      },
    ],
    linkedin: [
      {
        tag: "path",
        attrs: {
          d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",
        },
      },
      { tag: "rect", attrs: { width: "4", height: "12", x: "2", y: "9" } },
      { tag: "circle", attrs: { cx: "4", cy: "4", r: "2" } },
    ],
    copy: [
      {
        tag: "rect",
        attrs: { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2" },
      },
      {
        tag: "path",
        attrs: {
          d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
        },
      },
    ],
    check: [{ tag: "path", attrs: { d: "M20 6 9 17l-5-5" } }],
    menu: [
      { tag: "line", attrs: { x1: "4", x2: "20", y1: "12", y2: "12" } },
      { tag: "line", attrs: { x1: "4", x2: "20", y1: "6", y2: "6" } },
      { tag: "line", attrs: { x1: "4", x2: "20", y1: "18", y2: "18" } },
    ],
    close: [
      { tag: "path", attrs: { d: "M18 6 6 18" } },
      { tag: "path", attrs: { d: "m6 6 12 12" } },
    ],
    arrowDown: [
      { tag: "path", attrs: { d: "M12 5v14" } },
      { tag: "path", attrs: { d: "m19 12-7 7-7-7" } },
    ],
  };

  /**
   * Construye un elemento <svg> accesible con trazo limpio.
   * @param {keyof typeof ICON_PATHS} name - Nombre del icono.
   * @returns {SVGElement}
   */
  function createIcon(name) {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.75");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    const shapes = ICON_PATHS[name] || [];
    shapes.forEach((shape) => {
      const node = document.createElementNS(SVG_NS, shape.tag);
      Object.entries(shape.attrs).forEach(([key, value]) => {
        node.setAttribute(key, value);
      });
      svg.appendChild(node);
    });

    return svg;
  }

  ns.createIcon = createIcon;
})(window.PortfolioComponents);
