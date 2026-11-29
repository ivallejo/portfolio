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
          'Llevé iniciativas de más de 10 productos digitales desde el requerimiento hasta producción, liderando a 5 profesionales Senior de Backend, Frontend y QA con Scrum.',
          'Anticipé impactos, dependencias y riesgos, analizando cada requerimiento de negocio con Technical Discovery antes de definir la solución técnica.',
          'Desacoplé 2 sistemas consumidores (Agendamiento y App Auna) de la base transaccional principal, diseñando una réplica de agendas con Kafka y DynamoDB.',
          'Lideré incidentes N3 en productos críticos, con diagnóstico, mitigación y análisis de causa raíz (RCA).',
          'Automaticé al 100 % la gestión operativa de datos que requería intervenciones manuales sobre las bases de datos, desarrollando 5 backoffices internos.',
          'Habilité la infraestructura de cada proyecto en AWS, definiendo los steps de los pipelines de Jenkins y sustentando ante DevOps repositorios, Vault y subcuentas con mapas de arquitectura, flujos Mermaid y costos operativos.',
          'Reforcé la calidad del código de más de 10 proyectos, revisando el trabajo de todo mi equipo y usando agentes de IA para code review, alertas y seguridad.',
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
          'Mejoré la escalabilidad de sistemas internos, desarrollando microservicios con Node.js y Laravel Lumen.',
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

const projects = [
  {
    name: 'Réplica de Agendas - Auna',
    period: 'Tech Lead',
    type: 'Profesional',
    description:
      'Diseño de una réplica de agendas para desacoplar 2 sistemas consumidores, Agendamiento y App Auna, de la base transaccional principal. Los cambios se propagan como eventos por Kafka y se almacenan en DynamoDB, de modo que las consultas de los consumidores ya no dependen de la base principal.',
    technologies: ['TypeScript', 'NestJS', 'Kafka', 'DynamoDB', 'AWS', 'Lambda', 'EventBridge', 'Event-Driven Architecture'],
  },
  {
    name: 'Compra de Exámenes Laboratorio - MX',
    period: '2024',
    type: 'Profesional',
    description:
      'Backend para una aplicación web que permite a los usuarios comprar exámenes médicos de manera sencilla, similar a un carrito de compras. Los usuarios pueden elegir entre diferentes tipos de exámenes, registrar sus datos y realizar el pago en línea de forma segura. El sistema gestiona la información de los productos, los datos de los pacientes y el proceso de pago, además de enviar notificaciones automáticas sobre el estado de la compra.',
    technologies: ['TypeScript', 'NestJS', 'PostgreSQL', 'Pulumi', 'AWS', 'API Gateway', 'Cognito', 'ECS Fargate', 'Docker', 'ECR', 'RDS', 'DynamoDB', 'Lambda', 'SQS', 'Niubiz', 'SES', 'S3'],
  },
  {
    name: 'Gestión de Notificaciones - MiAuna',
    period: '2024',
    type: 'Profesional',
    description:
      'Solución para el envío automatizado de notificaciones a usuarios de la app MiAuna, a partir de la carga de un archivo Excel con los números de contacto. El proceso utiliza flujos asincrónicos para procesar los datos y enviar notificaciones de manera eficiente y segura. La infraestructura se implementó en AWS, permitiendo alta disponibilidad y escalabilidad.',
    technologies: ['TypeScript', 'NestJS', 'Pulumi', 'AWS', 'Cognito', 'ECS', 'Fargate', 'DynamoDB', 'SQS', 'SNS', 'S3', 'API Gateway', 'Docker', 'Lambda'],
  },
  {
    name: 'Portal Oncosalud - Microservicios',
    period: '2023 - 2024',
    type: 'Profesional',
    description:
      'Migración del portal Oncosalud de una arquitectura monolítica en Laravel a microservicios en AWS, con un portal de 23 microfrontends desplegables de forma independiente. Integración con SAP y la pasarela de pagos Niubiz para la gestión de pacientes, programas y pagos en línea, con jobs de reportes diarios y patrones como Backend for Frontend y monorepositorio.',
    technologies: ['TypeScript', 'NestJS', 'Laravel', 'Angular', 'Module Federation', 'Pulumi', 'AWS', 'API Gateway', 'Cognito', 'ECS Fargate', 'Docker', 'PostgreSQL', 'SAP', 'Niubiz', 'TypeORM', 'NX'],
  },
  {
    name: 'Actualización de Estados de Órdenes - ERP Tottus',
    period: '2022',
    type: 'Profesional',
    description:
      'Modernización del sistema ERP de Tottus mediante microservicios para automatizar la gestión de estados de órdenes. La solución procesa eventos y actualiza la información en tiempo real, sobre una arquitectura cloud nativa en Google Cloud Platform con contenedores, integración continua y servicios gestionados.',
    technologies: ['Spring Boot', 'Node.js', 'C#', 'PostgreSQL', 'Kafka', 'Google Cloud', 'GKE', 'Docker', 'GitLab CI', 'Secret Manager', 'Firestore', 'BigQuery', 'Pub/Sub', 'Kustomize', 'CloudSQL'],
  },
  {
    name: 'Procesamiento de Pedidos - ERP Tottus',
    period: '2021',
    type: 'Profesional',
    description:
      'Sistema de procesamiento de pedidos para integración con sistemas externos mediante flujos de eventos asincrónicos, con trazabilidad completa del proceso. Incluye una aplicación Angular para monitorear los pedidos, consultar su estado de registro y detectar fallos.',
    technologies: ['Node.js', 'C#', 'Angular', 'Google Cloud', 'GKE', 'Docker', 'Kafka', 'Pub/Sub', 'Firestore', 'Secret Manager', 'DataDog', 'GitLab CI/CD'],
  },
];

const personalProjects = [
  {
    name: 'Femalab - Gestión de Atenciones Médicas',
    description:
      'Sistema integral para la gestión de citas médicas que permite el registro de pacientes, especialidades y exámenes en el módulo de admisión. Gestiona pagos y genera boletas automáticamente, facilitando la declaración de facturas en SUNAT. Incluye reportes basados en órdenes médicas.',
    technologies: ['C#', 'MVC', 'SQL Server', 'MySQL', 'Laravel', 'jQuery', 'Bootstrap', 'IIS'],
  },
  {
    name: 'Portal de Proveedores',
    description:
      'Portal web para que los proveedores registren y actualicen sus servicios, consulten el estado de sus pagos y generen reportes de facturación.',
    technologies: ['PHP', 'Laravel', 'MySQL', 'jQuery', 'Bootstrap', 'JavaScript'],
  },
  {
    name: 'Módulo de Carnet Virtual',
    description:
      'Carnet virtual que integra datos de diferentes servicios y permite actualizar información personal e imágenes en tiempo real.',
    technologies: ['Angular', 'Laravel', 'MySQL', 'AWS', 'EC2', 'S3', 'Nginx', 'Bootstrap'],
  },
  {
    name: 'Módulo de Reportes - ERP PUCP',
    description:
      'Módulo de reportes para el ERP de la Pontificia Universidad Católica del Perú: 7 tipos de reportes con filtros y cálculos por parámetros, exportables a Excel con los formatos solicitados.',
    technologies: ['PHP', 'Laravel', 'SQL', 'jQuery', 'Bootstrap 5', 'Excel'],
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
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {projects.map((project) => (
              <div key={project.name} className="border border-gray-100 rounded-md p-4 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 bg-white">
                <h3 className="text-base font-medium text-gray-900 leading-tight mb-2">{project.name}</h3>
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-blue-600 text-white px-2 py-0.5 rounded-md text-xs font-medium">{project.type}</span>
                  <span className="text-gray-500 font-light text-xs">{project.period}</span>
                </div>
                <p className="text-gray-600 mb-2 leading-relaxed font-light text-xs">{project.description}</p>
                <div className="flex flex-wrap gap-1">
                  {project.technologies.map((tech) => (
                    <Tag key={tech}>{tech}</Tag>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <h3 className="text-xl font-light mb-6 text-center tracking-tight">Proyectos personales</h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {personalProjects.map((project) => (
              <div key={project.name} className="border border-gray-100 rounded-md p-4 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 bg-white">
                <div className="mb-2">
                  <span className="bg-green-600 text-white px-2 py-0.5 rounded-md text-xs font-medium">Personal</span>
                </div>
                <h4 className="text-base font-medium mb-2 text-gray-900">{project.name}</h4>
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
