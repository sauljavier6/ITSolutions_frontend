export default function AboutPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-brand-dark dark:text-white transition-colors duration-200">
      <main className="max-w-[1200px] mx-auto px-6">
        <section className="py-12 md:py-16">
        <div
          className="relative overflow-hidden rounded-2xl bg-slate-900 aspect-[21/9] flex items-center p-8 md:p-16 border border-slate-800"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(15, 23, 42, 0.95), rgba(15, 23, 42, 0.4)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAkshkNZwiGudrjgDgqmc6WPBrVllKati6KfxdZ_aSh_vFWq-CJQl4psYP19FjSiFJx0k5yQpFkkqHl_eN7RalZdUqtb4wfJMGA_vfwesqKkJtzvpEVa09LeV1haZ5FqZmCZOD19x7o6PUFM_Klntz23MI97ZEtepDKmDcOF1GK5EjWeerRPvninqXBDrJqszmkMnA6TJD3521voAdtUamv3cvdyC5R1TxZTvhFrGsq8f70V3vcxYkvgh7v1NjuJqAjsxWuxN2EZ4tz")`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/20 text-secondary text-xs font-bold uppercase tracking-wider mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
                </span>
                Infraestructura Empresarial
              </div>
              <h1 className="text-white text-4xl md:text-6xl font-extrabold leading-tight tracking-tight mb-6">
                Construyamos el Futuro de su Infraestructura
              </h1>
              <p className="text-slate-300 text-lg md:text-xl font-normal max-w-lg mb-10 leading-relaxed">
                Soluciones de TI escalables, seguras y modernas adaptadas a sus
                necesidades empresariales. Contacte hoy mismo a los expertos de
                FlexIT.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-secondary hover:bg-secondary/90 text-brand-dark px-8 py-4 rounded-lg text-base font-bold transition-all inline-flex items-center gap-2 shadow-lg shadow-secondary/20">
                  Consultar con un Experto
                  <span className="material-symbols-outlined">arrow_forward</span>
                </button>
                <button className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg text-base font-bold transition-all">
                  Nuestro Portafolio
                </button>
              </div>
            </div>
          </div>
        </section>
        <section className="py-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          <div className="flex flex-col justify-center">
            <h2 className="text-3xl font-extrabold mb-4">
              Alcance Global, Soporte Local
            </h2>
            <p className="text-slate-500 mb-8 max-w-md">
              Conéctese con nuestros equipos de soporte dedicados en todo el
              mundo para la gestión de infraestructura y consultoría 24/7.
            </p>
            <div className="space-y-6">
              <div className="flex gap-4 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:border-secondary/50 transition-all group">
                <div className="bg-primary/5 p-4 rounded-xl text-primary h-fit group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined">location_on</span>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Oficina Central</h3>
                  <p className="text-slate-500 dark:text-slate-400">
                    123 Tech Plaza, Suite 500
                    <br />
                    Silicon Valley, CA 94025, EE. UU.
                  </p>
                </div>
              </div>
              <div className="flex gap-4 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:border-secondary/50 transition-all group">
                <div className="bg-primary/5 p-4 rounded-xl text-primary h-fit group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined">call</span>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Líneas Directas</h3>
                  <p className="text-slate-500 dark:text-slate-400">
                    Principal: +1 (800) FLEX-IT
                    <br />
                    Soporte: +1 (800) 555-HELP
                  </p>
                </div>
              </div>
              <div className="flex gap-4 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:border-secondary/50 transition-all group">
                <div className="bg-primary/5 p-4 rounded-xl text-primary h-fit group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined">mail</span>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Consultas por Correo</h3>
                  <p className="text-slate-500 dark:text-slate-400">
                    Ventas: growth@flexit-solutions.com
                    <br />
                    Soporte: support@flexit-solutions.com
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="h-full min-h-[500px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl relative">
          <div
            className="w-full h-full bg-slate-200 dark:bg-slate-800 relative group"
            style={{
              backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDmS37X0lKVN0nMJbtEZw1dD40L0k3zEHey63H31eqvOMZVrjflXKYqoXKWpu7ELcKBSpr9dlmiEF1v3MaUQL2kffiG87dabI0hYO_Ox7VJmknU9-D4t29HMnDWRjRyloFcq66_FaGKxLxUas94MZhR66GsvLyQYjcVmj-GZFPGyNMc54eLLLsZRI8T4PH8CsTYEDX1ZY7-RuFxFg9CExIl-Ne-zg65BUOB00ewuVDuH38kCLK8eJA-45LnPFPObY9XW9WGMZBo17kj")',
              backgroundSize: 'cover',
            }}
          >
              <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-500"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="relative">
                  <div className="absolute -inset-4 rounded-full bg-primary/20 animate-ping"></div>
                  <span className="material-symbols-outlined text-6xl text-primary drop-shadow-[0_0_15px_rgba(0,50,160,0.5)] bg-white rounded-full p-2 relative z-10">
                    location_on
                  </span>
                </div>
                <div className="mt-4 bg-white px-4 py-2 rounded-lg shadow-xl border border-slate-100 font-bold text-sm">
                  Sede Central de FlexIT
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="py-12">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2rem] shadow-2xl shadow-primary/5 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-5">
              <div className="lg:col-span-2 bg-primary p-12 text-white flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 opacity-10">
                  <svg
                    className="w-64 h-64"
                    viewBox="0 0 100 60"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M30 30c0-8.284 6.716-15 15-15s15 6.716 15 15-6.716 15-15 15-15-6.716-15-15z"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="8"
                    ></path>
                    <path
                      d="M55 30c0-8.284 6.716-15 15-15s15 6.716 15 15-6.716 15-15 15-15-6.716-15-15z"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="8"
                    ></path>
                  </svg>
                </div>
                <div className="relative z-10">
                  <h2 className="text-4xl font-extrabold mb-6 leading-tight">
                    Solicitar una Consultoría
                  </h2>
                  <p className="text-blue-100 mb-10 text-lg opacity-90 leading-relaxed">
                    ¿Listo para modernizar su infraestructura tecnológica?
                    Nuestros arquitectos senior revisarán sus requerimientos y
                    le proporcionarán un plan de trabajo personalizado en 24
                    horas.
                  </p>
                  <ul className="space-y-6">
                    <li className="flex items-start gap-4">
                      <div className="bg-secondary/20 p-1 rounded">
                        <span className="material-symbols-outlined text-secondary text-xl font-bold">
                          check
                        </span>
                      </div>
                      <span className="font-medium text-slate-100">
                        Auditoría Detallada de Infraestructura
                      </span>
                    </li>
                    <li className="flex items-start gap-4">
                      <div className="bg-secondary/20 p-1 rounded">
                        <span className="material-symbols-outlined text-secondary text-xl font-bold">
                          check
                        </span>
                      </div>
                      <span className="font-medium text-slate-100">
                        Planificación de Escalabilidad y Nube
                      </span>
                    </li>
                    <li className="flex items-start gap-4">
                      <div className="bg-secondary/20 p-1 rounded">
                        <span className="material-symbols-outlined text-secondary text-xl font-bold">
                          check
                        </span>
                      </div>
                      <span className="font-medium text-slate-100">
                        Análisis de Brechas de Seguridad y Cumplimiento
                      </span>
                    </li>
                  </ul>
                </div>
                <div className="pt-16 relative z-10">
                  <div className="p-6 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
                    <p className="text-sm font-medium text-slate-200 italic leading-relaxed">
                      "La consultoría de FlexIT fue reveladora. Identificaron
                      brechas críticas de seguridad y sugirieron un plan de
                      migración que nos ahorró un 30% en costos de nube."
                    </p>
                    <div className="mt-4 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center font-bold text-brand-dark">
                        MK
                      </div>
                      <div>
                        <p className="text-sm font-bold">Marcus K.</p>
                        <p className="text-xs text-slate-400 uppercase tracking-tighter">
                          CTO, Global Fintech
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-3 p-8 md:p-12 bg-white dark:bg-slate-900">
                <form className="space-y-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-slate-400">
                        NOMBRE COMPLETO
                      </label>
                      <input
                        className="w-full px-5 py-4 rounded-xl border-slate-200 dark:border-slate-700 dark:bg-slate-800/50 focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none"
                        placeholder="Juan Pérez"
                        type="text"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-slate-400">
                        CORREO ELECTRÓNICO LABORAL
                      </label>
                      <input
                        className="w-full px-5 py-4 rounded-xl border-slate-200 dark:border-slate-700 dark:bg-slate-800/50 focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none"
                        placeholder="juan@empresa.com"
                        type="email"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-slate-400">
                        NOMBRE DE LA EMPRESA
                      </label>
                      <input
                        className="w-full px-5 py-4 rounded-xl border-slate-200 dark:border-slate-700 dark:bg-slate-800/50 focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none"
                        placeholder="Tech Enterprise S.A."
                        type="text"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-slate-400">
                        INTERÉS DEL SERVICIO
                      </label>
                      <select className="w-full px-5 py-4 rounded-xl border-slate-200 dark:border-slate-700 dark:bg-slate-800/50 focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none appearance-none">
                        <option value="">Seleccione un servicio</option>
                        <option value="cloud">
                          Migración y Ops en la Nube
                        </option>
                        <option value="security">
                          Estrategia de Ciberseguridad
                        </option>
                        <option value="network">
                          Diseño de Redes Empresariales
                        </option>
                        <option value="managed">
                          Servicios de TI Gestionados
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-400">
                      ALCANCE Y DETALLES DEL PROYECTO
                    </label>
                    <textarea
                      className="w-full px-5 py-4 rounded-xl border-slate-200 dark:border-slate-700 dark:bg-slate-800/50 focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none"
                      placeholder="Cuéntenos sobre los desafíos actuales de su infraestructura..."
                      rows={5}
                    ></textarea>
                  </div>
                  <button
                    className="w-full bg-secondary hover:bg-secondary/90 text-brand-dark font-extrabold py-5 rounded-xl shadow-xl shadow-secondary/10 transition-all flex justify-center items-center gap-2 group"
                    type="submit"
                  >
                    Enviar Solicitud de Consultoría
                    <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                      send
                    </span>
                  </button>
                  <p className="text-center text-xs text-slate-400">
                    Al enviar, usted acepta nuestra política de privacidad y
                    términos de servicio.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>
        <section className="py-20 border-t border-slate-200 dark:border-slate-800 mt-12">
          <p className="text-center text-xs font-bold uppercase tracking-[0.3em] text-slate-400 dark:text-slate-500 mb-12">
            Socio de Soluciones Autorizado
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="flex items-center gap-2 group cursor-default">
              <span className="material-symbols-outlined text-4xl group-hover:text-primary transition-colors">
                router
              </span>
              <span className="text-2xl font-black font-display tracking-tight">
                CISCO
              </span>
            </div>
            <div className="flex items-center gap-2 group cursor-default">
              <span className="material-symbols-outlined text-4xl group-hover:text-primary transition-colors">
                wifi_tethering
              </span>
              <span className="text-2xl font-black font-display tracking-tight uppercase">
                Aruba
              </span>
            </div>
            <div className="flex items-center gap-2 group cursor-default">
              <span className="material-symbols-outlined text-4xl group-hover:text-primary transition-colors">
                security
              </span>
              <span className="text-2xl font-black font-display tracking-tight uppercase">
                Fortinet
              </span>
            </div>
            <div className="flex items-center gap-2 group cursor-default">
              <span className="material-symbols-outlined text-4xl group-hover:text-primary transition-colors">
                cloud_done
              </span>
              <span className="text-2xl font-black font-display tracking-tight uppercase">
                AWS
              </span>
            </div>
            <div className="flex items-center gap-2 group cursor-default">
              <span className="material-symbols-outlined text-4xl group-hover:text-primary transition-colors">
                database
              </span>
              <span className="text-2xl font-black font-display tracking-tight uppercase">
                Oracle
              </span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
