import { useNavigate } from "react-router-dom";

export default function CasosPage() {
  const navigate = useNavigate();

  return (
    <div className="bg-background-dark font-display text-slate-100 transition-colors duration-300">
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
        <main className="flex flex-col items-center w-full">
          <section className="w-full max-w-[1400px] px-4 md:px-10 py-10">
            <div
              className="relative overflow-hidden rounded-2xl min-h-[580px] flex flex-col justify-end p-8 md:p-20 bg-cover bg-center"
              style={{
                backgroundImage:
                  'linear-gradient(to top, rgba(5, 10, 20, 0.98) 10%, rgba(5, 10, 20, 0.4) 50%, rgba(0, 56, 168, 0.1) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuCbFb-L9GtjwFjngJxMhe7ACKSnPcIgejFdjz22AijtWhy_YPFF02nGuRP_rkwHhtcIv_3i8dWPNjZa99BBPHCnzeaTYBenI2B3Tn5U2lznf7GDJj6OyKFBvQhOf4O7gWOK7ISUskE7mZkNZblhm5HMa8UQV4akvSRrpMSl-_8JDXlggf9Yj_9vzmcMCR8uPugxeKHzDBuB3LhyKx-rGCbRfL74sxAdm3cjxb6pbTCI3KD62ewrAGn6YeCOHI-cYmYxnd6nsVuhW3we")'
              }}
            >
              <div className="max-w-4xl space-y-8 relative z-10">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-secondary/20 border border-secondary/30 backdrop-blur-md text-secondary text-xs font-bold uppercase tracking-widest rounded-full">
                  <span className="size-2 rounded-full bg-secondary animate-pulse"></span>
                  Caso de Estudio: XB Fulfillment
                </div>
                <h1 className="text-white text-5xl md:text-7xl font-extrabold leading-[1.1] tracking-tight">
                  Resultados Probados: Impulsando la Eficiencia para{" "}
                  <span className="text-secondary">XB Fulfillment</span>
                </h1>
                <p className="text-slate-300 text-lg md:text-2xl font-medium max-w-2xl leading-relaxed">
                  Cómo FlexIT Solutions construyó una infraestructura de TI
                  escalable para la próxima generación de logística y
                  automatización de almacenes.
                </p>
                <div className="flex flex-wrap gap-5 pt-4">
                  <button className="flex items-center justify-center rounded-xl h-14 px-8 bg-brand-gradient text-white text-base font-bold hover:shadow-xl hover:shadow-primary/30 transition-all">
                    <span>Descargar Caso de Estudio</span>
                  </button>
                  <button className="flex items-center justify-center rounded-xl h-14 px-8 bg-white/5 text-white text-base font-bold border border-white/20 hover:bg-white/10 transition-all backdrop-blur-sm">
                    <span>Ver Métricas</span>
                  </button>
                </div>
              </div>
              <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/10 to-transparent pointer-events-none"></div>
            </div>
          </section>
          <section className="w-full max-w-[1200px] px-6 md:px-10 py-16">
            <div className="mb-14">
              <h2 className="text-4xl font-extrabold tracking-tight mb-4">
                El Desafío y la <span className="text-secondary">Solución</span>
              </h2>
              <div className="h-1.5 w-24 bg-brand-gradient rounded-full"></div>
              <p className="text-slate-500 dark:text-slate-400 mt-4 text-lg">
                Superando cuellos de botella operativos mediante la
                transformación digital de FlexIT.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="flex flex-col gap-6 p-10 bg-slate-900/40 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="flex items-center gap-3 text-red-500 mb-2">
                  <div className="size-10 rounded-lg bg-red-500/10 flex items-center justify-center">
                    <span className="material-symbols-outlined font-bold">
                      report
                    </span>
                  </div>
                  <p className="text-sm font-extrabold uppercase tracking-widest">
                    El Desafío
                  </p>
                </div>
                <h3 className="text-2xl font-bold">Latencia en Movimiento</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg">
                  XB Fulfillment enfrentaba retrasos críticos en su patio de
                  maniobras debido a una cobertura Wi-Fi intermitente y una
                  infraestructura de cableado obsoleta. La alta latencia en el
                  almacén afectaba el seguimiento en tiempo real, lo que
                  resultaba en una disminución del 15% en el rendimiento diario.
                </p>
              </div>
              <div className="flex flex-col gap-6 p-10 bg-primary/[0.03] dark:bg-primary/[0.08] rounded-2xl border border-primary/20 shadow-sm relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <span className="material-symbols-outlined text-8xl text-primary">
                    auto_fix_high
                  </span>
                </div>
                <div className="flex items-center gap-3 text-primary mb-2">
                  <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <span className="material-symbols-outlined font-bold">
                      verified
                    </span>
                  </div>
                  <p className="text-sm font-extrabold uppercase tracking-widest">
                    La Solución
                  </p>
                </div>
                <h3 className="text-2xl font-bold">Columna Digital Unificada</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-lg">
                  FlexIT implementó una red troncal de fibra óptica redundante
                  junto con una red propietaria de{" "}
                  <span className="text-primary font-bold">
                    "Malla de Maniobras"
                  </span>
                  . Esto proporcionó una cobertura del 100% en el patio y una
                  latencia inferior a un milisegundo para los sistemas de
                  automatización del almacén.
                </p>
              </div>
            </div>
          </section>
          <section className="w-full max-w-[1200px] px-6 md:px-10 py-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
              <div>
                <h2 className="text-4xl font-extrabold tracking-tight mb-4">
                  Implementación Tecnológica
                </h2>
                <div className="h-1.5 w-24 bg-brand-gradient rounded-full"></div>
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-lg max-w-md">
                Pilares fundamentales de la actualización de infraestructura
                entregada por FlexIT Solutions.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-slate-900/40 p-10 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-secondary transition-all group relative">
                <div className="w-14 h-14 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary mb-8 group-hover:bg-brand-gradient group-hover:text-white transition-all shadow-sm">
                  <span className="material-symbols-outlined text-3xl">
                    videocam
                  </span>
                </div>
                <h4 className="text-xl font-bold mb-4">CCTV Potenciado por IA</h4>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                  Despliegue de sensores térmicos y ópticos 4K con analítica de
                  IA para detectar cuellos de botella en los muelles de carga
                  antes de que ocurran.
                </p>
              </div>
              <div className="bg-slate-900/40 p-10 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-secondary transition-all group relative">
                <div className="w-14 h-14 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary mb-8 group-hover:bg-brand-gradient group-hover:text-white transition-all shadow-sm">
                  <span className="material-symbols-outlined text-3xl">
                    admin_panel_settings
                  </span>
                </div>
                <h4 className="text-xl font-bold mb-4">Seguridad Biométrica</h4>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                  Puntos de acceso biométrico multifactor integrados en 12
                  zonas, garantizando que la carga de alta seguridad permanezca
                  protegida y auditada.
                </p>
              </div>
              <div className="bg-slate-900/40 p-10 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-secondary transition-all group relative">
                <div className="w-14 h-14 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary mb-8 group-hover:bg-brand-gradient group-hover:text-white transition-all shadow-sm">
                  <span className="material-symbols-outlined text-3xl">router</span>
                </div>
                <h4 className="text-xl font-bold mb-4">Malla SD-WAN</h4>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                  Una red inteligente definida por software que prioriza el
                  tráfico logístico de misión crítica sobre las operaciones
                  estándar.
                </p>
              </div>
            </div>
          </section>
          <section className="w-full bg-slate-900/20 py-24 mt-12 overflow-hidden relative">
            <div className="max-w-[1200px] mx-auto px-6 md:px-10 relative z-10">
              <div className="grid lg:grid-cols-2 gap-20 items-center">
                <div className="space-y-12">
                  <div>
                    <h2 className="text-4xl font-extrabold tracking-tight mb-4">
                      Resultados Clave
                    </h2>
                    <div className="h-1.5 w-24 bg-brand-gradient rounded-full"></div>
                    <p className="text-slate-500 dark:text-slate-400 mt-6 text-lg">
                      Impacto medible en el rendimiento del negocio de XB
                      Fulfillment.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 group hover:translate-y-[-4px] transition-transform">
                      <p className="text-secondary text-5xl font-black mb-2 tracking-tighter">
                        30%
                      </p>
                      <p className="text-sm font-bold uppercase tracking-widest text-slate-500">
                        Incremento en Velocidad
                      </p>
                    </div>
                    <div className="bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 group hover:translate-y-[-4px] transition-transform">
                      <p className="text-primary text-5xl font-black mb-2 tracking-tighter">
                        99.9%
                      </p>
                      <p className="text-sm font-bold uppercase tracking-widest text-slate-500">
                        Tiempo de Actividad
                      </p>
                    </div>
                    <div className="bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 group hover:translate-y-[-4px] transition-transform">
                      <p className="text-secondary text-5xl font-black mb-2 tracking-tighter">
                        -45%
                      </p>
                      <p className="text-sm font-bold uppercase tracking-widest text-slate-500">
                        Incidentes de Seguridad
                      </p>
                    </div>
                    <div className="bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 group hover:translate-y-[-4px] transition-transform">
                      <p className="text-primary text-5xl font-black mb-2 tracking-tighter">
                        2.4x
                      </p>
                      <p className="text-sm font-bold uppercase tracking-widest text-slate-500">
                        ROI en 18 Meses
                      </p>
                    </div>
                  </div>
                </div>
                <div className="relative">
                  <div className="absolute -inset-4 bg-brand-gradient opacity-10 blur-3xl rounded-full"></div>
                  <div className="relative bg-dark-navy p-10 md:p-14 rounded-3xl text-white shadow-2xl border border-white/10">
                    <span className="material-symbols-outlined text-8xl text-secondary/20 absolute -top-4 right-8 pointer-events-none">
                      format_quote
                    </span>
                    <p className="text-2xl italic leading-relaxed relative z-10 mb-10 font-medium">
                      "La transición fue impecable. FlexIT Solutions no solo
                      actualizó nuestro cableado; elevaron toda nuestra
                      filosofía operativa. Las ganancias en rendimiento que
                      hemos visto desde la implementación han redefinido por
                      completo nuestros objetivos trimestrales."
                    </p>
                    <div className="flex items-center gap-5">
                      <div className="size-16 rounded-full p-1 bg-brand-gradient">
                        <div className="size-full rounded-full overflow-hidden border-2 border-dark-navy">
                          <img
                            alt="Marcus Thorne, COO"
                            className="w-full h-full object-cover"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCHRj4Wqy3bqGSdcBzlgZqwm6SF-24ZOq_Olq9IZ0ltauHEAOUTg4i6MDO7ZGTRVWzHwcawTAD4oxgJA83jco61ERWdec2Ki5oFXfm4ZLEkM4EBWRMFCEsewlXvJCcLQV4z47hi-RU52fqSnR8M3LDWDAfrW5YIOtoXBA66NWuJTwclbutbdZ1duKC0dePig281dqCwhpEaid4YffreiuxjpkHtB_NMJeCymL7k9acazL2d4Q4S-VZs6oQ_IcWi7WlfGVGtQE6Etj3"
                          />
                        </div>
                      </div>
                      <div>
                        <p className="font-extrabold text-xl">Marcus Thorne</p>
                        <p className="text-secondary font-bold text-sm tracking-wide">
                          Director de Operaciones, XB Fulfillment
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="w-full max-w-[1200px] px-6 md:px-10 py-32 text-center">
            <div className="max-w-3xl mx-auto space-y-10">
              <div className="inline-block px-4 py-1.5 bg-primary/5 dark:bg-primary/20 text-primary text-xs font-bold uppercase tracking-[0.2em] rounded-full mb-2">
                Inicie Su Transformación
              </div>
              <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight">
                ¿Listo para <span className="gradient-text">modernizar</span> su
                infraestructura?
              </h2>
              <p className="text-xl text-slate-500 dark:text-slate-400 font-medium max-w-2xl mx-auto leading-relaxed">
                Únase a empresas como XB Fulfillment en la construcción de una
                base preparada para el futuro con la tecnología de clase
                empresarial de FlexIT Solutions.
              </p>
              <div className="flex flex-col sm:flex-row gap-5 justify-center pt-6">
                <button className="min-w-[240px] rounded-xl h-16 px-10 bg-brand-gradient text-white text-lg font-bold hover:shadow-2xl hover:shadow-primary/40 transition-all active:scale-95">
                  Consultar a un Experto
                </button>
                <button className="min-w-[240px] rounded-xl h-16 px-10 border-2 border-slate-200 dark:border-slate-800 font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-lg active:scale-95">
                  Otras Historias
                </button>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
