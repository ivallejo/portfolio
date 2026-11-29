'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
import { Github, Linkedin, FileText, Mail, ChevronDown } from 'lucide-react';

const CV_URL = '/CV_Luis_Vallejo_Aguilar.pdf';
const LINKEDIN_URL = 'https://www.linkedin.com/in/fernandovallejoaguilar/';
const EMAIL = 'vallejoaguilar@gmail.com';

const navItems = [
  { id: 'about', label: 'Sobre mí' },
  { id: 'experience', label: 'Experiencia' },
  { id: 'projects', label: 'Proyectos' },
  { id: 'skills', label: 'Habilidades' },
  { id: 'education', label: 'Formación' },
];

const highlights = [
  { value: '13+', label: 'años en desarrollo de software' },
  { value: '5', label: 'profesionales Senior a mi cargo' },
  { value: '10+', label: 'productos digitales en el sector salud' },
  { value: '~20', label: 'microservicios integrados con el ERP de TOTTUS' },
];

const experiences = [
  {
    company: 'Auna (GSP Servicios Generales y Quality & Development Software)',
    logo: 'AU',
    period: 'Julio 2023 - Actualidad · Remoto',
    roles: [
      {
        title: 'Líder Técnico (Tech Lead)',
        period: 'Marzo 2024 - Actualidad',
        bullets: [
          'Llevé iniciativas de más de 10 productos digitales desde el requerimiento hasta producción, liderando y mentorizando a 5 profesionales Senior de Backend, Frontend y QA con Scrum.',
          'Anticipé impactos, dependencias y riesgos, analizando cada requerimiento de negocio con Technical Discovery antes de definir la solución técnica.',
          'Desacoplé 2 sistemas consumidores (Agendamiento y App Auna) de la base transaccional principal, diseñando una réplica de agendas con Kafka y DynamoDB.',
          'Garanticé la estabilidad de los flujos críticos en producción, diseñando DLQ, reintentos con backoff, circuit breakers, timeouts y fallbacks, con alarmas y autorrecuperación.',
          'Aceleré la creación de nuevos servicios, construyendo librerías internas compartidas, plantillas de microservicios, pipelines y módulos de IaC reutilizables.',
          'Lideré incidentes N3 en productos críticos, con diagnóstico, mitigación y análisis de causa raíz (RCA).',
          'Automaticé al 100 % la gestión operativa de datos que requería intervenciones manuales sobre las bases de datos, desarrollando 5 backoffices internos.',
          'Habilité la infraestructura de cada proyecto en AWS, definiendo los steps de los pipelines de Jenkins y sustentando ante DevOps repositorios, Vault y subcuentas con mapas de arquitectura, flujos Mermaid y costos operativos.',
          'Reduje los costos de AWS de los productos, eliminando ambientes sin uso y migrando recursos a AWS Lambda.',
          'Elevé la calidad del código de más de 10 proyectos, exigiendo pruebas unitarias con Jest y mocks de AWS, cobertura mínima en el pipeline y revisión en cada PR, apoyado en agentes de IA para code review.',
        ],
      },
      {
        title: 'Backend Developer Senior',
        period: 'Julio 2023 - Febrero 2024',
        bullets: [
          'Aseguré la ejecución y conciliación de las transacciones de pago del Portal Oncosalud, integrando SAP y la pasarela de pagos Niubiz.',
          'Mejoré la trazabilidad y el control financiero de los pagos, automatizando jobs de reportes diarios.',
          'Contribuí al despliegue independiente de un portal de 23 microfrontends, construyendo microservicios con NestJS y microfrontends con Angular y Module Federation.',
        ],
      },
    ],
  },
  {
    company: 'Neksys SAC',
    logo: 'NK',
    period: 'Septiembre 2021 - Junio 2023 · Remoto',
    roles: [
      {
        title: 'Desarrollador Senior',
        period: '',
        bullets: [
          'Integré cerca de 20 microservicios con sistemas ERP de TOTTUS, usando Node.js, .NET Core y TypeScript sobre Kafka y Google Pub/Sub.',
          'Desarrollé 5 microservicios distribuidos con Spring Boot y microfrontends con Angular, desplegados en GCP con Kubernetes.',
          'Mitigué vulnerabilidades detectadas con Snyk, gestionando secretos con Google Cloud Secret Manager y autenticación con Azure AD.',
        ],
      },
    ],
  },
  {
    company: 'Universidad Científica del Sur',
    logo: 'UC',
    period: 'Junio 2019 - Agosto 2021',
    roles: [
      {
        title: 'Analista Programador de Sistemas',
        period: '',
        bullets: [
          'Alivié la saturación del servidor principal durante la matrícula de todos los estudiantes, desarrollando un sistema de colas con Node.js, Angular y TypeScript.',
          'Mejoré la escalabilidad de sistemas internos, desarrollando microservicios con Node.js y Laravel Lumen, desplegados en AWS (EC2, Elastic Beanstalk, Lambda, API Gateway, RDS, S3 y CloudFront).',
          'Publiqué una app móvil híbrida en Apple Store y Google Play, desarrollándola con Ionic.',
        ],
      },
    ],
  },
];

const previousExperience = [
  {
    title: 'Jefe de Desarrollo de Sistemas',
    text: 'En Casuarinas International College (2014 – 2017) y Colegio León Pinelo (2017 – 2018). Desarrollé sistemas de admisión, tesorería y matrículas con pagos en línea por Visa, y participé en la implementación de SAP Business One HANA y StarSoft.',
  },
  {
    title: 'Analista Programador',
    text: 'En Dertec S.A.C., Métrica Andina (proyecto UPC), Medlab (hoy Synlab Perú), GCTI y Proyecto AJ Cadastre. Desarrollé módulos de ERP, gestión académica y resultados clínicos con C#, .NET, PHP, SQL Server y Oracle.',
  },
];

const featuredProject = {
  name: 'Réplica de Agendas',
  company: 'Auna',
  role: 'Tech Lead',
  description:
    'Los sistemas de Agendamiento y la App Auna consultaban directamente la base transaccional principal. Diseñé una réplica de agendas: cada cambio se publica como evento en Kafka, un consumidor lo procesa y lo guarda en DynamoDB, y los 2 sistemas consumidores leen desde la réplica.',
  outcome: '2 sistemas consumidores desacoplados de la base transaccional principal.',
  technologies: ['TypeScript', 'NestJS', 'Kafka', 'DynamoDB', 'AWS Lambda', 'EventBridge', 'Event-Driven Architecture'],
};

const projects = [
  {
    name: 'Plantillas y librerías reutilizables',
    company: 'Auna',
    period: 'Tech Lead',
    description:
      'Construí la base común de los nuevos servicios: librerías internas compartidas, plantillas de microservicios, pipelines y módulos de IaC reutilizables, para que cada proyecto arranque con los mismos estándares.',
    technologies: ['TypeScript', 'NestJS', 'Jenkins', 'Pulumi', 'IaC'],
  },
  {
    name: 'Backoffices internos',
    company: 'Auna',
    period: 'Tech Lead',
    description:
      'Desarrollé 5 backoffices internos que automatizaron al 100 % la gestión operativa de datos, que antes requería intervenciones manuales directamente sobre las bases de datos.',
    technologies: [] as string[],
  },
  {
    name: 'Compra de exámenes de laboratorio (México)',
    company: 'Auna',
    period: '2024',
    description:
      'Backend de una tienda en línea de exámenes médicos: catálogo, registro de pacientes, pago en línea y notificaciones automáticas del estado de la compra. Desplegado en ECS Fargate, con infraestructura como código en Pulumi.',
    technologies: ['TypeScript', 'NestJS', 'PostgreSQL', 'Pulumi', 'API Gateway', 'Cognito', 'ECS Fargate', 'RDS', 'DynamoDB', 'Lambda', 'SQS', 'SES', 'S3', 'Niubiz'],
  },
  {
    name: 'Notificaciones masivas - MiAuna',
    company: 'Auna',
    period: '2024',
    description:
      'Envío automatizado de notificaciones a usuarios de la app MiAuna a partir de un archivo Excel, procesado con flujos asíncronos en SQS y SNS para soportar envíos masivos.',
    technologies: ['TypeScript', 'NestJS', 'Pulumi', 'Cognito', 'ECS Fargate', 'DynamoDB', 'SQS', 'SNS', 'S3', 'API Gateway', 'Lambda'],
  },
  {
    name: 'Portal Oncosalud - Microservicios',
    company: 'Auna',
    period: '2023 - 2024',
    description:
      'Participé en la migración del portal Oncosalud de un monolito en Laravel a microservicios en AWS, con 23 microfrontends desplegables de forma independiente. Integré SAP y la pasarela Niubiz para pagos en línea y su conciliación, con jobs de reportes diarios.',
    technologies: ['TypeScript', 'NestJS', 'Angular', 'Module Federation', 'Nx', 'Pulumi', 'API Gateway', 'Cognito', 'ECS Fargate', 'PostgreSQL', 'TypeORM', 'SAP', 'Niubiz'],
  },
  {
    name: 'Estados de órdenes - ERP TOTTUS',
    company: 'Neksys',
    period: '2022',
    description:
      'Microservicios que automatizan la gestión de estados de órdenes del ERP de TOTTUS: procesan eventos y actualizan la información en tiempo real, sobre GCP con contenedores e integración continua.',
    technologies: ['Spring Boot', 'Node.js', 'C#', 'PostgreSQL', 'Kafka', 'Pub/Sub', 'GKE', 'Cloud SQL', 'Firestore', 'BigQuery', 'GitLab CI'],
  },
  {
    name: 'Procesamiento de pedidos - ERP TOTTUS',
    company: 'Neksys',
    period: '2021',
    description:
      'Integración de pedidos con sistemas externos mediante eventos asíncronos y trazabilidad de punta a punta, con una aplicación Angular para monitorear los pedidos y detectar fallos.',
    technologies: ['Node.js', 'C#', 'Angular', 'Kafka', 'Pub/Sub', 'GKE', 'Firestore', 'Datadog', 'GitLab CI/CD'],
  },
  {
    name: 'Sistema de colas de matrícula',
    company: 'Universidad Científica del Sur',
    period: '2019 - 2021',
    description:
      'Durante la matrícula, todos los estudiantes entraban a la vez y saturaban el servidor principal. Desarrollé un sistema de colas que ordena el ingreso y protege al servidor en los picos de demanda.',
    technologies: ['Node.js', 'TypeScript', 'Angular'],
  },
  {
    name: 'App Lucia',
    company: 'Universidad Científica del Sur',
    period: '2019 - 2021',
    description:
      'App móvil híbrida para los estudiantes, publicada en Apple Store y Google Play.',
    technologies: ['Ionic', 'Node.js', 'TypeScript'],
  },
];

const freelanceProjects = [
  {
    name: 'Portal de proveedores - Empresa naviera',
    meta: 'Full stack independiente · 2026',
    description:
      'Portal donde los proveedores registran sus comprobantes de pago, con o sin orden de compra. Los valida contra SUNAT y SAP, los envía a aprobación por área y empresa del grupo, y se contabilizan automáticamente en SAP cada día. Construido con arquitectura hexagonal y especificaciones aprobadas antes de implementar.',
    technologies: ['Angular 20', 'Tailwind CSS', '.NET 10', 'EF Core', 'SQL Server', 'JWT', 'Arquitectura hexagonal', 'SAP', 'SUNAT'],
  },
  {
    name: 'Femalab - Atenciones médicas',
    description: 'Citas, admisión, pagos y emisión de boletas con declaración en SUNAT.',
    technologies: ['C#', 'Laravel', 'SQL Server', 'MySQL'],
  },
  {
    name: 'Reportes - ERP PUCP',
    description: '7 reportes parametrizables, exportables a Excel, para el ERP de la PUCP.',
    technologies: ['PHP', 'Laravel', 'SQL'],
  },
];

const skills = [
  { group: 'Liderazgo', items: ['Technical Leadership', 'Technical Discovery', 'Estimación y planificación', 'Entrevistas técnicas', 'Mentoría y onboarding', 'Code Review', 'Incident Management', 'Postmortems / RCA', 'Scrum', 'Kanban'] },
  { group: 'Arquitectura', items: ['Microservicios', 'Event-Driven', 'CQRS', 'Event Sourcing', 'DDD', 'Arquitectura hexagonal', 'Clean Architecture', 'BFF', 'Multi-tenant', 'WebSockets / SSE', 'OpenAPI', 'Rate limiting', 'Idempotencia'] },
  { group: 'Backend', items: ['Node.js', 'TypeScript', 'NestJS', 'Express', 'Fastify', 'Java 17+', 'Spring Boot', 'Spring Cloud', 'Python', 'FastAPI', 'Django', '.NET Core', 'Laravel', 'GraphQL', 'APIs REST'] },
  { group: 'Frontend', items: ['Angular', 'RxJS', 'NgRx', 'React', 'Redux', 'Vue.js', 'Tailwind CSS', 'Microfrontends', 'Module Federation', 'Ionic'] },
  { group: 'AWS', items: ['Lambda', 'API Gateway', 'Step Functions', 'ECS', 'DynamoDB', 'RDS', 'Aurora', 'MSK', 'EventBridge', 'SQS', 'SNS', 'S3', 'CloudFront', 'Cognito', 'Secrets Manager', 'CloudWatch', 'VPC', 'IAM', 'Route 53'] },
  { group: 'GCP', items: ['Kubernetes (GKE)', 'Cloud Run', 'Cloud Functions', 'Pub/Sub', 'BigQuery', 'Firestore', 'Secret Manager'] },
  { group: 'Mensajería y datos', items: ['Apache Kafka', 'RabbitMQ', 'Google Pub/Sub', 'BullMQ', 'Redis', 'PostgreSQL', 'MySQL', 'SQL Server', 'Oracle', 'MongoDB', 'DynamoDB', 'Elasticsearch', 'Power BI'] },
  { group: 'DevOps', items: ['Docker', 'Kubernetes', 'Jenkins', 'GitLab CI/CD', 'GitHub Actions', 'Terraform', 'Pulumi', 'AWS CDK', 'Serverless Framework', 'Nginx', 'Linux'] },
  { group: 'Observabilidad y seguridad', items: ['Datadog', 'Grafana', 'Prometheus', 'OpenTelemetry', 'OAuth 2.0', 'JWT', 'Keycloak', 'HashiCorp Vault', 'AWS KMS', 'AWS WAF', 'Snyk', 'OWASP Top 10'] },
  { group: 'Integraciones', items: ['Niubiz', 'Culqi', 'Mercado Pago', 'Stripe', 'PayPal', 'SAP (RFC, BAPI, OData)', 'Facturación electrónica SUNAT', 'Amazon SES', 'Twilio', 'WhatsApp API'] },
  { group: 'Calidad', items: ['Jest', 'JUnit', 'Mockito', 'Cypress', 'Playwright', 'TDD', 'SonarQube', 'Postman'] },
  { group: 'IA', items: ['APIs de LLM (OpenAI, AWS Bedrock, Claude)', 'Agentes de IA para code review', 'Claude Code', 'MCP', 'GitHub Copilot'] },
];

const socialLinks = [
  { icon: Github, href: 'https://github.com/ivallejo', label: 'GitHub', color: 'bg-gray-800 hover:bg-gray-700' },
  { icon: Linkedin, href: LINKEDIN_URL, label: 'LinkedIn', color: 'bg-blue-600 hover:bg-blue-700' },
  { icon: Mail, href: `mailto:${EMAIL}`, label: 'Correo', color: 'bg-orange-500 hover:bg-orange-600' },
  { icon: FileText, href: CV_URL, label: 'Currículum en PDF', color: 'bg-green-600 hover:bg-green-700' },
];

const isExternal = (href: string) => href.startsWith('http');

function Tag({ children }: { children: React.ReactNode }) {
  return <span className="bg-gray-900 text-white px-1.5 py-0.5 rounded-md text-[10px] font-light">{children}</span>;
}

function DiagramNode({ title, detail, accent = false }: { title: string; detail: string; accent?: boolean }) {
  return (
    <div
      className={`rounded-md border px-3 py-2 text-center w-full md:w-auto md:flex-1 ${
        accent ? 'border-blue-600 bg-blue-50' : 'border-gray-200 bg-white'
      }`}
    >
      <p className="text-xs font-medium text-gray-900">{title}</p>
      <p className="text-[10px] font-light text-gray-500">{detail}</p>
    </div>
  );
}

function DiagramArrow({ label }: { label?: string }) {
  return (
    <div className="flex md:flex-col items-center justify-center gap-1 text-gray-400 shrink-0" aria-hidden="true">
      <span className="md:hidden">↓</span>
      <span className="hidden md:inline">→</span>
      {label && <span className="text-[10px] font-light text-gray-500">{label}</span>}
    </div>
  );
}

function ReplicaDiagram() {
  return (
    <figure className="mt-4">
      <div
        className="flex flex-col md:flex-row md:items-stretch items-center gap-2"
        role="img"
        aria-label="Flujo de la réplica de agendas: la base transaccional publica cambios como eventos en Kafka, un consumidor los guarda en DynamoDB y los sistemas de Agendamiento y App Auna leen desde la réplica."
      >
        <DiagramNode title="Base transaccional" detail="origen de las agendas" />
        <DiagramArrow label="eventos de cambio" />
        <DiagramNode title="Apache Kafka" detail="tópicos de agendas" />
        <DiagramArrow />
        <DiagramNode title="Consumidor" detail="procesa y transforma" />
        <DiagramArrow />
        <DiagramNode title="DynamoDB" detail="réplica de agendas" accent />
        <DiagramArrow label="lectura" />
        <div className="flex flex-row md:flex-col gap-2 w-full md:w-auto md:flex-1">
          <DiagramNode title="Agendamiento" detail="consumidor" />
          <DiagramNode title="App Auna" detail="consumidor" />
        </div>
      </div>
      <figcaption className="mt-2 text-[10px] font-light text-gray-500 text-center">
        Diagrama simplificado. Los consumidores ya no consultan la base transaccional.
      </figcaption>
    </figure>
  );
}

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-light">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-gray-900/90 backdrop-blur border-b border-white/10">
        <div className="max-w-5xl mx-auto px-6 h-12 flex items-center justify-between gap-4">
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hidden sm:block text-sm font-medium text-white whitespace-nowrap">
            Luis Vallejo
          </button>
          <div className="flex gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden text-xs sm:text-sm text-gray-300 mx-auto sm:mx-0">
            {navItems.map((item) => (
              <button key={item.id} onClick={() => scrollToSection(item.id)} className="hover:text-white transition-colors whitespace-nowrap">
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-[calc(100vh-3rem)] flex flex-col items-center justify-center px-8 lg:px-16 xl:px-24 relative">
        <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden bg-gray-700 ring-4 ring-white/10">
            <Image src="/avatar.jpeg" alt="Luis Fernando Vallejo Aguilar" width={128} height={128} className="w-full h-full object-cover object-top" priority />
          </div>

          <h1 className="text-3xl md:text-4xl font-light mb-4 text-white tracking-tight">Luis Fernando Vallejo Aguilar</h1>

          <h2 className="text-base md:text-lg text-gray-300 mb-4 font-light tracking-wide">
            Tech Lead | Node.js · TypeScript · AWS · Kafka · Microservicios
          </h2>

          <p className="max-w-xl mx-auto text-sm text-gray-400 mb-8 leading-relaxed">
            Lidero a 5 profesionales Senior sobre más de 10 productos digitales del sector salud, y sigo trabajando sobre el código. Lima, Perú.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
            <a
              href={`mailto:${EMAIL}`}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-medium transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 text-sm"
            >
              <Mail className="w-4 h-4" />
              Ponte en contacto
            </a>
            <a
              href={CV_URL}
              download
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-md font-medium transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 text-sm"
            >
              <FileText className="w-4 h-4" />
              Descargar CV
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 hover:bg-white/20 text-white px-6 py-2 rounded-md font-medium transition-all duration-300 flex items-center justify-center gap-2 text-sm"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-center">
          <button
            onClick={() => scrollToSection('about')}
            aria-label="Ir a la sección Sobre mí"
            className="flex flex-col items-center text-gray-400 hover:text-white transition-colors duration-300 group focus:outline-none"
          >
            <ChevronDown className="w-6 h-6 group-hover:animate-bounce" />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="scroll-mt-12 py-16 px-6 lg:px-10 xl:px-16 bg-gray-50 text-gray-900">
        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-light mb-4 text-gray-900 tracking-tight">Sobre mí</h2>
              <div className="space-y-4 text-base leading-relaxed font-light">
                <p>
                  Soy <strong className="font-medium">Tech Lead</strong> con más de 13 años en backend y sistemas distribuidos. En Auna lidero a 5 profesionales Senior de Backend, Frontend y QA sobre más de 10 productos digitales del sector salud, desde el requerimiento hasta producción.
                </p>
                <p>
                  Antes de definir cada solución analizo impactos, dependencias y riesgos con <strong className="font-medium">Technical Discovery</strong>. Diseño arquitecturas de microservicios y event-driven con <strong className="font-medium">Node.js</strong>, <strong className="font-medium">TypeScript</strong>, <strong className="font-medium">Kafka</strong> y <strong className="font-medium">AWS</strong>, y sigo trabajando sobre el código.
                </p>
                <p>
                  También lidero incidentes N3 con análisis de causa raíz y reviso el código de todo mi equipo, apoyándome en agentes de IA para code review, alertas y seguridad.
                </p>
              </div>
              <div className="flex gap-3 mt-6">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    title={social.label}
                    {...(isExternal(social.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className={`w-10 h-10 rounded-md ${social.color} flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-lg`}
                  >
                    <social.icon className="w-5 h-5 text-white" />
                  </a>
                ))}
              </div>
            </div>
            <div className="lg:order-last">
              <div className="rounded-lg overflow-hidden shadow-2xl">
                <Image src="/aws.jpeg" alt="Luis Fernando Vallejo presentando" width={500} height={400} className="w-full h-auto object-cover" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
            {highlights.map((item) => (
              <div key={item.label} className="bg-white rounded-md p-4 shadow-sm border border-gray-100 text-center">
                <div className="text-2xl font-medium text-blue-600">{item.value}</div>
                <div className="text-xs text-gray-600 mt-1">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="scroll-mt-12 py-16 px-6 lg:px-10 xl:px-16 bg-white text-gray-900">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-light mb-8 text-center tracking-tight">Experiencia</h2>
          <div className="space-y-10">
            {experiences.map((exp) => (
              <div key={exp.company} className="flex gap-5 items-start">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center text-white font-medium text-lg shadow-lg">{exp.logo}</div>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-medium text-gray-900">{exp.company}</h3>
                  <div className="text-gray-500 mb-3 font-light text-xs">{exp.period}</div>
                  <div className="space-y-4">
                    {exp.roles.map((role) => (
                      <div key={role.title}>
                        <h4 className="text-base font-medium text-gray-800">{role.title}</h4>
                        {role.period && <div className="text-gray-500 mb-1 font-light text-xs">{role.period}</div>}
                        <ul className="list-disc pl-5 space-y-1 text-gray-700 leading-relaxed font-light text-sm">
                          {role.bullets.map((b) => (
                            <li key={b}>{b}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            <div className="flex gap-5 items-start">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center text-gray-700 font-medium text-sm">2012</div>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-medium text-gray-900">Experiencia previa</h3>
                <div className="text-gray-500 mb-3 font-light text-xs">2012 - 2019</div>
                <div className="space-y-2 text-gray-700 leading-relaxed font-light text-sm">
                  {previousExperience.map((p) => (
                    <p key={p.title}>
                      <strong className="font-medium">{p.title}</strong> {p.text.charAt(0).toLowerCase() + p.text.slice(1)}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="scroll-mt-12 py-16 px-6 lg:px-10 xl:px-16 bg-gray-50 text-gray-900">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-light mb-8 text-center tracking-tight">Proyectos destacados</h2>

          <article className="border border-gray-100 rounded-md p-5 md:p-6 bg-white mb-6">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="bg-blue-600 text-white px-2 py-0.5 rounded-md text-xs font-medium">Destacado</span>
              <span className="text-gray-500 font-light text-xs">
                {featuredProject.company} · {featuredProject.role}
              </span>
            </div>
            <h3 className="text-lg font-medium text-gray-900 leading-tight mb-2">{featuredProject.name}</h3>
            <p className="text-gray-600 mb-2 leading-relaxed font-light text-sm">{featuredProject.description}</p>
            <p className="text-gray-900 mb-3 text-sm">
              <span className="font-medium">Resultado:</span> <span className="font-light">{featuredProject.outcome}</span>
            </p>
            <div className="flex flex-wrap gap-1">
              {featuredProject.technologies.map((tech) => (
                <Tag key={tech}>{tech}</Tag>
              ))}
            </div>
            <ReplicaDiagram />
          </article>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {projects.map((project) => (
              <div key={project.name} className="border border-gray-100 rounded-md p-4 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 bg-white">
                <h3 className="text-base font-medium text-gray-900 leading-tight mb-1">{project.name}</h3>
                <p className="text-gray-500 font-light text-xs mb-2">
                  {project.company} · {project.period}
                </p>
                <p className="text-gray-600 mb-2 leading-relaxed font-light text-xs">{project.description}</p>
                {project.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.map((tech) => (
                      <Tag key={tech}>{tech}</Tag>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <h3 className="text-base font-light mb-4 text-center tracking-tight text-gray-700">Proyectos freelance</h3>
          <div className="grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {freelanceProjects.map((project, index) => (
              <div
                key={project.name}
                className={`border border-gray-100 rounded-md p-3 bg-white ${index === 0 ? 'sm:col-span-2' : ''}`}
              >
                <h4 className="text-sm font-medium mb-1 text-gray-900">{project.name}</h4>
                {'meta' in project && <p className="text-gray-500 font-light text-xs mb-1">{project.meta}</p>}
                <p className="text-gray-600 mb-2 leading-relaxed font-light text-xs">{project.description}</p>
                <div className="flex flex-wrap gap-1">
                  {project.technologies.map((tech) => (
                    <Tag key={tech}>{tech}</Tag>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="scroll-mt-12 py-16 px-6 lg:px-10 xl:px-16 bg-white text-gray-900">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-light mb-8 text-center tracking-tight">Habilidades</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {skills.map((s) => (
              <div key={s.group}>
                <h3 className="text-sm font-medium text-gray-900 mb-2">{s.group}</h3>
                <div className="flex flex-wrap gap-1">
                  {s.items.map((item) => (
                    <span key={item} className="bg-gray-100 text-gray-800 px-2 py-0.5 rounded-md text-xs">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="scroll-mt-12 py-16 px-6 lg:px-10 xl:px-16 bg-gray-50 text-gray-900">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-light mb-8 text-center tracking-tight">Formación e idiomas</h2>
          <div className="space-y-4 text-sm">
            <div className="bg-white rounded-md p-4 border border-gray-100">
              <h3 className="font-medium text-gray-900">Universidad Peruana de Ciencias Aplicadas (UPC)</h3>
              <p className="text-gray-600 font-light">Ingeniería de Sistemas, en curso (7.º ciclo, egreso estimado en 2027).</p>
            </div>
            <div className="bg-white rounded-md p-4 border border-gray-100">
              <h3 className="font-medium text-gray-900">Instituto Superior Privado CIBERTEC</h3>
              <p className="text-gray-600 font-light">Computación e Informática (2010 – 2013). Tercio Superior.</p>
            </div>
            <div className="bg-white rounded-md p-4 border border-gray-100">
              <h3 className="font-medium text-gray-900">Idiomas</h3>
              <p className="text-gray-600 font-light">Español: nativo · Inglés: intermedio en lectura y escritura técnica</p>
            </div>
            <div className="bg-white rounded-md p-4 border border-gray-100">
              <h3 className="font-medium text-gray-900">Certificaciones</h3>
              <p className="text-gray-600 font-light">AWS Certified Cloud Practitioner</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-6 lg:px-10 xl:px-16 bg-gray-900 text-gray-400">
        <div className="max-w-5xl mx-auto text-center space-y-4">
          <p className="text-base text-white font-light">¿Conversamos?</p>
          <div className="flex justify-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                title={social.label}
                {...(isExternal(social.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className={`w-10 h-10 rounded-md ${social.color} flex items-center justify-center transition-all duration-300 transform hover:scale-110`}
              >
                <social.icon className="w-5 h-5 text-white" />
              </a>
            ))}
          </div>
          <p className="text-sm font-light">
            <a href={`mailto:${EMAIL}`} className="text-blue-400 hover:text-blue-300 transition-colors">
              {EMAIL}
            </a>{' '}
            · Lima, Perú
          </p>
          <p className="text-xs font-light">Sitio construido con Next.js, React y Tailwind CSS.</p>
        </div>
      </footer>
    </div>
  );
}
