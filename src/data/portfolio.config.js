/**
 * ============================================================================
 * ARCHIVO CENTRAL DE CONFIGURACIÓN DEL PORTAFOLIO
 * ============================================================================
 * Modifica únicamente este archivo para actualizar tu información personal,
 * textos, proyectos, tecnologías, enlaces, formación académica y contacto.
 *
 * IMPORTANTE:
 * - Todos los datos actuales son ficticios y funcionan como marcadores de posición.
 * - No incluyas contraseñas, tokens, claves API ni información sensible aquí.
 */

window.PORTFOLIO_CONFIG = {
  // Metadatos generales de la página
  meta: {
    pageTitle: "Pablo Frias | Software Engineering Student",
    pageDescription:
      "Professional portfolio of a Software Engineering student focused on backend development, cloud computing, and automation.",
    language: "es",
  },

  // Identidad visual de cabecera y pie de página (sin fotografías personales)
  brand: {
    // Texto corto que aparece en la esquina superior izquierda
    logoText: "pablo.dev",
    // Nota de pie de página (el año se actualiza automáticamente en main.js)
    footerNote: "Static portfolio · Built with clean, modular code.",
  },

  // Enlaces del menú superior (deben coincidir con los IDs de las secciones)
  navigation: [
    { label: "Home", href: "#inicio" },
    { label: "About Me", href: "#sobre-mi" },
    { label: "Projects", href: "#proyectos" },
    { label: "Technologies", href: "#tecnologias" },
    { label: "Education", href: "#educacion" },
    { label: "Contact", href: "#contacto" },
  ],

  // --------------------------------------------------------------------------
  // 1. SECCIÓN INICIO (HERO)
  // --------------------------------------------------------------------------
  hero: {
    eyebrow: "available for opportunities",
    // TODO: Reemplazar con tu nombre completo
    name: "Pablo Frias",
    // Título profesional principal
    role: "Software Engineering Student",
    // Breve presentación profesional (2-3 líneas máximo para mantener el minimalismo)
    summary:
      "Software Engineering student with hands-on experience in administrative operations and a growing interest in backend development and cloud computing. I build practical projects using Python and explore AWS services through hands-on labs. Currently developing my technical skills and looking for opportunities to grow professionally.",
    primaryCta: {
      label: "See Projects",
      href: "#proyectos",
    },
    secondaryCta: {
      label: "Contact Me",
      href: "#contacto",
    },
  },

  // --------------------------------------------------------------------------
  // 2. SECCIÓN SOBRE MÍ
  // --------------------------------------------------------------------------
  about: {
    eyebrow: "01 / Profile Summary",
    sectionTitle: "About Me",
    sectionSubtitle:
      "A combination of administrative experience, software engineering studies, and hands-on technology projects",
    // Cada elemento del arreglo se renderiza como un párrafo independiente
    paragraphs: [
      "I am a Software Engineering student at Universidad del Caribe (UNICARIBE), currently building my knowledge in programming, software development, and cloud computing.",
      "I also work as an Administrative Assistant at Talleres Frías S.R.L., where I handle cash management, income and expense records, petty cash, invoicing, and accounts receivable. This experience has helped me develop organization, responsibility, and problem-solving skills.",
      "My current learning path includes Python, backend development with FastAPI, and Amazon Web Services (AWS). I enjoy learning by building practical projects and solving real-world problems.",
    ],
    // Áreas de interés (máximo 3 tarjetas limpias, sin porcentajes)
    focusAreas: [
  {
    title: "Backend Development",
    description:
      "Learning to build backend applications and work with Python, FastAPI, APIs, and business logic.",
  },
  {
    title: "Cloud Computing",
    description:
      "Exploring AWS services such as EC2, VPC, S3, and IAM through practical labs and infrastructure projects.",
  },
  {
    title: "Automation and Technology",
    description:
      "Building Python projects for system monitoring, resource tracking, and automating repetitive tasks.",
  },
],
  },

  // --------------------------------------------------------------------------
  // 3. SECCIÓN PROYECTOS
  // --------------------------------------------------------------------------
  projects: {
    eyebrow: "02 / Selected Projects",
    sectionTitle: "Projects",
    sectionSubtitle:
      "Selected projects showcasing my experience with administrative software, cloud infrastructure, and Python automation.",
    items: [
      {
        id: "sistema-gestion-administrativa",
        title: "Administrative management system",
        description:
          "Web application developed with Python and FastAPI to support administrative operations, including income and expense tracking, petty cash management, invoicing, and accounts receivable. Developed with AI assistance, with my participation in defining requirements, configuring features, and testing the system.",
        technologies: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy"],
        // Reemplaza por la ruta a tu captura real (ej. "./assets/images/mi-captura.png")
        screenshot: "./assets/images/project-admin-system.svg",
        screenshotAlt:
          "Vista previa del Sistema de gestión administrativa con FastAPI",
        // TODO: Reemplazar con enlaces reales de demostración y repositorio
        demoLabel: "Ver proyecto",
        demoUrl: "",
        repoLabel: "GitHub",
        repoUrl: "",
      },
      {
        id: "infraestructura-aws",
        title: "AWS EC2 Web Server",
        description:
          "Hands-on AWS infrastructure project involving VPC configuration, public and private subnets, EC2, Nginx, S3, and IAM roles. Includes Linux server access, AWS CLI practice, and troubleshooting network connectivity.",
        technologies: ["AWS EC2", "VPC", "Amazon S3", "IAM", "Linux", "Nginx"],
        screenshot: "./assets/images/project-aws-infra.svg",
        screenshotAlt:
          "Diagrama de arquitectura de infraestructura en AWS con EC2, VPC, S3 e IAM",
        demoLabel: "Ver proyecto",
        demoUrl: "",
        repoLabel: "GitHub",
        repoUrl: "https://github.com/gaidenblaces/aws-ec2-web-server",
      },
      {
        id: "sistema-monitoreo-python",
        title: "Python System Monitoring & Automation",
        description:
          "Python project focused on system resource monitoring and automation. Includes resource tracking, monitoring scripts, alerts, backup tasks, and auditing, using tools such as psutil and Linux.",
        technologies: ["Python", "psutil", "Linux", "Automation"],
        screenshot: "./assets/images/project-python-monitor.svg",
        screenshotAlt:
          "Captura de consola del Sistema de monitoreo con Python",
        demoLabel: "Ver proyecto",
        demoUrl: "",
        repoLabel: "GitHub",
        repoUrl: "https://github.com/gaidenblaces/python-system-monitoring",
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 4. SECCIÓN TECNOLOGÍAS (Etiquetas simples, sin barras ni niveles)
  // --------------------------------------------------------------------------
  technologies: {
    eyebrow: "03 / tech stack",
    sectionTitle: "Technologies",
    sectionSubtitle:
      "Tools, languages, and services that I work with and use to build projects.",
    categories: [
  {
    title: "Languages ​​and Development",
    items: ["Python", "FastAPI", "HTML5", "CSS3", "JavaScript"],
  },
  {
    title: "Cloud and Infrastructure",
    items: ["AWS EC2", "Amazon VPC", "Amazon S3", "AWS IAM", "Linux", "Nginx"],
  },
  {
    title: "Automation and Scripting",
    items: ["Python", "psutil", "Linux", "Bash"],
  },
  {
    title: "Tools and Version Control",
    items: ["Git", "GitHub", "VS Code", "AWS CLI", "SSH"],
  },
],
  },

  // --------------------------------------------------------------------------
  // 5. SECCIÓN EDUCACIÓN (Datos ficticios editables)
  // --------------------------------------------------------------------------
  education: {
  eyebrow: "04 / Education",
  sectionTitle: "Education",
  sectionSubtitle:
    "University studies and complementary training in software engineering, administration, and technology.",
  universityTitle: "University Education",
  university: [
    {
      title: "Bachelor's Degree in Software Engineering",
      institution: "Universidad del Caribe (UNICARIBE)",
      period: "2024 — Present",
      description:
        "Currently pursuing a degree in Software Engineering, developing knowledge in programming, software development, and computer systems.",
    },
  ],
  coursesTitle: "Courses & Additional Training",
  courses: [
   {
  title: "Auxiliary Accounting Services",
  institution: "Centro de Estudios Santa María",
  period: "2024",
  description:
    "Training in basic accounting procedures and administrative support.",
  certificateUrl: "https://drive.google.com/file/d/1t3ikurfN0T9LyQITjRp2GJFU40lX15oP/view?usp=drive_link",
},
{
  title: "English Immersion Program",
  institution: "Instituto Crossover",
  period: "2025",
  description:
    "English language training focused on developing communication skills.",
  certificateUrl: "https://drive.google.com/file/d/119lq_riwFFEUUBjpvEJq8qmHVHxuSUHh/view?usp=sharing",
  efSetUrl: "https://drive.google.com/file/d/1j-sy88vvFkZcewU9JZNDr-Vk4V-rCj6l/view?usp=drive_link",
},
{
  title: "Basic Office Software Operations",
  institution: "Instituto Crossover, S.R.L.",
  period: "2022",
  description:
    "Training in the use of basic office software and productivity tools.",
  certificateUrl: "https://drive.google.com/file/d/1QbN6GsveBG0tr1AcpY_9SlaLTwS1s309/view?usp=sharing",
},
  ],
  },
  // --------------------------------------------------------------------------
  // 6. SECCIÓN CONTACTO (Espacios editables para correo, GitHub y LinkedIn)
  // --------------------------------------------------------------------------
  contact: {
    eyebrow: "05 / Lets Connect",
    sectionTitle: "Contact",
    sectionSubtitle:
      "Do you have an opportunity, project, or technical inquiry? You can write to me directly.",
    description:
      "Currently open to professional internship opportunities, collaborative projects, and junior positions in backend or cloud development.",
    // TODO: Reemplazar con tus datos de contacto reales
    email: {
      label: "Email",
      address: "pabloespid2005@gmail.com",
    },
    github: {
      label: "GitHub",
      handle: "gaidenblaces",
      url: "https://github.com/gaidenblaces",
    },
  },
};
