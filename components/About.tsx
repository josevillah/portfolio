export default function About() {
  const skills = [
    {
      category: 'Backend',
      items: ['PHP 8.1+', 'CodeIgniter 4', 'MySQL', 'RESTful APIs', 'Node.js']
    },
    {
      category: 'Frontend',
      items: ['JavaScript ES6+', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS']
    },
    {
      category: 'Herramientas',
      items: ['Git/GitHub', 'Composer', 'npm', 'Docker', 'Vercel']
    },
    {
      category: 'Integraciones',
      items: ['OpenAI API', 'WhatsApp Business', 'Google Analytics', 'Schema.org']
    }
  ];

  return (
    <section id="about" className="py-20 px-6 bg-slate-800">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-12">Sobre Mí</h2>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <p className="text-lg text-slate-300 leading-relaxed">
              Soy un desarrollador Full-Stack con experiencia en la creación de
              soluciones web completas, desde plataformas e-commerce hasta sistemas
              administrativos complejos.
            </p>

            <p className="text-lg text-slate-300 leading-relaxed">
              Mi enfoque está en crear aplicaciones escalables, mantenibles y seguras,
              aplicando las mejores prácticas de desarrollo y arquitectura de software.
              Tengo experiencia trabajando con tecnologías modernas tanto en backend como frontend.
            </p>

            <p className="text-lg text-slate-300 leading-relaxed">
              Recientemente he trabajado en proyectos que integran inteligencia artificial,
              optimización SEO avanzada y sincronización con sistemas ERP, demostrando
              capacidad para resolver problemas complejos de manera efectiva.
            </p>

            <div className="pt-4">
              <h3 className="text-xl font-semibold text-white mb-4">
                Ubicación
              </h3>
              <p className="text-slate-300">Valdivia, Los Ríos, Chile</p>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold text-white mb-6">
                Habilidades Técnicas
              </h3>

              <div className="space-y-6">
                {skills.map((skillGroup, index) => (
                  <div key={index}>
                    <h4 className="text-sm font-semibold text-blue-400 mb-3 uppercase tracking-wide">
                      {skillGroup.category}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {skillGroup.items.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="px-3 py-1 bg-slate-700 border border-slate-600 text-slate-200 rounded-md text-sm hover:border-blue-500 transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
