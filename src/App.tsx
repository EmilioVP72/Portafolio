import { useState, type FormEvent } from 'react';
import {
  Github,
  Linkedin,
  Mail,
  ArrowUpRight,
  Download,
  Terminal,
  Code2,
  Database,
  Server,
  Globe,
} from 'lucide-react';

type Lang = 'es' | 'en';

type Project = {
  name: string;
  image: string;
  stack: string[];
  links: { label: string; url: string }[];
  es: string;
  en: string;
};

const projects: Project[] = [
  {
    name: 'RODO Moto Mandados',
    image: '/projects/rodo-moto-mandados.png',
    stack: ['React', 'TypeScript', 'Node.js', 'Fastify', 'PostgreSQL', 'Prisma', 'Socket.IO', 'Redis', 'PWA'],
    links: [
      { label: 'Frontend', url: 'https://github.com/EmilioVP72/rodo-moto-mandados-frontend' },
      { label: 'Backend', url: 'https://github.com/EmilioVP72/rodo-moto-mandados-backend' },
    ],
    es: 'Plataforma de mandados con catálogo de restaurantes, pedidos, despacho y rastreo GPS en tiempo real. Incluye experiencia PWA para clientes, locales, repartidores y administración.',
    en: 'Delivery platform with restaurant catalogs, orders, dispatch and live GPS tracking. Its PWA supports customers, partner stores, riders and administrators.',
  },
  {
    name: 'RODO',
    image: '/projects/rodo.png',
    stack: ['Frontend', 'Backend'],
    links: [
      { label: 'Frontend', url: 'https://github.com/EmilioVP72/RODO_frontend' },
      { label: 'Backend', url: 'https://github.com/EmilioVP72/RODO_backend' },
    ],
    es: 'Sistema web full stack organizado en repositorios separados de frontend y backend.',
    en: 'Full stack web system organized into separate frontend and backend repositories.',
  },
  {
    name: 'Soft_Admin',
    image: '/projects/soft-admin.jpg',
    stack: ['Laravel', 'Vue 3', 'PostgreSQL', 'Docker', 'Tailwind CSS'],
    links: [{ label: 'Repositorio', url: 'https://github.com/EmilioVP72/Soft_Admin' }],
    es: 'Sistema administrativo full stack organizado en frontend y backend, con base de datos PostgreSQL y servicios preparados para ejecutarse con Docker.',
    en: 'Full stack administrative system with separate frontend and backend, a PostgreSQL database and Docker based services.',
  },
  {
    name: 'Apis_Access',
    image: '/projects/apis-access.jpg',
    stack: ['PHP', 'Slim 4', 'REST API', 'Docker'],
    links: [{ label: 'Repositorio', url: 'https://github.com/EmilioVP72/Apis_access' }],
    es: 'API REST para consultar y administrar usuarios de un sistema de control de acceso, con operaciones para registros históricos y lotes.',
    en: 'REST API for querying and managing users in an access control system, including historical records and bulk operations.',
  },
  {
    name: 'E-Commerce Suplements',
    image: '/projects/e-commerce-suplements.jpg',
    stack: ['Laravel', 'PHP', 'Alpine.js', 'Tailwind CSS'],
    links: [{ label: 'Repositorio', url: 'https://github.com/EmilioVP72/E-Commerce_Suplements' }],
    es: 'Aplicación de comercio electrónico para suplementos, desarrollada con Laravel y una interfaz web interactiva.',
    en: 'E-commerce application for supplements, built with Laravel and an interactive web interface.',
  },
  {
    name: 'FullStack Reservas',
    image: '/projects/fullstack-reservas.jpg',
    stack: ['Java', 'Spring Boot', 'Angular', 'PostgreSQL'],
    links: [{ label: 'Repositorio', url: 'https://github.com/EmilioVP72/FullStack_Reservas' }],
    es: 'Aplicación de reservaciones con frontend y backend separados, construida como proyecto full stack.',
    en: 'Reservation application with separate frontend and backend, built as a full stack project.',
  },
  {
    name: 'Sistema de Encuestas',
    image: '/projects/sistema-encuestas.jpg',
    stack: ['JavaScript', 'Node.js', 'Express', 'PostgreSQL', 'SQLite', 'Docker'],
    links: [{ label: 'Repositorio', url: 'https://github.com/EmilioVP72/Sistema_Encuestas' }],
    es: 'Sistema de encuestas de satisfacción con panel administrativo, métricas CSAT/NPS, gestión de preguntas y exportación de respuestas.',
    en: 'Customer satisfaction survey system with an admin panel, CSAT/NPS metrics, question management and response exports.',
  },
];

const stacks = [
  {
    title: 'Frontend',
    icon: Code2,
    items: ['React', 'TypeScript', 'Vue 3', 'Angular', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    icon: Server,
    items: ['Laravel', 'PHP', 'Node.js', 'FastAPI', 'Spring Boot', 'Express'],
  },
  {
    title: 'Databases',
    icon: Database,
    items: ['PostgreSQL', 'MySQL', 'Supabase', 'SQLite', 'Redis'],
  },
  {
    title: 'DevOps & Cloud',
    icon: Globe,
    items: ['Docker', 'Git', 'Nginx', 'Vercel', 'Railway', 'PWA'],
  },
];

const words = {
  es: {
    about: 'Sobre mí',
    projects: 'Proyectos',
    skills: 'Tecnologías',
    contact: 'Contacto',
    headline: 'Ingeniero de Software / Desarrollador Full Stack',
    intro: 'Desarrollo soluciones web completas con especial atención a APIs, bases de datos y despliegues.',
    view: 'Ver proyectos',
    cv: 'Descargar CV',
    aboutText:
      'Me especializo en desarrollo backend, integración de APIs REST y construcción de aplicaciones full stack. Me interesa crear soluciones mantenibles que atiendan necesidades reales.',
    featured: 'Proyectos destacados',
    featuredSub: 'Una selección de productos, plataformas y servicios que he desarrollado.',
    techSub: 'Herramientas que utilizo para construir soluciones.',
    contactText: '¿Tienes una oportunidad o proyecto en mente? Conversemos.',
    placeholder: 'Escribe un comando...',
    help: 'Comandos: help, about, skills, projects, contact, clear, lang',
    missing: 'Comando no reconocido. Escribe help.',
    repo: 'GitHub',
  },
  en: {
    about: 'About',
    projects: 'Projects',
    skills: 'Tech stack',
    contact: 'Contact',
    headline: 'Software Engineer / Full Stack Developer',
    intro: 'I build end-to-end web solutions with a strong focus on APIs, databases and deployment.',
    view: 'View projects',
    cv: 'Download résumé',
    aboutText:
      'I specialize in backend development, REST API integration and full stack applications. I focus on building maintainable solutions for real needs.',
    featured: 'Featured projects',
    featuredSub: 'A selection of products, platforms and services I have developed.',
    techSub: 'Tools I use to build solutions.',
    contactText: 'Have an opportunity or project in mind? Let’s connect.',
    placeholder: 'Type a command...',
    help: 'Commands: help, about, skills, projects, contact, clear, lang',
    missing: 'Unknown command. Type help.',
    repo: 'GitHub',
  },
};

export default function App() {
  const [lang, setLang] = useState<Lang>('es');
  const [command, setCommand] = useState('');
  const [history, setHistory] = useState<string[]>(['$ help', words.es.help]);
  const t = words[lang];

  function go(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  function run(e: FormEvent) {
    e.preventDefault();
    const cmd = command.trim().toLowerCase();
    setCommand('');
    if (!cmd) return;
    if (cmd === 'clear') {
      setHistory([]);
      return;
    }
    let output = '';
    if (cmd === 'help') {
      output = t.help;
    } else if (cmd === 'lang') {
      setLang(lang === 'es' ? 'en' : 'es');
      output = 'Language switched.';
    } else if (['about', 'skills', 'projects', 'contact'].includes(cmd)) {
      go(cmd);
      output = `Opening ${cmd}...`;
    } else {
      output = t.missing;
    }
    setHistory(prev => [...prev.slice(-8), `$ ${cmd}`, output]);
  }

  return (
    <div className="site">
      <header className="nav shell">
        <a href="#home" className="brand">
          &gt; EmilioVP72<span>.dev</span> <b>_</b>
        </a>
        <nav>
          <a href="#home">~/home</a>
          <a href="#about">~/{t.about.toLowerCase().replace(' ', '-')}</a>
          <a href="#projects">~/{t.projects.toLowerCase()}</a>
          <a href="#contact">~/{t.contact.toLowerCase()}</a>
        </nav>
        <div className="nav-right">
          <a
            aria-label="GitHub"
            href="https://github.com/EmilioVP72"
            target="_blank"
            rel="noreferrer"
          >
            <Github size={19} />
          </a>
          <a
            aria-label="LinkedIn"
            href="https://www.linkedin.com/in/emilio-francisco-vazquez-perez"
            target="_blank"
            rel="noreferrer"
          >
            <Linkedin size={19} />
          </a>
          <button
            className="lang"
            onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
          >
            {lang.toUpperCase()} ⇄
          </button>
        </div>
      </header>

      <main className="shell">
        <section id="home" className="hero">
          <div className="photo">
            <img
              src="/profile.jpg"
              alt="Retrato profesional de Emilio Vázquez"
              onError={e => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <span className="photo-fallback">
              &lt; Emilio Vázquez /&gt;
              <small>Full Stack Developer</small>
            </span>
          </div>
          <div className="hero-copy">
            <div className="prompt">
              guest@emiliovp72:~$ <span>cat profile.txt</span>
            </div>
            <h1>
              Emilio Vázquez<span className="cursor">|</span>
            </h1>
            <h2>{t.headline}</h2>
            <p>{t.intro}</p>
            <p className="muted">&gt; Laravel · React · FastAPI · PostgreSQL · Docker</p>
            <div className="actions">
              <button className="primary" onClick={() => go('projects')}>
                &gt; {t.view} <ArrowUpRight size={18} />
              </button>
              <a
                className="outline"
                href="/cv.pdf"
                download="CV_Emilio_Vazquez_Actualizado.pdf"
              >
                &gt; {t.cv} <Download size={17} />
              </a>
              <button className="outline" onClick={() => go('contact')}>
                &gt; {t.contact} <Mail size={17} />
              </button>
            </div>
          </div>
        </section>

        <section id="about" className="section about">
          <h3>&gt; about.me()</h3>
          <p>{t.aboutText}</p>
        </section>

        <section id="skills" className="section">
          <h3>&gt; stack.technologies()</h3>
          <p className="section-desc">{t.techSub}</p>
          <div className="stack-grid">
            {stacks.map(s => (
              <article className="panel" key={s.title}>
                <h4>
                  <s.icon size={19} />
                  {s.title}
                </h4>
                <div className="chips">
                  {s.items.map(x => (
                    <span key={x}>{x}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <h3>&gt; projects.featured()</h3>
          <p className="section-desc">{t.featuredSub}</p>
          <div className="project-grid">
            {projects.map((p, i) => (
              <article className="project" key={p.name}>
                <div className="project-screen">
                  <Terminal size={32} />
                  <span>~/projects/{p.name.toLowerCase().replaceAll(' ', '-')}</span>
                  <img
                    src={p.image}
                    alt={`Captura de ${p.name}`}
                    onError={e => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <b>{String(i + 1).padStart(2, '0')}</b>
                </div>
                <div className="project-body">
                  <div className="project-title">
                    <h4>&gt; {p.name}</h4>
                    <a
                      href={p.links[0].url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${p.name} on GitHub`}
                    >
                      <Github size={20} />
                    </a>
                  </div>
                  <p>{p[lang]}</p>
                  <div className="chips">
                    {p.stack.map(x => (
                      <span key={x}>{x}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    {p.links.map(link => (
                      <a
                        className="repo-link"
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        key={link.url}
                      >
                        {link.label === 'Repositorio' ? t.repo : link.label}{' '}
                        <ArrowUpRight size={16} />
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <h3>&gt; terminal.execute()</h3>
          <div className="terminal">
            <div className="terminal-top">
              <i />
              <i />
              <i />
              <span>guest@emiliovp72: ~</span>
            </div>
            <div className="terminal-output" aria-live="polite">
              {history.map((line, i) => (
                <div key={i} className={line.startsWith('$') ? 'command-line' : ''}>
                  {line}
                </div>
              ))}
            </div>
            <form onSubmit={run} className="terminal-form">
              <span>guest@emiliovp72:~$</span>
              <input
                aria-label="Terminal command"
                value={command}
                onChange={e => setCommand(e.target.value)}
                placeholder={t.placeholder}
              />
            </form>
          </div>
        </section>

        <section id="contact" className="section contact">
          <h3>&gt; contact.connect()</h3>
          <p>{t.contactText}</p>
          <div className="actions">
            <a className="primary" href="mailto:emiliovpsis@gmail.com">
              <Mail size={18} /> emiliovpsis@gmail.com
            </a>
            <a
              className="outline"
              href="https://www.linkedin.com/in/emilio-francisco-vazquez-perez"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin size={18} /> LinkedIn
            </a>
            <a
              className="outline"
              href="https://github.com/EmilioVP72"
              target="_blank"
              rel="noreferrer"
            >
              <Github size={18} /> GitHub
            </a>
          </div>
        </section>
      </main>

      <footer className="shell footer">
        © {new Date().getFullYear()} Emilio Vázquez <span>Built with React + TypeScript</span>
      </footer>
    </div>
  );
}
