/**
 * Componente reutilizable: Tarjeta de Proyecto.
 * Renderiza captura de pantalla, título, descripción, etiquetas tecnológicas y botones de acción.
 */

window.PortfolioComponents = window.PortfolioComponents || {};

(function initProjectCard(ns) {
  /**
   * Crea una tarjeta de proyecto.
   * @param {Object} project - Datos del proyecto definidos en PORTFOLIO_CONFIG.
   * @returns {HTMLElement}
   */
  function createProjectCard(project) {
    const { createEl, sanitizeUrl, createLinkButton } = ns.helpers;
    const { createIcon } = ns;

    const card = createEl("article", {
      className: "project-card reveal",
      attrs: { id: `proyecto-${project.id}` },
    });

    // Espacio para captura de pantalla
    const media = createEl("div", { className: "project-media" });
    const img = createEl("img", {
      className: "project-screenshot",
      attrs: {
        src: sanitizeUrl(project.screenshot),
        alt: project.screenshotAlt || `Captura de ${project.title}`,
        loading: "lazy",
      },
    });
    media.appendChild(img);

    // Cuerpo de la tarjeta
    const body = createEl("div", { className: "project-body" });
    const title = createEl("h3", {
      className: "project-title",
      text: project.title,
    });
    const description = createEl("p", {
      className: "project-description",
      text: project.description,
    });

    // Etiquetas de tecnologías utilizadas
    const techList = createEl("ul", {
      className: "project-tech-list",
      attrs: { "aria-label": `Tecnologías usadas en ${project.title}` },
    });
    (project.technologies || []).forEach((tech) => {
      const tag = createEl("li", {
        className: "tech-tag",
        text: tech,
      });
      techList.appendChild(tag);
    });

    // Botones de acción: solo se muestran si tienen un enlace válido
const actions = createEl("div", { className: "project-actions" });

const demoUrl = sanitizeUrl(project.demoUrl);
const repoUrl = sanitizeUrl(project.repoUrl);

if (demoUrl) {
  actions.appendChild(
    createLinkButton({
      label: project.demoLabel || "View Project",
      href: demoUrl,
      variant: "primary",
      size: "sm",
      icon: createIcon("externalLink"),
      external: true,
    })
  );
}

if (repoUrl) {
  actions.appendChild(
    createLinkButton({
      label: project.repoLabel || "GitHub",
      href: repoUrl,
      variant: "secondary",
      size: "sm",
      icon: createIcon("github"),
      external: true,
    })
  );
}

if (actions.children.length > 0) {
  body.appendChild(actions);
}

    body.append(title, description, techList, actions);
    card.append(media, body);
    return card;
  }

  ns.createProjectCard = createProjectCard;
})(window.PortfolioComponents);
