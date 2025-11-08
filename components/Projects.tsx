export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6 bg-slate-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-12">Proyectos Destacados</h2>

        <div className="space-y-12">
          {/* Proyecto Principal: Isaflor.cl */}
          <div className="bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden shadow-lg hover:shadow-blue-900/50 transition-shadow">
            <div className="p-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    Isaflor.cl - Plataforma E-Commerce
                  </h3>
                  <p className="text-slate-400">
                    Plataforma E-Commerce Full-Stack con Panel Administrativo Avanzado
                  </p>
                </div>
                <a
                  href="https://isaflor.cl"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-blue-400 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>

              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-semibold text-slate-300">Cliente:</span>
                    <span className="text-slate-400 ml-2">Isaflor - Empresa valdiviana</span>
                  </div>
                  <div>
                    <span className="font-semibold text-slate-300">Duración:</span>
                    <span className="text-slate-400 ml-2">18+ meses (2024-2025)</span>
                  </div>
                  <div>
                    <span className="font-semibold text-slate-300">Líneas de código:</span>
                    <span className="text-slate-400 ml-2">~15,000+</span>
                  </div>
                  <div>
                    <span className="font-semibold text-slate-300">Estado:</span>
                    <span className="text-green-400 ml-2 font-semibold">✓ En Producción</span>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-white mb-3">Características Principales:</h4>
                  <ul className="grid md:grid-cols-2 gap-2 text-slate-300">
                    <li className="flex items-start">
                      <span className="text-blue-400 mr-2">•</span>
                      Catálogo con 2000+ productos
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-400 mr-2">•</span>
                      Chat con IA (GPT-4) integrado
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-400 mr-2">•</span>
                      Sistema de permisos granular
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-400 mr-2">•</span>
                      Sincronización con ERP Softland
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-400 mr-2">•</span>
                      SEO técnico completo (Score 88/100)
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-400 mr-2">•</span>
                      Sistema de auditoría completo
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-400 mr-2">•</span>
                      30+ módulos implementados
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-400 mr-2">•</span>
                      100% responsive (mobile-first)
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-white mb-3">Stack Tecnológico:</h4>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-slate-700 border border-slate-600 text-slate-200 rounded-md text-sm">
                      CodeIgniter 4
                    </span>
                    <span className="px-3 py-1 bg-slate-700 border border-slate-600 text-slate-200 rounded-md text-sm">
                      PHP 8.1+
                    </span>
                    <span className="px-3 py-1 bg-slate-700 border border-slate-600 text-slate-200 rounded-md text-sm">
                      MySQL
                    </span>
                    <span className="px-3 py-1 bg-slate-700 border border-slate-600 text-slate-200 rounded-md text-sm">
                      JavaScript ES6+
                    </span>
                    <span className="px-3 py-1 bg-slate-700 border border-slate-600 text-slate-200 rounded-md text-sm">
                      Tailwind CSS
                    </span>
                    <span className="px-3 py-1 bg-slate-700 border border-slate-600 text-slate-200 rounded-md text-sm">
                      OpenAI API
                    </span>
                    <span className="px-3 py-1 bg-slate-700 border border-slate-600 text-slate-200 rounded-md text-sm">
                      Schema.org
                    </span>
                    <span className="px-3 py-1 bg-slate-700 border border-slate-600 text-slate-200 rounded-md text-sm">
                      VPN Integration
                    </span>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-white mb-3">Logros Técnicos Destacados:</h4>
                  <ul className="space-y-2 text-slate-300">
                    <li className="flex items-start">
                      <span className="text-green-400 mr-2">✓</span>
                      <span>
                        <strong className="text-white">Refactorización:</strong> 906 líneas de código eliminadas mediante
                        componentes reutilizables
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-400 mr-2">✓</span>
                      <span>
                        <strong className="text-white">Chat ISA:</strong> Sistema híbrido (FAQ + búsqueda + IA) con ahorro
                        del 20-66% en tokens
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-400 mr-2">✓</span>
                      <span>
                        <strong className="text-white">Permisos Granulares:</strong> 8 categorías de permisos a nivel de campo
                        con validación server-side
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-400 mr-2">✓</span>
                      <span>
                        <strong className="text-white">SEO Avanzado:</strong> Product Schema Google Shopping ready con 5 tipos
                        de Schema.org
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-400 mr-2">✓</span>
                      <span>
                        <strong className="text-white">Automatización:</strong> Extractor de medidas que ahorró ~50 horas de
                        trabajo manual
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
