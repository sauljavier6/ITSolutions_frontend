export default function SolutionsPage() {
  return (
    <div className="bg-background-dark text-white transition-colors duration-300">
      <section className="relative overflow-hidden pt-16 pb-24 lg:pt-32 lg:pb-40 hero-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="flex flex-col gap-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider w-fit">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Infraestructura de Nivel Empresarial
              </div>
              <h1 className="text-4xl md:text-6xl font-black leading-tight tracking-tight text-white">
                Conectividad{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-navy to-primary">
                  Robusta, Segura y de Alto Rendimiento
                </span>
              </h1>
              <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
                Optimizando la infraestructura empresarial con soluciones de red
                inteligentes. Obtenga el máximo provecho de su conectividad con
                un diseño experto e implementación de precisión.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-primary hover:bg-primary/90 text-navy px-8 py-4 rounded-lg text-base font-bold transition-all shadow-xl shadow-primary/20">
                  Solicitar Auditoría de Red
                </button>
                <button className="bg-white/5 backdrop-blur border border-slate-700 px-8 py-4 rounded-lg text-base font-bold hover:bg-white/10 transition-all text-white">
                  Ver Casos de Éxito
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-slate-800 bg-slate-900 aspect-video group">
                <div
                  className="w-full h-full bg-cover bg-center opacity-80 group-hover:scale-105 transition-transform duration-700"
                  style={{
                    backgroundImage:
                      'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAVYqiYavQIHWQ0eIDD4NlssF2q3N3ktSbQ-ULa-HdN840xWY-1q_ZhUv8gmbNQLlnzIWfyZxmHxQhm7GjB9IkwwDPpMJ1Dhu3KCJIhPpoPq8n_AA8Knff-nizO0qkXPBmgp9qEdII0sMe7OPpO7DuOK4MrHOKfrk4YH3OIss8orbcZilnWL_xgSVj65DNoTlAr0EVzF6wFiZXi2iaKeQgoJx7jKJG7TIZtAXJhFJrU__HjHwxxhDBPig_TjPXvJTZkI0mL5rxC-P6W")',
                  }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-tr from-navy/40 to-transparent pointer-events-none"></div>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-dark-navy p-6 rounded-xl shadow-2xl border border-slate-700 hidden md:block">
                <div className="flex items-center gap-4">
                  <div className="bg-primary/20 p-3 rounded-lg text-primary">
                    <span className="material-symbols-outlined text-3xl">
                      speed
                    </span>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white">10Gbps+</div>
                    <div className="text-xs text-slate-400 uppercase font-bold tracking-widest">
                      Capacidad Típica
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="bg-dark-navy border-y border-slate-200 dark:border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center items-center gap-8 md:gap-20 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="flex items-center gap-2 group">
            <img
              alt="Socio Tecnológico"
              className="h-8 md:h-10 dark:invert group-hover:scale-105 transition-transform"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAyciD8pegnICQvywVdGqfQfPbY9DR5YjKLHLkxhaKX5SrxkoBIAKQ9JAjrYJqAJx6FSPD0KrdRDe-6N5tUHKpOK8OOCFO5Gm0D71lTQ9UtXTyEiPZ1GG9LH7vr2AvlI9ynyabzWL2D9oSlFPmwlaBcK0EZp6AxDO9QX5KJLhU_McaDSlaXvVvmHfuMiqCUc7JL9SIKrxboBYvAUwtssz1gtfhelDTn9CBGsh1oC2isST6nhyPmL5FbRBNDLsKXXoV8xRdixUxxlYsq"
            />
          </div>
          <div className="flex items-center gap-2 group">
            <img
              alt="Socio Tecnológico"
              className="h-6 md:h-8 dark:invert group-hover:scale-105 transition-transform"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDXA-VoOGCALRXcOTb5c-Xv-xjFeYLkJmiHGakipI6CJvlpcY6MKonElen4OjiW9ga7xvrGWdjaiskYv63pnpYpsCq-RIC5avhKH2jJsJU8a3k-R19CQ2kFUCaz4wOaJl2Rg3g8kXD-QisCO_yEwQmMGHl5yVGiEct3B6sz5HGuItQ-Tud7oUxkX_8H6NHbj8MeruWKvPI11cjOHLeqJQd5upkCWMKOo_fqyH_5DdVveidjrdQBb0beYgyYiB__iTNO1AH0B2AaGgGI"
            />
          </div>
          <div className="flex items-center gap-2 group">
            <div className="flex items-center bg-slate-100 dark:bg-slate-800/50 px-5 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700">
              <span className="material-symbols-outlined text-primary mr-2 font-bold">
                verified
              </span>
              <span className="font-bold text-sm tracking-tight text-slate-900 dark:text-white">
                Socio Certificado Ekahau
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 group">
            <img
              alt="Socio Tecnológico"
              className="h-6 md:h-8 dark:invert group-hover:scale-105 transition-transform"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6YQjn_5PchZ1BNvdmB5DiTiCfZkkZFgRC3Shlcxmndq1o4bEKu_klMDPNI0cWXzY-GUC6tVIrf7qmpTBHac-ne65SBpduEh3jn6iE_xL64lQh3jwj7jG-QAhX3BvCu3YeyQK7oUgFNuJcg5-1cKhJIosozWmX6Xsz3daF5Wg-yyJxLOXtHZag0hnwTdE1MFVj1EF6Ocam4hwMtDYsudBmj43P4049R8TUO8Dx6t9YdwewSehrDrk2RDCOylrjkrBPXEyfw67UsQFh"
            />
          </div>
        </div>
      </div>
      <section className="py-24 bg-background-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="max-w-2xl">
              <h2 className="text-primary font-bold uppercase tracking-[0.2em] text-sm mb-4">
                Competencias Principales
              </h2>
              <h3 className="text-3xl md:text-5xl font-black text-white mb-6">
                Lo Que Hacemos
              </h3>
              <p className="text-lg text-slate-600 dark:text-slate-400">
                Servicios integrales de red adaptados a las demandas
                empresariales modernas. Diseñamos, desplegamos y gestionamos la
                columna vertebral de su transformación digital.
              </p>
            </div>
            <a
              className="text-navy dark:text-primary font-bold flex items-center gap-2 group"
              href="#"
            >
              Ver todas las soluciones{" "}
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col gap-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-900/30 p-8 hover:shadow-2xl hover:border-primary/30 transition-all">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-navy to-primary flex items-center justify-center text-white">
                <span className="material-symbols-outlined text-3xl">
                  wifi_tethering
                </span>
              </div>
              <div className="flex flex-col gap-3">
                <h4 className="text-xl font-bold text-white">
                  Diseño Wi-Fi con Ekahau
                </h4>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  Estudios de sitio inalámbricos de precisión y modelado
                  predictivo utilizando herramientas líderes de la industria
                  para una cobertura impecable de alta densidad.
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-900/30 p-8 hover:shadow-2xl hover:border-primary/30 transition-all">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-navy to-primary flex items-center justify-center text-white">
                <span className="material-symbols-outlined text-3xl">hub</span>
              </div>
              <div className="flex flex-col gap-3">
                <h4 className="text-xl font-bold text-white">
                  Soluciones SD-WAN
                </h4>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  Gestión de tráfico optimizada y conectividad segura para
                  empresas orientadas a la nube, reduciendo costes y mejorando
                  el rendimiento de las sucursales.
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-900/30 p-8 hover:shadow-2xl hover:border-primary/30 transition-all">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-navy to-primary flex items-center justify-center text-white">
                <span className="material-symbols-outlined text-3xl">
                  settings_ethernet
                </span>
              </div>
              <div className="flex flex-col gap-3">
                <h4 className="text-xl font-bold text-white">
                  Servicios LAN/WAN
                </h4>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  Soluciones de conmutación de alta velocidad y enrutamiento
                  central diseñadas para una máxima confiabilidad y un flujo de
                  datos interno fluido.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="max-w-7xl mx-auto px-4">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-navy/20 dark:via-primary/20 to-transparent"></div>
      </div>
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-6">
              Beneficios para el Negocio
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
              No solo construimos redes; construimos facilitadores de negocio
              que impulsan el crecimiento y reducen el riesgo operativo.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-slate-800/40 shadow-sm border border-slate-200 dark:border-slate-700 hover:border-navy transition-colors">
              <span className="material-symbols-outlined text-4xl text-navy mb-4">
                shield
              </span>
              <h4 className="text-xl font-bold mb-3">Confiabilidad</h4>
              <p className="text-slate-600 dark:text-slate-400">
                Asegure un tiempo de actividad del 99,9% con arquitectura
                redundante y configuraciones de red autorreparables que evitan
                puntos únicos de falla.
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-slate-800/40 shadow-sm border border-slate-200 dark:border-slate-700 hover:border-navy transition-colors">
              <span className="material-symbols-outlined text-4xl text-navy mb-4">
                lock
              </span>
              <h4 className="text-xl font-bold mb-3">Seguridad</h4>
              <p className="text-slate-600 dark:text-slate-400">
                Arquitectura de confianza cero con cifrado de extremo a extremo
                y protección contra amenazas en tiempo real en todos los nodos
                de su infraestructura.
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-slate-800/40 shadow-sm border border-slate-200 dark:border-slate-700 hover:border-navy transition-colors">
              <span className="material-symbols-outlined text-4xl text-navy mb-4">
                trending_up
              </span>
              <h4 className="text-xl font-bold mb-3">Escalabilidad</h4>
              <p className="text-slate-600 dark:text-slate-400">
                Diseños preparados para el futuro que crecen con el tráfico de
                su negocio. Capacidades de expansión modular sin necesidad de
                renovar todo el hardware.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-navy rounded-[2.5rem] p-8 md:p-16 flex flex-col lg:flex-row gap-16 items-center overflow-hidden relative shadow-2xl shadow-navy/20">
            <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-primary/10 to-transparent pointer-events-none"></div>
            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-primary/20 blur-[100px] rounded-full"></div>
            <div className="flex-1 text-white z-10">
              <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
                ¿Listo para auditar su red?
              </h2>
              <p className="text-xl text-blue-100 leading-relaxed mb-8">
                Obtenga una evaluación exhaustiva de su infraestructura actual e
                identifique cuellos de botella, brechas de seguridad y
                oportunidades de optimización del rendimiento.
              </p>
              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <span className="material-symbols-outlined text-primary bg-white/10 p-1.5 rounded-full">
                    check
                  </span>
                  <span className="font-medium">
                    Análisis Completo de Cobertura Inalámbrica
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="material-symbols-outlined text-primary bg-white/10 p-1.5 rounded-full">
                    check
                  </span>
                  <span className="font-medium">
                    Escaneo de Vulnerabilidades de Seguridad
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="material-symbols-outlined text-primary bg-white/10 p-1.5 rounded-full">
                    check
                  </span>
                  <span className="font-medium">
                    Identificación de Cuellos de Botella de Rendimiento
                  </span>
                </div>
              </div>
            </div>
            <div className="flex-1 w-full max-w-md z-10">
              <div className="bg-dark-navy p-8 md:p-10 rounded-3xl shadow-2xl border border-white/10">
                <form className="space-y-5">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                      Nombre Completo
                    </label>
                    <input
                      className="w-full rounded-xl border-slate-200 dark:border-slate-700 bg-slate-800/50 focus:ring-2 focus:ring-primary focus:border-transparent transition-all py-3 px-4"
                      placeholder="Juan Pérez"
                      type="text"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                      Correo Electrónico
                    </label>
                    <input
                      className="w-full rounded-xl border-slate-200 dark:border-slate-700 bg-slate-800/50 focus:ring-2 focus:ring-primary focus:border-transparent transition-all py-3 px-4"
                      placeholder="juan@empresa.com"
                      type="email"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                      Empresa
                    </label>
                    <input
                      className="w-full rounded-xl border-slate-200 dark:border-slate-700 bg-slate-800/50 focus:ring-2 focus:ring-primary focus:border-transparent transition-all py-3 px-4"
                      placeholder="Su Empresa"
                      type="text"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                      Interés del Servicio
                    </label>
                    <select className="w-full rounded-xl border-slate-200 dark:border-slate-700 bg-slate-800/50 focus:ring-2 focus:ring-primary focus:border-transparent transition-all py-3 px-4">
                      <option>Diseño Wi-Fi con Ekahau</option>
                      <option>Implementación SD-WAN</option>
                      <option>Infraestructura LAN/WAN</option>
                      <option>Auditoría de Red General</option>
                    </select>
                  </div>
                  <button
                    className="w-full bg-primary hover:bg-primary/90 text-navy font-black py-4 rounded-xl shadow-xl transition-all mt-4 uppercase tracking-wider"
                    type="submit"
                  >
                    Solicitar Auditoría Gratuita
                  </button>
                  <p className="text-xs text-center text-slate-500 mt-4">
                    Respetamos su privacidad. Todos los datos se manejan de
                    forma segura.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
