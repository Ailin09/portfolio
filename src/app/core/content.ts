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
  title: 'Ailín Rutchle — Senior Frontend Engineer',
  description:
    'Senior Frontend Engineer. Aplicaciones enterprise con Angular, React y TypeScript. Argentina · Remoto.',
  email: 'rutchleailin@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ailin-rutchle/',
  github: 'https://github.com/Ailin09',
  cv: '/cv/ailin-rutchle.pdf',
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
}

export const PROJECTS: readonly Project[] = [
  {
    slug: 'reale-mini-flotas',
    index: '01',
    title: 'Reale Mini Flotas',
    category: 'Desarrollo de producto / Frontend',
    technologies: ['Angular 18', 'Angular Material', 'Signals', 'Arquitectura standalone'],
    summary: 'Plataforma de gestión de flotas.',
    composition: 'monument',
    marks: [{ src: '/images/reale.png', alt: 'Logotipo de Reale' }],
    shots: [],
    facts: [
      {
        label: 'Frontend',
        value: 'Angular 18, Angular Material, Signals y arquitectura standalone.',
      },
      {
        label: 'Contexto',
        value:
          'Desarrollo enterprise en Innevo Chile. La arquitectura se definió con Angular 18, Signals y Angular Material.',
      },
    ],
  },
  {
    slug: 'surticket',
    index: '02',
    title: 'SurTicket',
    category: 'Desarrollo web',
    technologies: ['Angular 16', 'Bootstrap'],
    summary: 'Sitio web para presentar servicios y facilitar el contacto comercial.',
    composition: 'invert',
    marks: [{ src: '/images/surticket.svg', alt: 'Logotipo de SurTicket' }],
    shots: [],
    facts: [
      { label: 'Frontend', value: 'Angular 16 y Bootstrap.' },
      {
        label: 'Contexto',
        value:
          'El rol de Lead Frontend en Innevo Chile incluyó aplicaciones web con Angular 16 y Bootstrap.',
      },
    ],
  },
  {
    slug: 'innevo',
    index: '03',
    title: 'Innevo',
    category: 'Experiencia web',
    technologies: ['Qwik', 'Tailwind CSS'],
    summary: 'Landing page corporativa, con foco en interfaz, estructura y rendimiento.',
    composition: 'crop',
    marks: [{ src: '/images/Innevoo.png', alt: 'Logotipo de Innevo' }],
    shots: [],
    facts: [
      { label: 'Frontend', value: 'Qwik y Tailwind CSS.' },
      {
        label: 'Enfoque',
        value: 'Interfaz, estructura de la página y rendimiento.',
      },
    ],
  },
  {
    slug: 'reale-denuncio',
    index: '04',
    title: 'Reale Denuncio',
    category: 'Desarrollo frontend',
    technologies: ['Angular 18', 'PrimeNG'],
    summary: 'Aplicación empresarial de denuncias digitales.',
    composition: 'rail',
    marks: [{ src: '/images/reale.png', alt: 'Logotipo de Reale' }],
    shots: [],
    facts: [
      { label: 'Frontend', value: 'Angular 18 y PrimeNG.' },
      {
        label: 'Contexto',
        value:
          'Trabajo de frontend enterprise en Innevo Chile, en aplicaciones del rubro seguros.',
      },
    ],
  },
  {
    slug: 'reale-cotizador',
    index: '05',
    title: 'Reale Cotizador',
    category: 'Desarrollo frontend',
    technologies: ['Angular 12', 'Bootstrap'],
    summary: 'Aplicación web de cotización.',
    composition: 'split',
    marks: [{ src: '/images/reale.png', alt: 'Logotipo de Reale' }],
    shots: [],
    facts: [
      { label: 'Frontend', value: 'Angular 12 y Bootstrap.' },
      {
        label: 'Contexto',
        value: 'Desarrollo frontend en Innevo Chile, dentro de las aplicaciones del rubro seguros.',
      },
    ],
  },
  {
    slug: 'revai',
    index: '06',
    title: 'REVAI',
    category: 'Desarrollo frontend',
    technologies: ['React', 'Redux', 'Docker'],
    summary: 'Componentes, features nuevas y migración a microfrontends.',
    composition: 'dense',
    marks: [{ src: '/images/REVAI.jfif', alt: 'Logotipo de REVAI' }],
    shots: [],
    facts: [
      {
        label: 'Rol',
        value: 'Full Stack Developer en REVAI, de diciembre de 2021 a julio de 2022. Metodología SCRUM.',
      },
      {
        label: 'Producto',
        value: 'Componentes de interfaz, corrección de bugs y desarrollo de features nuevas.',
      },
      {
        label: 'Arquitectura',
        value: 'Migración de la aplicación a microfrontends. React y Redux en el frontend.',
      },
      {
        label: 'Entornos',
        value: 'Docker para desarrollo y producción.',
      },
      {
        label: 'Datos',
        value: 'En el mismo rol: backend de microservicios, MySQL y MongoDB.',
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
    period: '2022 a 2026',
    roles: [
      {
        period: '2024–2026',
        title: 'Tech Lead Frontend',
        points: [
          'Definición de arquitectura frontend y stack tecnológico.',
          'Desarrollo de aplicaciones empresariales con Angular 18.',
          'Uso de Angular Signals y Angular Material.',
          'Liderazgo técnico, revisión de código y estándares.',
          'Mentoría y workshops sobre Angular Signals e inyección moderna.',
          'Colaboración con UX/UI y equipos técnicos.',
          'Soporte transversal a proyectos de la software factory.',
        ],
        technologies: ['Angular 18', 'Signals', 'Angular Material', 'NgRx', 'TypeScript', 'GitLab'],
      },
      {
        period: '2023–2024',
        title: 'Agile Facilitator / Lead Frontend',
        points: [
          'Liderazgo de desarrollo web y mobile con Angular 16.',
          'Implementación de funcionalidades y resolución de incidentes en producción.',
          'Gestión de estado global con NgRx.',
          'Integración de Firebase para almacenamiento de imágenes.',
          'Facilitación de Planning, Daily, Retrospective y Refinement.',
        ],
        technologies: ['Angular 16', 'NgRx', 'Bootstrap', 'Firebase', 'GitLab'],
      },
      {
        period: '2022–2023',
        title: 'Full Stack Developer',
        points: [
          'Desarrollo de aplicaciones web con Angular y TypeScript.',
          'Integración con backend basado en microservicios.',
          'Trabajo con MongoDB y Oracle.',
          'Desarrollo colaborativo bajo metodologías ágiles.',
        ],
        technologies: ['Angular', 'TypeScript', 'MongoDB', 'Oracle', 'Microservicios'],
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
          'Desarrollo y mejora de componentes frontend.',
          'Migración hacia una arquitectura de microfrontends.',
          'Trabajo con backend orientado a microservicios.',
          'Configuración de entornos con Docker.',
          'Administración de bases de datos MySQL y MongoDB.',
        ],
        technologies: ['React', 'Redux', 'Docker', 'MySQL', 'MongoDB'],
      },
    ],
  },
  {
    id: 'follow-hub',
    name: 'Follow Hub Digital Logístico',
    period: 'Enero a mayo 2022',
    roles: [
      {
        period: 'Enero a mayo 2022',
        title: 'Frontend Developer',
        points: [
          'Diseño de estructura web y componentes reutilizables.',
          'Implementación de interfaces con Material UI.',
          'Colaboración con diseño mediante Figma.',
          'Coordinación de tareas mediante Monday.',
        ],
        technologies: ['React', 'Redux', 'Material UI', 'Figma', 'Monday'],
      },
    ],
  },
  {
    id: 'henry',
    name: 'Henry Bootcamp',
    period: 'Septiembre a diciembre 2021',
    roles: [
      {
        period: 'Septiembre a diciembre 2021',
        title: 'Full-Stack Teaching Assistant',
        points: [
          'Mentoría a estudiantes de desarrollo Full Stack.',
          'Soporte en resolución de ejercicios y pair programming.',
          'Colaboración en la mejora de procesos académicos.',
        ],
        technologies: [],
      },
    ],
  },
];

export const PROFILE = {
  kicker: 'Aplicaciones / Productos digitales',
  years: '05',
  yearsLabel: 'Años de experiencia',
  notes: [
    {
      index: '01',
      label: 'Enfoque',
      title: 'Construir.',
      body: 'Aplicaciones web, principalmente con Angular y también con React.',
    },
    {
      index: '02',
      label: 'Experiencia',
      title: 'Resolver.',
      body: 'He trabajado en proyectos empresariales participando en decisiones de arquitectura, desarrollo de componentes reutilizables, gestión de estado e integración con backend.',
    },
    {
      index: '03',
      label: 'Filosofía',
      title: 'Pensar en el producto.',
      body: 'Me interesa crear soluciones mantenibles, trabajar en colaboración con equipos multidisciplinarios y aportar tanto a la calidad del código como a la evolución de los productos.',
    },
  ],
  human:
    'Campeona metropolitana de tango salón y profesora. El mismo cuidado de ritmo y de pareja lo llevo al trabajo en equipo.',
} as const;

export const STACK: readonly StackGroup[] = [
  {
    index: '01',
    title: 'Frontend',
    items: ['Angular', 'React', 'TypeScript', 'JavaScript'],
  },
  {
    index: '02',
    title: 'Arquitectura y estado',
    items: ['Angular Signals', 'RxJS', 'NgRx', 'Redux', 'Standalone components', 'Microfrontends'],
  },
  {
    index: '03',
    title: 'UI y estilos',
    items: ['Angular Material', 'PrimeNG', 'Material UI', 'Bootstrap', 'Tailwind CSS', 'HTML', 'CSS', 'SCSS'],
  },
  {
    index: '04',
    title: 'Backend y datos',
    items: ['Microservicios', 'Firebase', 'MongoDB', 'Oracle', 'MySQL'],
  },
  {
    index: '05',
    title: 'Herramientas',
    items: ['Git', 'GitLab', 'Docker'],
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
  },
];
