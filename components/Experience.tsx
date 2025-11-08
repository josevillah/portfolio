export default function Experience() {
  const experiences = [
    {
      title: 'Desarrollador Full-Stack',
      company: 'Isaflor',
      location: 'Valdivia, Chile',
      period: '2024 - 2025',
      duration: '18+ meses',
      description: 'Desarrollo completo de plataforma e-commerce con panel administrativo avanzado.',
      achievements: [
        'Desarrollé una plataforma e-commerce completa con 2000+ productos y 30+ módulos',
        'Implementé un sistema de chat con IA (GPT-4) que resuelve el 70% de consultas sin escalamiento',
        'Creé un sistema de permisos granular a nivel de campo con validación server-side',
        'Desarrollé integración bidireccional con ERP Softland vía VPN',
        'Implementé SEO técnico completo logrando score de 88/100 y Google Shopping ready',
        'Reduje 906 líneas de código mediante refactorización y componentes reutilizables'
      ],
      technologies: [
        'CodeIgniter 4',
        'PHP 8.1+',
        'MySQL',
        'JavaScript ES6+',
        'Tailwind CSS',
        'OpenAI API',
        'Schema.org'
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 px-6 bg-slate-800">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-12">Experiencia</h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="bg-slate-900 border border-slate-700 rounded-xl p-8 shadow-lg">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white">{exp.title}</h3>
                  <p className="text-lg text-blue-400 mt-1">{exp.company}</p>
                  <p className="text-slate-400 mt-1">{exp.location}</p>
                </div>
                <div className="mt-4 md:mt-0 text-right">
                  <p className="text-slate-300 font-semibold">{exp.period}</p>
                  <p className="text-slate-400">{exp.duration}</p>
                </div>
              </div>

              <p className="text-slate-300 mb-6 text-lg">{exp.description}</p>

              <div className="mb-6">
                <h4 className="font-semibold text-white mb-3">Logros Principales:</h4>
                <ul className="space-y-2">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="flex items-start text-slate-300">
                      <span className="text-green-400 mr-3 mt-1">•</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-white mb-3">Tecnologías Utilizadas:</h4>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-slate-700 border border-slate-600 text-slate-200 rounded-md text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-slate-900 border border-slate-700 rounded-xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-white mb-6">
            Habilidades Técnicas Demostradas
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-blue-400 mb-3">Backend Development</h4>
              <ul className="space-y-2 text-slate-300">
                <li className="flex items-start">
                  <span className="text-slate-500 mr-2">•</span>
                  PHP 8.1+ (OOP avanzado, traits, interfaces)
                </li>
                <li className="flex items-start">
                  <span className="text-slate-500 mr-2">•</span>
                  CodeIgniter 4 (MVC, migrations, Query Builder)
                </li>
                <li className="flex items-start">
                  <span className="text-slate-500 mr-2">•</span>
                  MySQL (queries complejas, optimización, índices)
                </li>
                <li className="flex items-start">
                  <span className="text-slate-500 mr-2">•</span>
                  RESTful API design
                </li>
                <li className="flex items-start">
                  <span className="text-slate-500 mr-2">•</span>
                  Authentication & Authorization (RBAC)
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-blue-400 mb-3">Frontend Development</h4>
              <ul className="space-y-2 text-slate-300">
                <li className="flex items-start">
                  <span className="text-slate-500 mr-2">•</span>
                  JavaScript ES6+ (async/await, promises, modules)
                </li>
                <li className="flex items-start">
                  <span className="text-slate-500 mr-2">•</span>
                  TypeScript, React, Next.js
                </li>
                <li className="flex items-start">
                  <span className="text-slate-500 mr-2">•</span>
                  Tailwind CSS (responsive design, mobile-first)
                </li>
                <li className="flex items-start">
                  <span className="text-slate-500 mr-2">•</span>
                  AJAX con Axios
                </li>
                <li className="flex items-start">
                  <span className="text-slate-500 mr-2">•</span>
                  Lazy loading, performance optimization
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-blue-400 mb-3">Arquitectura & Patrones</h4>
              <ul className="space-y-2 text-slate-300">
                <li className="flex items-start">
                  <span className="text-slate-500 mr-2">•</span>
                  MVC Pattern + Service Layer
                </li>
                <li className="flex items-start">
                  <span className="text-slate-500 mr-2">•</span>
                  Component-Based Architecture
                </li>
                <li className="flex items-start">
                  <span className="text-slate-500 mr-2">•</span>
                  Repository Pattern
                </li>
                <li className="flex items-start">
                  <span className="text-slate-500 mr-2">•</span>
                  SOLID Principles
                </li>
                <li className="flex items-start">
                  <span className="text-slate-500 mr-2">•</span>
                  DRY Principle
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-blue-400 mb-3">Otros</h4>
              <ul className="space-y-2 text-slate-300">
                <li className="flex items-start">
                  <span className="text-slate-500 mr-2">•</span>
                  Integración con APIs (OpenAI, WhatsApp)
                </li>
                <li className="flex items-start">
                  <span className="text-slate-500 mr-2">•</span>
                  SEO técnico & Schema.org
                </li>
                <li className="flex items-start">
                  <span className="text-slate-500 mr-2">•</span>
                  Git & GitHub (control de versiones)
                </li>
                <li className="flex items-start">
                  <span className="text-slate-500 mr-2">•</span>
                  Documentación técnica completa
                </li>
                <li className="flex items-start">
                  <span className="text-slate-500 mr-2">•</span>
                  Testing & Performance auditing
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
