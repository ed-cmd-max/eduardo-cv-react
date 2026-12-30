export const projects = [
  {
    name: "Taewoong", type: "web", tech: ["React", "Supabase", "PostgreSQL", "Netlify"],
    image: "projects/taewoong.webp", url: "https://taewong.netlify.app/index.html",
    es: ["Gestión deportiva", "Plataforma para una academia de taekwondo con perfiles, progreso deportivo y gestión de mensualidades.", "Desarrollé una plataforma Full Stack para una academia de taekwondo. Incluye perfiles de usuarios, roles, seguimiento del progreso deportivo y administración de mensualidades."],
    en: ["Sports management", "A taekwondo academy platform for profiles, athletic progress and monthly payments.", "Developed a Full Stack platform for a taekwondo academy, including user profiles, roles, athletic progress tracking and monthly payment management."],
  },
  {
    name: "Bienestar emocional", type: "mobile", tech: ["React Native", "Expo", "Node.js", "PostgreSQL", "JWT"], theme: "wellness",
    image: "projects/bienestar-acceso.webp",
    es: ["Aplicación móvil", "Aplicación de titulación para registrar emociones, consultar el historial y realizar actividades de autocuidado.", "Diseñé una solución cliente-servidor con gamificación y administración por roles. Implementé pruebas con Jest y Supertest y validé el sistema en Android físico."],
    en: ["Mobile application", "A graduation project for logging emotions, reviewing history and completing self-care activities.", "Designed a client-server solution with gamification and role-based administration. Implemented Jest and Supertest tests and validated the system on a physical Android device."],
  },
  {
    name: "EcoTrak", type: "mobile", tech: ["React Native", "TypeScript", "Express", "SQL"], theme: "eco",
    es: ["Sostenibilidad digital", "Seguimiento del tiempo de actividad del dispositivo para concientizar sobre su huella de carbono digital.", "Desarrollé una aplicación móvil orientada a la sostenibilidad digital que registra el tiempo de actividad del dispositivo y presenta información sobre su huella de carbono."],
    en: ["Digital sustainability", "Tracks device activity time to raise awareness of its digital carbon footprint.", "Developed a mobile application focused on digital sustainability that records device activity time and presents information about its carbon footprint."],
  },
  {
    name: "Logística e inventario", type: "web", tech: ["Python", "Django", "PostgreSQL", "GitLab CI/CD", "Playwright"], theme: "logistics",
    es: ["Gestión operativa", "Sistema para recepción de mercancía, órdenes de compra, devoluciones, picking y actualización de stock.", "Implementé procesos de recepción, verificación de órdenes, devoluciones y picking con actualización automática de stock. Validé reglas de negocio mediante pruebas unitarias e integración continua."],
    en: ["Operations management", "A system for receiving goods, purchase orders, returns, picking and stock updates.", "Implemented receiving, purchase order verification, returns and picking with automatic stock updates. Validated business rules with unit tests and continuous integration."],
  },
  {
    name: "Farmacia CRUD", type: "cloud", tech: ["Node.js", "Express", "Docker Compose", "AWS EC2/RDS"], theme: "cloud",
    es: ["Cloud Computing", "API REST y aplicación de farmacia desplegadas con contenedores y PostgreSQL en AWS.", "Desarrollé una API REST con Node.js y Express. Desplegué el frontend con Nginx y contenedores propios, y migré la persistencia a Amazon RDS PostgreSQL."],
    en: ["Cloud computing", "A pharmacy REST API and application deployed with containers and PostgreSQL on AWS.", "Developed a REST API with Node.js and Express. Deployed the frontend with Nginx and custom containers and migrated persistence to Amazon RDS PostgreSQL."],
  },
  {
    name: "Catálogo de películas", type: "cloud", tech: ["Angular", "Spring Boot", "PostgreSQL", "Docker", "AWS"], theme: "cloud",
    es: ["Cloud Computing", "Catálogo web con API REST y servicios separados para frontend, backend y base de datos.", "Implementé un catálogo de películas con Angular y Spring Boot. Organicé los servicios en contenedores Docker y realicé el despliegue en AWS EC2."],
    en: ["Cloud computing", "A web catalog with a REST API and separate frontend, backend and database services.", "Implemented a movie catalog with Angular and Spring Boot. Organized the services in Docker containers and deployed them to AWS EC2."],
  },
  {
    name: "Plataforma web Iglesia", type: "web", tech: ["Python", "Django", "JavaScript", "SQL"], theme: "logistics",
    es: ["Gestión de contenido", "Sistema autoadministrable con autenticación, gestión de rifas, control de ganadores y publicación de contenido.", "Desarrollé una plataforma web autoadministrable con autenticación de usuarios y módulos para gestionar rifas, ganadores y contenido."],
    en: ["Content management", "A self-managed system with authentication, raffles, winner management and content publishing.", "Developed a self-managed web platform with user authentication and modules for managing raffles, winners and content."],
  },
];

export const skillGroups = [
  ["Kotlin", "Android", "Jetpack Compose", "React Native", "Expo", "MVVM", "Retrofit"],
  ["React", "Angular", "TypeScript", "JavaScript", "HTML", "CSS", "Vite", "Ionic"],
  ["Node.js", "Express", "Python", "Django", "Java", "Spring Boot", "PHP", "Laravel", "REST", "JWT"],
  ["PostgreSQL", "MySQL", "SQL", "Supabase", "TypeORM", "Docker", "AWS", "Nginx", "Linux"],
  ["Jest", "Supertest", "Playwright", "Postman", "Git", "GitHub", "GitLab CI/CD", "Jira", "UML", "C4"],
];
