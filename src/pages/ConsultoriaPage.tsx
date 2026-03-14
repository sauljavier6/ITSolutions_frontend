export default function ConsultoriaPage() {
  return (
    <div className="bg-background-dark font-display text-white">
      <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          <main className="flex-1">
            <div className="px-6 lg:px-40 flex flex-1 justify-center py-16 lg:py-24 from-background-dark dark:to-[#0f172a]">
              <div className="layout-content-container flex flex-col max-w-[1200px] flex-1">
                <div className="@container">
                  <div className="flex flex-col gap-12 lg:gap-20 lg:flex-row items-center">
                    <div
                      className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-2xl shadow-2xl dark:shadow-primary/5 lg:w-1/2 order-2 lg:order-1"
                      style={{
                        backgroundImage:
                          'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAu6NDGidcKR1rQq5fd4BgQlS37dYSQCtDLHbOa4eORLM8Pp94jotjSHJPGFwyl4Coy90z8ETZeA6rCaXC5xpVnSRrTR245fvp5GVxymWsdsXRWw9VdQjff7JZCvuzfkE1Qukndmt5wq444vHXGSWJO0t0grfw4qT_Pz6nkrZ8-reCRO_2yxT6_LHJEqkq9HpbohHVyPFMzhl4_M6Syfl9SW_V9zpNy3iK7gvl6sTCI4jysw7h2p2YRclSR8pbiQUORstL_Ha6r8SWV")'
                      }}
                    >
                      <div className="w-full h-full bg-navy/10 rounded-2xl"></div>
                    </div>
                    <div className="flex flex-col gap-8 lg:w-1/2 lg:justify-center order-1 lg:order-2">
                      <div className="flex flex-col gap-6">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary w-fit text-xs font-bold uppercase tracking-widest">
                          Servicios Profesionales
                        </div>
                        <h1 className="text-white text-5xl font-black leading-[1.1] tracking-tight @[480px]:text-7xl">
                          Guía Experta para Maximizar su{" "}
                          <span className="text-primary">Valor</span>
                        </h1>
                        <p className="text-slate-400 text-xl font-normal leading-relaxed max-w-xl">
                          Soluciones estratégicas de infraestructura de TI de
                          FlexIT, diseñadas para la escalabilidad empresarial,
                          estándares de rendimiento modernos y marcos de
                          seguridad robustos.
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-4">
                        <button className="flex min-w-[180px] cursor-pointer items-center justify-center rounded-xl h-14 px-8 bg-primary text-white text-base font-bold transition-all hover:scale-[1.02] shadow-xl shadow-primary/20">
                          Agendar Ahora
                        </button>
                        <button className="flex min-w-[180px] cursor-pointer items-center justify-center rounded-xl h-14 px-8 border-2 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-white text-base font-bold hover:bg-white dark:hover:bg-slate-800 transition-all">
                          Saber Más
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-background-dark py-24 border-y border-slate-100 dark:border-navy/20">
              <div className="px-6 lg:px-40 flex flex-1 justify-center">
                <div className="layout-content-container flex flex-col max-w-[1200px] flex-1">
                  <div className="flex flex-col gap-16 @container">
                    <div className="flex flex-col gap-4 text-center items-center">
                      <h2 className="text-white text-4xl font-black leading-tight lg:text-5xl tracking-tight max-w-[800px]">
                        Nuestros Servicios de Asesoría
                      </h2>
                      <p className="text-slate-500 dark:text-slate-400 text-xl font-normal leading-normal max-w-[720px]">
                        Orientación especializada integral a lo largo del ciclo
                        de vida de la infraestructura, garantizando que su
                        negocio se mantenga a la vanguardia de los cambios
                        tecnológicos.
                      </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                      <div className="flex flex-col gap-6 rounded-2xl border border-slate-100 dark:border-navy/30 bg-navy/10 p-8 hover:bg-white dark:hover:bg-navy/20 hover:shadow-xl hover:shadow-primary/5 transition-all group">
                        <div className="size-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                          <span className="material-symbols-outlined !text-3xl">
                            account_tree
                          </span>
                        </div>
                        <div className="flex flex-col gap-3">
                          <h3 className="text-white text-xl font-bold">
                            Consultoría
                          </h3>
                          <p className="text-slate-400 text-sm leading-relaxed">
                            Desarrollo de hojas de ruta estratégicas para el
                            crecimiento empresarial y la madurez tecnológica.
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-col gap-6 rounded-2xl border border-slate-100 dark:border-navy/30 bg-navy/10 p-8 hover:bg-white dark:hover:bg-navy/20 hover:shadow-xl hover:shadow-primary/5 transition-all group">
                        <div className="size-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                          <span className="material-symbols-outlined !text-3xl">
                            architecture
                          </span>
                        </div>
                        <div className="flex flex-col gap-3">
                          <h3 className="text-white text-xl font-bold">
                            Diseño
                          </h3>
                          <p className="text-slate-400 text-sm leading-relaxed">
                            Planificación de arquitectura escalable e ingeniería
                            para entornos complejos en la nube e híbridos.
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-col gap-6 rounded-2xl border border-slate-100 dark:border-navy/30 bg-navy/10 p-8 hover:bg-white dark:hover:bg-navy/20 hover:shadow-xl hover:shadow-primary/5 transition-all group">
                        <div className="size-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                          <span className="material-symbols-outlined !text-3xl">
                            verified_user
                          </span>
                        </div>
                        <div className="flex flex-col gap-3">
                          <h3 className="text-white text-xl font-bold">
                            Auditoría Técnica
                          </h3>
                          <p className="text-slate-400 text-sm leading-relaxed">
                            Evaluaciones de vulnerabilidad y rendimiento en
                            profundidad para garantizar la máxima seguridad
                            operativa.
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-col gap-6 rounded-2xl border border-slate-100 dark:border-navy/30 bg-navy/10 p-8 hover:bg-white dark:hover:bg-navy/20 hover:shadow-xl hover:shadow-primary/5 transition-all group">
                        <div className="size-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                          <span className="material-symbols-outlined !text-3xl">
                            school
                          </span>
                        </div>
                        <div className="flex flex-col gap-3">
                          <h3 className="text-white text-xl font-bold">
                            Capacitación Especializada
                          </h3>
                          <p className="text-slate-400 text-sm leading-relaxed">
                            Transferencia continua de conocimientos y
                            actualización de habilidades para equipos de TI
                            empresariales.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="px-6 lg:px-40 py-24 flex flex-1 justify-center bg-[#0f172a]">
              <div className="layout-content-container flex flex-col max-w-[1200px] flex-1">
                <div className="flex flex-col mb-16 items-center text-center">
                  <h2 className="text-white text-4xl font-black leading-tight tracking-tight mb-4">
                    Nuestra Metodología
                  </h2>
                  <div className="h-1.5 w-24 bg-gradient-to-r from-navy to-primary rounded-full"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
                  <div className="hidden md:block absolute top-[44px] left-[15%] right-[15%] h-0.5 bg-slate-200 dark:bg-navy/30 z-0"></div>
                  <div className="flex flex-col items-center text-center gap-6 relative z-10">
                    <div className="size-20 rounded-full bg-white dark:bg-navy border-4 border-slate-50 dark:border-[#0f172a] shadow-lg flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined !text-3xl font-bold">
                        search
                      </span>
                    </div>
                    <div className="flex flex-col gap-2">
                      <p className="text-primary text-sm font-black uppercase tracking-widest">
                        01. EVALUACIÓN
                      </p>
                      <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed px-4">
                        Análisis profundo de su infraestructura actual
                        identificando cuellos de botella y brechas de seguridad.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-center text-center gap-6 relative z-10">
                    <div className="size-20 rounded-full bg-white dark:bg-navy border-4 border-slate-50 dark:border-[#0f172a] shadow-lg flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined !text-3xl font-bold">
                        architecture
                      </span>
                    </div>
                    <div className="flex flex-col gap-2">
                      <p className="text-primary text-sm font-black uppercase tracking-widest">
                        02. DISEÑO
                      </p>
                      <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed px-4">
                        Ingeniería de soluciones preparadas para el futuro,
                        priorizando el rendimiento y la resiliencia.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-center text-center gap-6 relative z-10">
                    <div className="size-20 rounded-full bg-white dark:bg-navy border-4 border-slate-50 dark:border-[#0f172a] shadow-lg flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined !text-3xl font-bold">
                        rocket_launch
                      </span>
                    </div>
                    <div className="flex flex-col gap-2">
                      <p className="text-primary text-sm font-black uppercase tracking-widest">
                        03. IMPLEMENTACIÓN
                      </p>
                      <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed px-4">
                        Integración y despliegue sin fisuras con un tiempo de
                        inactividad mínimo y alta precisión.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-center text-center gap-6 relative z-10">
                    <div className="size-20 rounded-full bg-primary border-4 border-slate-50 dark:border-[#0f172a] shadow-xl shadow-primary/30 flex items-center justify-center text-white">
                      <span className="material-symbols-outlined !text-3xl font-bold">
                        done_all
                      </span>
                    </div>
                    <div className="flex flex-col gap-2">
                      <p className="text-primary text-sm font-black uppercase tracking-widest">
                        04. EVALUACIÓN
                      </p>
                      <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed px-4">
                        Optimización continua y seguimiento del ROI para generar
                        valor comercial a largo plazo.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="px-6 lg:px-40 py-24 bg-navy dark:bg-background-dark text-white overflow-hidden relative">
              <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 skew-x-[-20deg] translate-x-1/2"></div>
              <div className="max-w-[1200px] mx-auto relative z-10">
                <div className="flex flex-col lg:flex-row gap-16 items-center">
                  <div className="lg:w-1/2">
                    <h2 className="text-white text-4xl font-black mb-6 leading-tight">
                      Solicite una Consultoría Estratégica
                    </h2>
                    <p className="text-slate-300 text-xl mb-10 leading-relaxed">
                      Hablemos de sus desafíos actuales de infraestructura.
                      Nuestros consultores senior de FlexIT están listos para
                      brindar una revisión arquitectónica inicial de su
                      ecosistema.
                    </p>
                    <div className="flex flex-col gap-6">
                      <div className="flex items-center gap-4 text-slate-300">
                        <div className="size-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                          <span className="material-symbols-outlined text-sm">
                            check
                          </span>
                        </div>
                        <span className="font-medium">
                          Con la confianza de más de 500 empresas globales
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-slate-300">
                        <div className="size-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                          <span className="material-symbols-outlined text-sm">
                            check
                          </span>
                        </div>
                        <span className="font-medium">
                          Evaluación arquitectónica sin compromiso
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="lg:w-1/2 w-full">
                    <div className="bg-white/5 backdrop-blur-sm p-10 rounded-3xl border border-white/10 shadow-2xl">
                      <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-bold text-slate-300 mb-2">
                              Nombre Completo
                            </label>
                            <input
                              className="w-full bg-white/5 border border-white/10 rounded-xl h-14 px-5 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                              placeholder="Juan Pérez"
                              type="text"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-bold text-slate-300 mb-2">
                              Correo Corporativo
                            </label>
                            <input
                              className="w-full bg-white/5 border border-white/10 rounded-xl h-14 px-5 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                              placeholder="juan@empresa.com"
                              type="email"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-slate-300 mb-2">
                            Interés del Servicio
                          </label>
                          <select className="w-full bg-white/5 border border-white/10 rounded-xl h-14 px-5 text-white focus:ring-2 focus:ring-primary outline-none transition-all appearance-none cursor-pointer">
                            <option className="bg-navy">
                              Consultoría de Infraestructura
                            </option>
                            <option className="bg-navy">
                              Auditoría de Seguridad
                            </option>
                            <option className="bg-navy">
                              Diseño de Arquitectura
                            </option>
                            <option className="bg-navy">
                              Capacitación de Equipos
                            </option>
                          </select>
                        </div>
                        <button
                          className="w-full bg-primary hover:bg-opacity-90 text-white font-black h-14 rounded-xl transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-3 text-lg"
                          type="submit"
                        >
                          <span>Reservar mi Auditoría</span>
                          <span className="material-symbols-outlined">
                            arrow_forward
                          </span>
                        </button>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
