/**
 * Componente reutilizable: Grupo de Tecnologías.
 * Muestra categorías con etiquetas simples y limpias, sin barras de porcentaje ni niveles inventados.
 */

window.PortfolioComponents = window.PortfolioComponents || {};

(function initTechGroup(ns) {
  /**
   * Crea un bloque de categoría tecnológica.
   * @param {Object} category
   * @param {string} category.title
   * @param {string[]} category.items
   * @returns {HTMLElement}
   */
  function createTechGroup(category) {
    const { createEl } = ns.helpers;

    const wrapper = createEl("article", { className: "tech-group reveal" });
    const title = createEl("h3", {
      className: "tech-group-title",
      text: category.title,
    });

    const badgesList = createEl("ul", { className: "tech-badges" });
    (category.items || []).forEach((techName) => {
      const badge = createEl("li", {
        className: "tech-badge",
        text: techName,
      });
      badgesList.appendChild(badge);
    });

    wrapper.append(title, badgesList);
    return wrapper;
  }

  ns.createTechGroup = createTechGroup;
})(window.PortfolioComponents);
