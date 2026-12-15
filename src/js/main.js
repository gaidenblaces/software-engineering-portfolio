/**
 * Orquestador principal del portafolio.
 * Lee la configuración central (window.PORTFOLIO_CONFIG) y renderiza
 * las secciones utilizando componentes reutilizables.
 */

(function bootstrapPortfolio() {
  const config = window.PORTFOLIO_CONFIG;
  const components = window.PortfolioComponents;

  if (!config || !components) {
    return;
  }

  const { createEl, createLinkButton } = components.helpers;
  const {
    createIcon,
    createProjectCard,
    createTechGroup,
    createEducationItem,
    createContactCard,
  } = components;

  /**
   * Actualiza los metadatos del documento según la configuración.
   */
  function applyMetadata() {
    if (config.meta?.pageTitle) {
      document.title = config.meta.pageTitle;
    }
    if (config.meta?.language) {
      document.documentElement.lang = config.meta.language;
    }
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && config.meta?.pageDescription) {
      metaDesc.setAttribute("content", config.meta.pageDescription);
    }
  }

  /**
   * Renderiza encabezado, menú de navegación y comportamiento responsive móvil.
   */
  function renderHeader() {
    const brandEl = document.getElementById("brand-logo");
    const navListEl = document.getElementById("nav-list");
    const navToggleEl = document.getElementById("nav-toggle");
    const siteNavEl = document.getElementById("site-nav");

    if (brandEl && config.brand?.logoText) {
      brandEl.textContent = config.brand.logoText;
    }

    if (navListEl && Array.isArray(config.navigation)) {
      const items = config.navigation.map((item) => {
        const li = createEl("li");
        const link = createEl("a", {
          className: "nav-link",
          text: item.label,
          attrs: { href: item.href },
        });
        li.appendChild(link);
        return li;
      });
      navListEl.replaceChildren(...items);
    }

    if (!navToggleEl || !siteNavEl) return;

    const setMenuState = (isOpen) => {
      siteNavEl.classList.toggle("is-open", isOpen);
      navToggleEl.setAttribute("aria-expanded", String(isOpen));
      navToggleEl.setAttribute(
        "aria-label",
        isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"
      );
      navToggleEl.replaceChildren(createIcon(isOpen ? "close" : "menu"));
    };

    setMenuState(false);

    navToggleEl.addEventListener("click", () => {
      const currentlyOpen = siteNavEl.classList.contains("is-open");
      setMenuState(!currentlyOpen);
    });

    siteNavEl.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        setMenuState(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && siteNavEl.classList.contains("is-open")) {
        setMenuState(false);
      }
    });
  }

  /**
   * Helper compartido para rellenar encabezados de sección.
   * @param {string} prefixId
   * @param {Object} sectionData
   */
  function fillSectionHeader(prefixId, sectionData) {
    const eyebrowEl = document.getElementById(`${prefixId}-eyebrow`);
    const titleEl = document.getElementById(`${prefixId}-title`);
    const subtitleEl = document.getElementById(`${prefixId}-subtitle`);

    if (eyebrowEl) eyebrowEl.textContent = sectionData.eyebrow || "";
    if (titleEl) titleEl.textContent = sectionData.sectionTitle || "";
    if (subtitleEl) subtitleEl.textContent = sectionData.sectionSubtitle || "";
  }

  /**
   * Renderiza la sección Inicio (Hero).
   */
  function renderHero() {
    const { hero } = config;
    document.getElementById("hero-eyebrow").textContent = hero.eyebrow || "";
    document.getElementById("hero-name").textContent = hero.name || "";
    document.getElementById("hero-role").textContent = hero.role || "";
    document.getElementById("hero-summary").textContent = hero.summary || "";

    const actionsEl = document.getElementById("hero-actions");
    const buttons = [];

    if (hero.primaryCta) {
      buttons.push(
        createLinkButton({
          label: hero.primaryCta.label,
          href: hero.primaryCta.href,
          variant: "primary",
          icon: createIcon("arrowDown"),
        })
      );
    }

    if (hero.secondaryCta) {
      buttons.push(
        createLinkButton({
          label: hero.secondaryCta.label,
          href: hero.secondaryCta.href,
          variant: "secondary",
          icon: createIcon("mail"),
        })
      );
    }

    actionsEl.replaceChildren(...buttons);
  }

  /**
   * Renderiza la sección Sobre mí.
   */
  function renderAbout() {
    const { about } = config;
    fillSectionHeader("about", about);

    const textEl = document.getElementById("about-paragraphs");
    const paragraphs = (about.paragraphs || []).map((text) =>
      createEl("p", { text })
    );
    textEl.replaceChildren(...paragraphs);

    const focusEl = document.getElementById("about-focus");
    const cards = (about.focusAreas || []).map((area) => {
      const card = createEl("article", { className: "focus-card reveal" });
      card.append(
        createEl("h3", { className: "focus-card-title", text: area.title }),
        createEl("p", { className: "focus-card-desc", text: area.description })
      );
      return card;
    });
    focusEl.replaceChildren(...cards);
  }

  /**
   * Renderiza la sección Proyectos.
   */
  function renderProjects() {
    const { projects } = config;
    fillSectionHeader("projects", projects);

    const gridEl = document.getElementById("projects-grid");
    const cards = (projects.items || []).map(createProjectCard);
    gridEl.replaceChildren(...cards);
  }

  /**
   * Renderiza la sección Tecnologías.
   */
  function renderTechnologies() {
    const { technologies } = config;
    fillSectionHeader("tech", technologies);

    const gridEl = document.getElementById("tech-grid");
    const groups = (technologies.categories || []).map(createTechGroup);
    gridEl.replaceChildren(...groups);
  }

  /**
   * Renderiza la sección Educación.
   */
  function renderEducation() {
    const { education } = config;
    fillSectionHeader("education", education);

    document.getElementById("university-title").textContent =
      education.universityTitle || "Formación universitaria";
    document.getElementById("courses-title").textContent =
      education.coursesTitle || "Cursos";

    const universityListEl = document.getElementById("university-list");
    universityListEl.replaceChildren(
      ...(education.university || []).map(createEducationItem)
    );

    const coursesListEl = document.getElementById("courses-list");
    coursesListEl.replaceChildren(
      ...(education.courses || []).map(createEducationItem)
    );
  }

  /**
   * Renderiza la sección Contacto.
   */
  function renderContact() {
    const { contact } = config;
    fillSectionHeader("contact", contact);

    document.getElementById("contact-intro").textContent =
      contact.description || "";

    const gridEl = document.getElementById("contact-grid");
    const cards = [];

    if (contact.email?.address) {
      cards.push(
        createContactCard({
          label: contact.email.label || "Correo electrónico",
          value: contact.email.address,
          href: `mailto:${contact.email.address}`,
          iconName: "mail",
          actionLabel: "Enviar correo",
          external: false,
          copyValue: contact.email.address,
        })
      );
    }

    if (contact.github?.url) {
      cards.push(
        createContactCard({
          label: contact.github.label || "GitHub",
          value: contact.github.handle || contact.github.url,
          href: contact.github.url,
          iconName: "github",
          actionLabel: "Visitar perfil",
          external: true,
        })
      );
    }

    if (contact.linkedin?.url) {
      cards.push(
        createContactCard({
          label: contact.linkedin.label || "LinkedIn",
          value: contact.linkedin.handle || contact.linkedin.url,
          href: contact.linkedin.url,
          iconName: "linkedin",
          actionLabel: "Conectar",
          external: true,
        })
      );
    }

    gridEl.replaceChildren(...cards);
  }

  /**
   * Renderiza el pie de página.
   */
  function renderFooter() {
    const footerCopyEl = document.getElementById("footer-copy");
    const year = new Date().getFullYear();
    const owner = config.hero?.name || "Portafolio";
    const note = config.brand?.footerNote || "";

    footerCopyEl.textContent = note
      ? `© ${year} ${owner} — ${note}`
      : `© ${year} ${owner}`;
  }

  /**
   * Activa animaciones sutiles al entrar en el viewport.
   */
  function initScrollReveal() {
    const elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    document.documentElement.classList.add("js-enabled");

    const heroContent = document.querySelector(".hero-content.reveal");
    if (heroContent) {
      heroContent.classList.add("is-visible");
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    elements.forEach((el) => {
      if (!el.classList.contains("is-visible")) {
        observer.observe(el);
      }
    });
  }

  /**
   * Resalta el enlace de navegación correspondiente a la sección visible.
   */
  function initActiveNavHighlight() {
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-link");
    if (!sections.length || !navLinks.length || !("IntersectionObserver" in window)) {
      return;
    }

    const setActive = (id) => {
      navLinks.forEach((link) => {
        const matches = link.getAttribute("href") === `#${id}`;
        if (matches) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
  }

  function init() {
    applyMetadata();
    renderHeader();
    renderHero();
    renderAbout();
    renderProjects();
    renderTechnologies();
    renderEducation();
    renderContact();
    renderFooter();
    initScrollReveal();
    initActiveNavHighlight();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
