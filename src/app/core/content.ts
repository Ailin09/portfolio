export type SectionId =
  | 'entry'
  | 'profile'
  | 'work'
  | 'timeline'
  | 'stack'
  | 'recommendations'
  | 'education'
  | 'contact';

export interface NavItem {
  id: SectionId;
  index: string;
  label: string;
}

export const NAV: readonly NavItem[] = [
  { id: 'entry', index: '01', label: 'Entrada' },
  { id: 'profile', index: '02', label: 'Perfil' },
  { id: 'work', index: '03', label: 'Proyectos' },
  { id: 'timeline', index: '04', label: 'Trayectoria' },
  { id: 'stack', index: '05', label: 'Tecnologías' },
  { id: 'recommendations', index: '06', label: 'Recomendaciones' },
  { id: 'education', index: '07', label: 'Formación' },
  { id: 'contact', index: '08', label: 'Contacto' },
];

export const SITE = {
  name: 'Ailín Rutchle',
  domain: 'https://ailin-rutchle.vercel.app',
  title: 'Ailín Rutchle — Frontend Developer',
  description:
    'Frontend Developer. Aplicaciones enterprise con Angular, React y TypeScript. Argentina · Remoto LATAM.',
  email: 'rutchleailin@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ailin-rutchle/',
  github: 'https://github.com/Ailin09',
  cv: '/cv/ailin-rutchle.pdf',
  cvFileName: 'Ailin-Rutchle-CV.pdf',
} as const;

/**
 * Retrato profesional. Asignar src cuando el archivo esté en public/, por ejemplo /images/retrato.jpg.
 * No usar avatares generados ni la foto informal ya existente.
 */
export const PORTRAIT: { src: string; alt: string } | null = {
  src: '/images/ailin-retrato.jpg',
  alt: 'Retrato de Ailín Rutchle',
};

export interface ProjectMark {
  src: string;
  alt: string;
}

export interface ProjectFact {
  label: string;
  value: string;
}

export type Composition = 'monument' | 'invert' | 'crop' | 'rail' | 'split' | 'dense';

export interface Project {
  slug: string;
  index: string;
  title: string;
  category: string;
  technologies: readonly string[];
  summary: string;
  composition: Composition;
  marks: readonly ProjectMark[];
  /** Capturas reales. Dejar vacío hasta tener archivos en public/. */
  shots: readonly ProjectMark[];
  facts: readonly ProjectFact[];
}

export interface Role {
  period: string;
  title: string;
  points: readonly string[];
  technologies: readonly string[];
}

export interface Employer {
  id: string;
  name: string;
  period: string;
  roles: readonly Role[];
}

export interface StackGroup {
  index: string;
  title: string;
  items: readonly string[];
}

export interface Experiment {
  id: string;
  index: string;
  title: string;
}

export interface Study {
  title: string;
  place: string;
  period: string;
  certificate?: string;
}

export interface ContactChannel {
  id: string;
  label: string;
  value: string;
  href: string;
  external?: boolean;
  download?: boolean;
  fileName?: string;
}

export const PROJECTS: readonly Project[] = [
  {
    slug: 'reale-mini-flotas',
    index: '01',
    title: 'Reale Mini Flotas',
    category: 'Seguros / Frontend',
    technologies: ['Angular 18', 'Signals', 'Angular Material'],
    summary: 'Gestión de flotas, con consultas compartidas con Cotizador y estado en Signals.',
    composition: 'monument',
    marks: [{ src: '/images/reale.png', alt: 'Logotipo de Reale' }],
    shots: [],
    facts: [
      {
        label: 'Frontend',
        value: 'Angular 18, Signals y Angular Material.',
      },
      {
        label: 'Producto',
        value:
          'Consultas y reportería compartidas con Cotizador, con filtros por estado, fecha, tipo y otros criterios.',
      },
      {
        label: 'Estado',
        value:
          'Propuesta e implementación de MiniFlotas con Angular 18 y Signals, modernizando la gestión de estado respecto de Cotizador en Angular 12.',
      },
      {
        label: 'Contexto',
        value: 'Desarrollo frontend en Innevo Chile, para el sector seguros.',
      },
    ],
  },
  {
    slug: 'surticket',
    index: '02',
    title: 'SurTicket',
    category: 'Plataforma transaccional',
    technologies: ['Angular 16', 'PWA', 'Mercado Pago'],
    summary: 'Venta de entradas web y mobile, con pagos, gestión y validación de códigos QR.',
    composition: 'invert',
    marks: [{ src: '/images/surticket.svg', alt: 'Logotipo de SurTicket' }],
    shots: [],
    facts: [
      { label: 'Frontend', value: 'Angular 16 y Progressive Web Apps.' },
      {
        label: 'Producto',
        value:
          'Funcionalidades administrativas, gestión de entradas y lectura y validación de códigos QR desde dispositivos móviles.',
      },
      {
        label: 'Pagos',
        value: 'Integración de Mercado Pago para el procesamiento de pagos.',
      },
      {
        label: 'Producción',
        value:
          'Ajuste de cálculos y reglas de redondeo por descuentos y cargos porcentuales, para mantener consistencia con Mercado Pago.',
      },
      {
        label: 'Contexto',
        value: 'Desarrollo y mantenimiento en Innevo Chile, junto a backend y diseño.',
      },
    ],
  },
  {
    slug: 'innevo',
    index: '03',
    title: 'Innevo',
    category: 'Experiencia web',
    technologies: ['Qwik', 'Tailwind CSS'],
    summary: 'Sitio institucional, con foco en interfaz, estructura y rendimiento.',
    composition: 'crop',
    marks: [{ src: '/images/Innevoo.png', alt: 'Logotipo de Innevo' }],
    shots: [],
    facts: [
      { label: 'Frontend', value: 'Qwik y Tailwind CSS.' },
      {
        label: 'Enfoque',
        value: 'Página institucional de Innevo: interfaz, estructura y rendimiento.',
      },
    ],
  },
  {
    slug: 'reale-denuncio',
    index: '04',
    title: 'Reale Denuncio',
    category: 'Seguros / Frontend',
    technologies: ['Angular 18', 'PrimeNG'],
    summary: 'Aplicación del sector seguros para denuncias digitales.',
    composition: 'rail',
    marks: [{ src: '/images/reale.png', alt: 'Logotipo de Reale' }],
    shots: [],
    facts: [
      { label: 'Frontend', value: 'Angular 18 y PrimeNG.' },
      {
        label: 'Contexto',
        value: 'Desarrollo frontend en Innevo Chile, en una aplicación del sector seguros.',
      },
    ],
  },
  {
    slug: 'reale-cotizador',
    index: '05',
    title: 'Reale Cotizador',
    category: 'Seguros / Frontend',
    technologies: ['Angular 12', 'APIs REST'],
    summary: 'Cotización de seguros: simulaciones, propuestas y emisión de pólizas.',
    composition: 'split',
    marks: [{ src: '/images/reale.png', alt: 'Logotipo de Reale' }],
    shots: [],
    facts: [
      { label: 'Frontend', value: 'Angular 12 e integración con APIs REST.' },
      {
        label: 'Producto',
        value:
          'Formularios multipaso para cotización, con simulaciones, generación de propuestas y emisión de pólizas.',
      },
      {
        label: 'Consultas',
        value:
          'Búsquedas y reportería unificadas con MiniFlotas, para mantener consistencia entre ambas aplicaciones.',
      },
      {
        label: 'Contexto',
        value: 'Desarrollo frontend en Innevo Chile, dentro de las aplicaciones del sector seguros.',
      },
    ],
  },
  {
    slug: 'revai',
    index: '06',
    title: 'REVAI',
    category: 'Salud / Full Stack',
    technologies: ['React', 'Redux', 'Docker'],
    summary: 'Gestión clínica para Clínica Saldívar: historias, estudios, turnos y seguimiento.',
    composition: 'dense',
    marks: [{ src: '/images/REVAI.jfif', alt: 'Logotipo de REVAI' }],
    shots: [],
    facts: [
      {
        label: 'Rol',
        value: 'Full Stack Developer en REVAI, de diciembre de 2021 a julio de 2022.',
      },
      {
        label: 'Producto',
        value:
          'Plataforma de gestión clínica para Clínica Saldívar: historias clínicas, estudios médicos, turnos y seguimiento de pacientes.',
      },
      {
        label: 'Arquitectura',
        value: 'Integración de frontend con backend y evolución hacia microfrontends. React y Redux.',
      },
      {
        label: 'Datos',
        value: 'Docker, MySQL y MongoDB.',
      },
    ],
  },
  {
    slug: 'follow-hub',
    index: '07',
    title: 'Follow Hub',
    category: 'Logística / Frontend',
    technologies: ['React', 'Redux', 'Material UI'],
    summary: 'Seguimiento de encomiendas y viajes para una empresa de transporte.',
    composition: 'crop',
    marks: [{ src: '/images/Follow.png', alt: 'Logotipo de Follow Hub' }],
    shots: [],
    facts: [
      {
        label: 'Rol',
        value: 'Frontend Developer freelance, de enero a junio de 2022.',
      },
      {
        label: 'Producto',
        value:
          'Interfaces para consulta y seguimiento de encomiendas, viajes y gestión de información logística.',
      },
      {
        label: 'Frontend',
        value: 'React, Redux y Material UI. Componentes reutilizables y colaboración de diseño en Figma.',
      },
    ],
  },
  {
    slug: 'shall-not-pass',
    index: '08',
    title: 'Shall Not Pass',
    category: 'Producto / Frontend',
    technologies: ['Qwik', 'Google Ads'],
    summary: 'Generador de contraseñas, con integración de publicidad.',
    composition: 'rail',
    marks: [],
    shots: [],
    facts: [
      { label: 'Frontend', value: 'Qwik.' },
      {
        label: 'Producto',
        value: 'Aplicación generadora de contraseñas, con integración de publicidad mediante Google Ads.',
      },
      {
        label: 'Contexto',
        value: 'Proyecto desarrollado durante el período en Innevo Chile.',
      },
    ],
  },
];

export function projectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export const EMPLOYERS: readonly Employer[] = [
  {
    id: 'innevo',
    name: 'Innevo Chile',
    period: 'Septiembre 2022 a junio 2026',
    roles: [
      {
        period: 'Septiembre 2022 a junio 2026',
        title: 'Frontend Developer',
        points: [
          'Reale Cotizador y MiniFlotas: formularios multipaso para cotización, simulaciones, propuestas y emisión de pólizas.',
          'Integración con servicios backend en las distintas etapas del flujo de cotización.',
          'Consultas y reportería compartidas entre Cotizador y MiniFlotas, con filtros por estado, fecha, tipo y otros criterios.',
          'MiniFlotas con Angular 18 y Signals, modernizando la gestión de estado respecto de Cotizador en Angular 12.',
          'SurTicket: plataforma de venta de entradas web y mobile con Angular 16 y PWA.',
          'Gestión de entradas, lectura y validación de códigos QR, e integración de Mercado Pago.',
          'Ajuste de cálculos y redondeo de importes para mantener consistencia con Mercado Pago.',
          'Decisiones técnicas, code reviews y mejoras de mantenibilidad.',
          'Otros proyectos: Reale Denuncio, Shall Not Pass e Innevo Corporate Website.',
        ],
        technologies: [
          'Angular 12',
          'Angular 16',
          'Angular 18',
          'Signals',
          'NgRx',
          'RxJS',
          'TypeScript',
          'PWA',
          'GitLab',
        ],
      },
    ],
  },
  {
    id: 'revai',
    name: 'REVAI',
    period: 'Diciembre 2021 a julio 2022',
    roles: [
      {
        period: 'Diciembre 2021 a julio 2022',
        title: 'Full Stack Developer',
        points: [
          'Plataforma de gestión clínica para Clínica Saldívar, orientada a centralizar información y procesos de atención.',
          'Funcionalidades para historias clínicas, estudios médicos, turnos y seguimiento de pacientes.',
          'Integración de componentes frontend con servicios backend.',
          'Participación en la evolución de una arquitectura basada en microfrontends.',
        ],
        technologies: ['React', 'JavaScript', 'Redux', 'Docker', 'MySQL', 'MongoDB'],
      },
    ],
  },
  {
    id: 'follow-hub',
    name: 'Follow Hub',
    period: 'Enero a junio 2022',
    roles: [
      {
        period: 'Enero a junio 2022',
        title: 'Frontend Developer (Freelance)',
        points: [
          'Solución web para una empresa de transporte, orientada al seguimiento de encomiendas y viajes.',
          'Interfaces para consulta y seguimiento de encomiendas.',
          'Seguimiento de viajes y gestión de información logística.',
          'Componentes frontend reutilizables, con colaboración de diseño en Figma.',
        ],
        technologies: ['React', 'Redux', 'Material UI', 'Figma'],
      },
    ],
  },
  {
    id: 'henry',
    name: 'Henry',
    period: 'Septiembre a diciembre 2021',
    roles: [
      {
        period: 'Septiembre a diciembre 2021',
        title: 'Full Stack Teaching Assistant',
        points: [
          'Acompañamiento técnico a estudiantes durante su formación Full Stack.',
          'Resolución de ejercicios y sesiones de pair programming.',
          'Apoyo en procesos de aprendizaje y desarrollo.',
        ],
        technologies: [],
      },
    ],
  },
];

export const PROFILE = {
  kicker: 'Seguros / Salud / Logística / Productos transaccionales',
  years: '05',
  yearsLabel: 'Años de experiencia',
  notes: [
    {
      index: '01',
      label: 'Enfoque',
      title: 'Construir.',
      body: 'Aplicaciones web enterprise con Angular, React y TypeScript.',
    },
    {
      index: '02',
      label: 'Experiencia',
      title: 'Resolver.',
      body: 'Funcionalidades complejas, integración con APIs REST, gestión de estado y modernización de aplicaciones. Angular 12, 16 y 18, Signals, NgRx y RxJS.',
    },
    {
      index: '03',
      label: 'Filosofía',
      title: 'Pensar en el producto.',
      body: 'Desarrollo hands-on, decisiones técnicas, code reviews y resolución de incidencias en producción, con foco en productos digitales mantenibles.',
    },
  ],
  human:
    'Campeona metropolitana de tango salón y profesora. El mismo cuidado de ritmo y de pareja lo llevo al trabajo en equipo.',
} as const;

export const STACK: readonly StackGroup[] = [
  {
    index: '01',
    title: 'Frontend',
    items: ['Angular', 'React', 'TypeScript', 'JavaScript', 'Qwik'],
  },
  {
    index: '02',
    title: 'Arquitectura y estado',
    items: [
      'Angular Signals',
      'RxJS',
      'NgRx',
      'Redux',
      'Standalone components',
      'Microfrontends',
      'APIs REST',
    ],
  },
  {
    index: '03',
    title: 'UI y estilos',
    items: ['Angular Material', 'PrimeNG', 'Material UI', 'Bootstrap', 'Tailwind CSS', 'HTML', 'CSS', 'SCSS'],
  },
  {
    index: '04',
    title: 'Backend y datos',
    items: ['Node.js', 'Microservicios', 'Firebase', 'MongoDB', 'Oracle', 'MySQL'],
  },
  {
    index: '05',
    title: 'Herramientas',
    items: ['Git', 'GitLab', 'Docker', 'Figma', 'Jira'],
  },
];

/** Piezas publicadas: agregar un objeto con nota solo cuando exista una exploración real. */
export const EXPERIMENTS: readonly Experiment[] = [
  { id: 'signals', index: '01', title: 'Angular Signals' },
  { id: 'architecture', index: '02', title: 'Arquitectura de componentes reutilizables' },
  { id: 'prototypes', index: '03', title: 'Prototipos de interacción frontend' },
  { id: 'motion', index: '04', title: 'Animaciones' },
  { id: 'interfaces', index: '05', title: 'Exploraciones de interfaces' },
  { id: 'investigations', index: '06', title: 'Investigaciones técnicas' },
];

export const TECH_STUDIES: readonly Study[] = [
  {
    title: 'Frontend Developer con Angular 18',
    place: 'Udemy',
    period: '2024',
    certificate: '/certificates/Angular Certificado.pdf',
  },
  {
    title: 'Full Stack Web Developer',
    place: 'Henry',
    period: '2021',
    certificate: '/certificates/Fullstack web developer.pdf',
  },
  {
    title: 'Programación Web con JavaScript',
    place: 'Universidad Tecnológica Nacional',
    period: '2020',
    certificate: '/certificates/curso UTN.pdf',
  },
];

export const OTHER_STUDIES: readonly Study[] = [
  {
    title: 'Pastelería Profesional',
    place: 'Escuela Internacional Islas Malvinas',
    period: '2017–2018',
  },
  {
    title: 'Técnica Superior en Mecánica Aeronáutica',
    place: 'Fuerza Aérea Argentina',
    period: '2009–2011',
  },
];

export const LANGUAGES: readonly Study[] = [
  {
    title: 'Español',
    place: 'Nativo',
    period: 'Nativo',
  },
  {
    title: 'Inglés',
    place: 'EF SET Certificate',
    period: 'B1',
  },
];

export type RecommendationKind = 'equipo' | 'academica' | 'supervision';

export interface Recommendation {
  id: string;
  index: string;
  name: string;
  role: string;
  url: string;
  date: string;
  kind?: RecommendationKind;
  tag?: string;
  relation?: string;
  before: string;
  emphasis: string;
  after: string;
}

export const RECOMMENDATIONS: readonly Recommendation[] = [
  {
    id: 'matias-ruiz',
    index: '01',
    name: 'Matías Ruiz',
    role: 'Ssr Backend Developer en SMS Sudamérica | MERN | Microservicios | Docker | AWS.',
    url: 'https://www.linkedin.com/in/matiasruizdeveloper/',
    date: '19 de mayo de 2022',
    kind: 'equipo',
    tag: 'Compañero de equipo',
    relation: 'Trabajó con Ailín en el mismo equipo.',
    before: 'Ailin es una persona ',
    emphasis: 'muy comprometida, responsable',
    after:
      ' y siempre con ganas de seguir aprendiendo. Siempre esta predispuesta ayudar al equipo aportando sus conocimientos, no solo de programación sino de las habilidades blandas que brinda. Totalmente recomendable tenerla dentro del equipo!!',
  },
  {
    id: 'marcos-dacunda',
    index: '02',
    name: 'Marcos Dacunda González',
    role: 'Analista de Sistemas | Desarrollador Backend | Líder de Ventas & Gestión Administrativa | Técnico de PC & Redes.',
    url: 'https://www.linkedin.com/in/marcos-dacunda/',
    date: '25 de noviembre de 2021',
    kind: 'academica',
    tag: 'Experiencia académica',
    relation: 'La conoció en Henry Bootcamp, cuando Ailín trabajaba como Teaching Assistant.',
    before: 'Excelente persona y profesional, ',
    emphasis: 'siempre dispuesta a ayudar, muy responsable, organizada',
    after:
      ', la conocí hace poco en Henry como Teacher Asistant, fue y es una gran guía en este nuevo desafio que es el BootCamp. Le deseo mucho éxito en este Rubro de IT.',
  },
  {
    id: 'pablo-clavijo',
    index: '03',
    name: 'Pablo David Clavijo',
    role: 'Software Dev @ ESCO S.A.',
    url: 'https://www.linkedin.com/in/pablo-david-c-7653a610a/',
    date: '10 de noviembre de 2021',
    before: 'Ailin tiene una energía que contagia y siempre te levanta. Siempre dispuesta a ayudar y dar una mano, con ',
    emphasis: 'muy buena oratoria y muy clara',
    after: '. Ailin puede ser una gran adición para cualquier equipo',
  },
  {
    id: 'hernan-diaz',
    index: '04',
    name: 'Hernán Díaz Daives',
    role: 'Sr Frontend Engineer - AI Developer.',
    url: 'https://www.linkedin.com/in/hernan-diaz-daives/',
    date: '10 de noviembre de 2021',
    kind: 'equipo',
    tag: 'Compañero de equipo',
    relation: 'Trabajó con Ailín en el mismo equipo.',
    before: 'Fabulosa persona con muchísimas energías y enfocada en sus tareas, ',
    emphasis: 'siempre dispuesta a dar una mano a sus compañeros',
    after:
      '. También cuenta con un espíritu motivacional incluso en los momentos tensos de un proyecto, siempre alentando y sacándote una sonrisa.',
  },
  {
    id: 'ludmila-balbi',
    index: '05',
    name: 'Ludmila Balbi',
    role: 'Full Stack Developer | Frontend Developer | Next JS, React JS, TypeScript, Node JS.',
    url: 'https://www.linkedin.com/in/ludmilabalbi/',
    date: '10 de noviembre de 2021',
    kind: 'academica',
    tag: 'Experiencia académica',
    relation: 'Estudió con Ailín.',
    before: 'Ailin fue una excelente compañera, siempre estaba ayudando cuando surgía un problema. Tiene unas ',
    emphasis: 'excelentes habilidades técnicas',
    after:
      ' y conocimientos, muy buenas prácticas además de capacidad de resolución en los problemas. Muy amable, con muchas capacidades de liderazgo y excelente integración en grupos.',
  },
  {
    id: 'paula-celman',
    index: '06',
    name: 'Paula Celman',
    role: 'Software developer | JavaScript, TypeScript, HTML, CSS, ReactJS, React Native, Redux, Angular, Tailwind CSS, Material UI, Bootstrap, Figma',
    url: 'https://www.linkedin.com/in/paula-celman/',
    date: '29 de noviembre de 2023',
    kind: 'supervision',
    tag: 'Supervisión',
    relation: 'Ailín supervisaba a Paula.',
    before:
      'Es un placer trabajar con Ailin Rutchle. Su actitud positiva hace que la experiencia a su lado sea sumamente grata, incluso en los momentos desafiantes. Ailin ejemplifica un ',
    emphasis: 'liderazgo inspirador y motivador',
    after:
      '. Su conocimiento en programación es excepcional y siempre está dispuesta a compartirlo generosamente. Cada día aprendo de ella y valoro enormemente esta oportunidad de crecimiento conjunto.',
  },
];

export const CONTACT: readonly ContactChannel[] = [
  { id: 'email', label: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/ailin-rutchle',
    href: SITE.linkedin,
    external: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/Ailin09',
    href: SITE.github,
    external: true,
  },
  {
    id: 'cv',
    label: 'Descargar CV',
    value: 'PDF',
    href: SITE.cv,
    download: true,
    fileName: SITE.cvFileName,
  },
];
