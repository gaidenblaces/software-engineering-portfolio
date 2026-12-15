/**
 * Componente reutilizable: Tarjeta de Contacto.
 * Soporta enlaces externos (GitHub, LinkedIn) y correo con acción de copiado rápido.
 */

window.PortfolioComponents = window.PortfolioComponents || {};

(function initContactCard(ns) {
  /**
   * Crea una tarjeta de canal de contacto.
   * @param {Object} config
   * @param {string} config.label - Nombre del canal.
   * @param {string} config.value - Texto visible (correo o handle).
   * @param {string} config.href - URL o enlace mailto.
   * @param {string} config.iconName - Nombre del icono en Icons.js.
   * @param {string} config.actionLabel - Texto del botón principal.
   * @param {boolean} [config.external=false] - Si abre en nueva pestaña.
   * @param {string|null} [config.copyValue=null] - Valor a copiar al portapapeles si aplica.
   * @returns {HTMLElement}
   */
  function createContactCard({
    label,
    value,
    href,
    iconName,
    actionLabel,
    external = false,
    copyValue = null,
  }) {
    const { createEl, createLinkButton } = ns.helpers;
    const { createIcon } = ns;

    const card = createEl("article", { className: "contact-card reveal" });

    const top = createEl("div", { className: "contact-card-top" });
    const labelEl = createEl("span", {
      className: "contact-label",
      text: label,
    });
    top.append(labelEl, createIcon(iconName));

    const valueEl = createEl("p", {
      className: "contact-value",
      text: value,
    });

    const actions = createEl("div", { className: "contact-actions" });
    actions.appendChild(
      createLinkButton({
        label: actionLabel,
        href,
        variant: "primary",
        size: "sm",
        icon: external ? createIcon("externalLink") : createIcon("mail"),
        external,
      })
    );

    if (copyValue && navigator.clipboard) {
      const copyBtn = createEl("button", {
        className: "btn btn--secondary btn--sm",
        attrs: { type: "button", "aria-label": `Copiar ${label}` },
      });
      const copyIcon = createIcon("copy");
      const copyText = document.createTextNode("Copiar");
      copyBtn.append(copyIcon, copyText);

      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(copyValue);
          copyBtn.replaceChildren(
            createIcon("check"),
            document.createTextNode("Copiado")
          );
          window.setTimeout(() => {
            copyBtn.replaceChildren(
              createIcon("copy"),
              document.createTextNode("Copiar")
            );
          }, 1800);
        } catch {
          // Si el navegador restringe el portapapeles, el enlace mailto sigue disponible
        }
      });

      actions.appendChild(copyBtn);
    }

    card.append(top, valueEl, actions);
    return card;
  }

  ns.createContactCard = createContactCard;
})(window.PortfolioComponents);
