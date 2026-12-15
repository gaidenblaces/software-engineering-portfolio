/**
 * Componente reutilizable: Elemento de Educación.
 * Utilizado tanto para formación universitaria como para cursos complementarios.
 */


window.PortfolioComponents = window.PortfolioComponents || {};

(function initEducationItem(ns) {
  function createEducationItem(item) {
    const { createEl } = ns.helpers;

    const card = createEl("article", { className: "education-item reveal" });
    const header = createEl("div", { className: "education-header" });

    const title = createEl("h4", {
      className: "education-title",
      text: item.title,
    });

    const period = createEl("span", {
      className: "education-period",
      text: item.period,
    });

    header.append(title, period);

    const institution = createEl("p", {
      className: "education-institution",
      text: item.institution,
    });

    const description = createEl("p", {
      className: "education-description",
      text: item.description,
    });

    card.append(header, institution, description);

    // Enlaces a certificados y resultados
    const links = [];

    if (item.certificateUrl) {
      links.push({
        label: "View Certificate",
        url: item.certificateUrl,
      });
    }

    if (item.efSetUrl) {
      links.push({
        label: "View EF SET Results",
        url: item.efSetUrl,
      });
    }

    if (links.length > 0) {
      const actions = createEl("div", {
        className: "education-actions",
      });

      links.forEach((link) => {
        const button = createEl("a", {
          className: "education-link",
          text: link.label,
          attrs: {
            href: link.url,
            target: "_blank",
            rel: "noopener noreferrer",
          },
        });

        actions.append(button);
      });

      card.append(actions);
    }

    return card;
  }

  ns.createEducationItem = createEducationItem;
})(window.PortfolioComponents);
