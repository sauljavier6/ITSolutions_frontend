import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="bg-background-dark text-slate-900 text-slate-100 antialiased">

      <section className="max-w-[1280px] mx-auto px-4 lg:px-10 py-8 lg:py-12">
        <div className="relative overflow-hidden rounded-[2rem] bg-slate-900 border border-slate-800">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent"></div>
          <div
            className="flex min-h-[620px] flex-col gap-8 bg-cover bg-center bg-no-repeat items-start justify-center px-8 lg:px-20 py-12 relative z-10"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(11, 17, 32, 0.95) 0%, rgba(11, 17, 32, 0.6) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuB1jlNax8tqLWoTgJQPn35yNW5rEnurBQvQubwxe2jyEN04r9FGjweOUyWX2vq6BVW0CyoPtgWksPHfRNDsOmnUdROytG90RYfcPAqCAPCOez5m8Jd3NED6Wc97vO7IBAQFYjOKbo1LmrEq9wZF33arwpusePiaRF1axoYAHrV-ZvrttbUYaqPwWfgjEpjwcQ85YF5Oxn-X0LadZgMWoH39fZh1dMLypxsr_69lCjtrgzx5PkF5hHj04q9I6oY54-ZVtPBPFq-nzd6d")'
            }}
          >
            <div className="max-w-[760px] flex flex-col gap-5">
              <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-2">
                Autoridad en Infraestructura Profesional
              </div>
              <h1 className="text-white text-5xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight">
                <span className="text-primary">Soluciones de TI</span> de Próxima
                Generación para Empresas Globales
              </h1>
              <p className="text-slate-300 text-lg lg:text-xl font-medium leading-relaxed max-w-2xl">
                Bases tecnológicas escalables, seguras y preparadas para el
                futuro diseñadas para la transformación digital. Empoderamos a
                las organizaciones para liderar con confianza.
              </p>
            </div>
            <div className="flex flex-wrap gap-5 mt-4">
              <button className="bg-cyan-gradient hover:opacity-90 text-white text-base font-bold h-16 px-10 rounded-xl shadow-xl shadow-primary/20 transition-all flex items-center gap-3 group">
                Hablar con un Experto
                <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">
                  arrow_forward
                </span>
              </button>
              <button className="bg-white/5 hover:bg-white/10 border border-white/10 text-white text-base font-bold h-16 px-10 rounded-xl backdrop-blur-sm transition-all">
                Ver Casos de Éxito
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="max-w-[1280px] mx-auto px-4 lg:px-10 py-24">
        <div className="flex flex-col gap-16">
          <div className="flex flex-col gap-5 text-center items-center">
            <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight">
              Soluciones Principales
            </h2>
            <div className="w-20 h-1.5 bg-cyan-gradient rounded-full"></div>
            <p className="text-slate-500 dark:text-slate-400 text-lg font-medium max-w-[720px] mt-2">
              Un ecosistema integral de servicios de infraestructura adaptado
              para el máximo rendimiento y resiliencia empresarial.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="group flex flex-col gap-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-900/40 p-8 transition-all hover:border-primary/40 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/5">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-cyan-gradient group-hover:text-white transition-all duration-300">
                <span className="material-symbols-outlined text-3xl">dns</span>
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="text-xl font-bold">Infraestructura Tecnológica</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                  Optimización de centros de datos, arquitecturas
                  hiperconvergentes y gestión de servidores listos para la nube.
                </p>
              </div>
              <a
                className="text-primary font-bold text-xs flex items-center gap-2 mt-auto group-hover:gap-3 transition-all"
                href="#"
              >
                MÁS INFORMACIÓN{" "}
                <span className="material-symbols-outlined text-sm">
                  arrow_forward
                </span>
              </a>
            </div>
            <div className="group flex flex-col gap-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-900/40 p-8 transition-all hover:border-primary/40 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/5">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-cyan-gradient group-hover:text-white transition-all duration-300">
                <span className="material-symbols-outlined text-3xl">router</span>
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="text-xl font-bold">Redes Inteligentes</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                  Orquestación SD-WAN impulsada por IA y soluciones de
                  conectividad Wi-Fi 6E de grado empresarial.
                </p>
              </div>
              <a
                className="text-primary font-bold text-xs flex items-center gap-2 mt-auto group-hover:gap-3 transition-all"
                href="#"
              >
                MÁS INFORMACIÓN{" "}
                <span className="material-symbols-outlined text-sm">
                  arrow_forward
                </span>
              </a>
            </div>
            <div className="group flex flex-col gap-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-900/40 p-8 transition-all hover:border-primary/40 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/5">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-cyan-gradient group-hover:text-white transition-all duration-300">
                <span className="material-symbols-outlined text-3xl">lock</span>
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="text-xl font-bold">Ciberseguridad</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                  Marco de confianza cero, mitigación integral de amenazas y
                  suites de protección de puntos finales.
                </p>
              </div>
              <a
                className="text-primary font-bold text-xs flex items-center gap-2 mt-auto group-hover:gap-3 transition-all"
                href="#"
              >
                MÁS INFORMACIÓN{" "}
                <span className="material-symbols-outlined text-sm">
                  arrow_forward
                </span>
              </a>
            </div>
            <div className="group flex flex-col gap-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-900/40 p-8 transition-all hover:border-primary/40 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/5">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-cyan-gradient group-hover:text-white transition-all duration-300">
                <span className="material-symbols-outlined text-3xl">videocam</span>
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="text-xl font-bold">Seguridad Física</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                  Controles de acceso biométricos, sistemas de videovigilancia
                  IP y monitoreo integrado de instalaciones.
                </p>
              </div>
              <a
                className="text-primary font-bold text-xs flex items-center gap-2 mt-auto group-hover:gap-3 transition-all"
                href="#"
              >
                MÁS INFORMACIÓN{" "}
                <span className="material-symbols-outlined text-sm">
                  arrow_forward
                </span>
              </a>
            </div>
            <div className="group flex flex-col gap-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-900/40 p-8 transition-all hover:border-primary/40 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/5">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-cyan-gradient group-hover:text-white transition-all duration-300">
                <span className="material-symbols-outlined text-3xl">bolt</span>
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="text-xl font-bold">Electromecánica</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                  Gestión de energía crítica, enfriamiento de precisión e
                  infraestructura UPS para alta disponibilidad.
                </p>
              </div>
              <a
                className="text-primary font-bold text-xs flex items-center gap-2 mt-auto group-hover:gap-3 transition-all"
                href="#"
              >
                MÁS INFORMACIÓN{" "}
                <span className="material-symbols-outlined text-sm">
                  arrow_forward
                </span>
              </a>
            </div>
            <div className="group flex flex-col gap-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-900/40 p-8 transition-all hover:border-primary/40 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/5">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-cyan-gradient group-hover:text-white transition-all duration-300">
                <span className="material-symbols-outlined text-3xl">
                  apartment
                </span>
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="text-xl font-bold">Espacios Inteligentes</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                  Automatización del espacio de trabajo con IoT y gestión de
                  edificios inteligentes con eficiencia energética.
                </p>
              </div>
              <a
                className="text-primary font-bold text-xs flex items-center gap-2 mt-auto group-hover:gap-3 transition-all"
                href="#"
              >
                MÁS INFORMACIÓN{" "}
                <span className="material-symbols-outlined text-sm">
                  arrow_forward
                </span>
              </a>
            </div>
            <div className="group flex flex-col gap-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-900/40 p-8 transition-all hover:border-primary/40 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/5">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-cyan-gradient group-hover:text-white transition-all duration-300">
                <span className="material-symbols-outlined text-3xl">
                  support_agent
                </span>
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="text-xl font-bold">Servicios Profesionales</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                  Consultoría estratégica, gestión técnica de proyectos y
                  soporte especializado para empresas.
                </p>
              </div>
              <a
                className="text-primary font-bold text-xs flex items-center gap-2 mt-auto group-hover:gap-3 transition-all"
                href="#"
              >
                MÁS INFORMACIÓN{" "}
                <span className="material-symbols-outlined text-sm">
                  arrow_forward
                </span>
              </a>
            </div>
            <div className="group flex flex-col gap-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-900/40 p-8 transition-all hover:border-primary/40 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/5">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-cyan-gradient group-hover:text-white transition-all duration-300">
                <span className="material-symbols-outlined text-3xl">
                  inventory_2
                </span>
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="text-xl font-bold">Venta de Equipos</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                  Adquisición de hardware premium con soporte de ciclo de vida
                  completo de fabricantes líderes.
                </p>
              </div>
              <a
                className="text-primary font-bold text-xs flex items-center gap-2 mt-auto group-hover:gap-3 transition-all"
                href="#"
              >
                MÁS INFORMACIÓN{" "}
                <span className="material-symbols-outlined text-sm">
                  arrow_forward
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-slate-900/60 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-10 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-extrabold mb-8 leading-tight">
                Autoridad Técnica Probada
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-lg mb-10 leading-relaxed font-medium">
                Arquitectamos el cimiento digital de corporaciones líderes en la
                industria. Nuestros expertos certificados aseguran que sus
                operaciones permanezcan seguras, conformes y con el más alto
                rendimiento.
              </p>
              <div className="flex flex-col gap-8">
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 rounded-full bg-secondary/10 dark:bg-primary/10 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-secondary dark:text-primary">
                      verified
                    </span>
                  </div>
                  <div>
                    <h4 className="font-bold text-xl mb-1">
                      Proveedor de Servicios Gestionados
                    </h4>
                    <p className="text-slate-500 font-medium">
                      Estatus Tier-1 con pioneros tecnológicos globales.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 rounded-full bg-secondary/10 dark:bg-primary/10 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-secondary dark:text-primary">
                      security
                    </span>
                  </div>
                  <div>
                    <h4 className="font-bold text-xl mb-1">Cumplimiento Global</h4>
                    <p className="text-slate-500 font-medium">
                      Protocolos de seguridad conformes con SOC2 Tipo II y GDPR.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="flex flex-col gap-3 rounded-2xl p-10 bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-primary/50 transition-all shadow-sm">
                <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.15em]">
                  APs Gestionados
                </p>
                <p className="text-secondary dark:text-primary text-5xl font-extrabold">
                  20k+
                </p>
              </div>
              <div className="flex flex-col gap-3 rounded-2xl p-10 bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-primary/50 transition-all shadow-sm">
                <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.15em]">
                  Ingenieros
                </p>
                <p className="text-secondary dark:text-primary text-5xl font-extrabold">
                  150+
                </p>
              </div>
              <div className="flex flex-col gap-3 rounded-2xl p-10 bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-primary/50 transition-all shadow-sm">
                <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.15em]">
                  Disponibilidad
                </p>
                <p className="text-secondary dark:text-primary text-5xl font-extrabold">
                  99.9%
                </p>
              </div>
              <div className="flex flex-col gap-3 rounded-2xl p-10 bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-primary/50 transition-all shadow-sm">
                <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.15em]">
                  Retención
                </p>
                <p className="text-secondary dark:text-primary text-5xl font-extrabold">
                  99%
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="max-w-[1280px] mx-auto px-4 lg:px-10 py-24">
        <div className="flex flex-col gap-12">
          <div className="flex items-center gap-8">
            <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800"></div>
            <h2 className="text-slate-400 font-bold text-xs uppercase tracking-[0.3em] whitespace-nowrap">
              Alianzas Estratégicas del Sector
            </h2>
            <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-16 opacity-50 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-700 items-center justify-items-center">
            <img
              alt="Logo de Socio"
              className="h-10 object-contain"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHgmYk309mfNuFXQBu_FyRlnVIUpb6w5Tvb3kL93uTvwhLFKgjl5g2b915CkODAoBhYpiKeyL3pX5NSbglJG4_rWYnLJ_SdFELHBR3k2Grhn8I1cz7xTZb05WBT6bbObSPQIoaE9TGHSJM3p2h8-yfo1iYi4p7H180n7MQQIxi4URTqPQajX1A-e9jVXzxw7licKF5NN9vTFiyF_I0HoWWdXrLXqydDo9X8hFLwBph4_sBSifnZ73yX8YrOVp-PFeX_94QYE6vLxRf"
            />
            <img
              alt="Logo de Socio"
              className="h-10 object-contain"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnsXqRih8E6UgOEQ8-ib1zv5UpJrzIhCUYE9V3dbLR_ID3Tt5Xeno9DQS41FkiBu6u5fnqDOVhef-SYQnp5HDbhRodCO0ff5C5N3SqXzj6le7KpCxEQ0oxLnhdpxqNMxTXzrzLssoN8i6e94Neqa-4aKiBgoJIgjzGU38WWN0i0pBU-7t1uCXbXuS1bDbT7-xRlDtP4667pSdQWgryH7MbEhYHeflFeiJiATm6ribMlK4yqjMVOtLhJLF80wIcZaVFHo3Ec0GpUO6V"
            />
            <img
              alt="Logo de Socio"
              className="h-8 object-contain"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDr4UqPcOjbfGeRfawZGssoNWxWrSUk0H-oQBeXj3IgaEqtrtx_nYI4inHbun6mOWqgiHORiYP7dtdVVoRyeIZLEvED0oVvV24io5QSOzy18ooF7m2W7Bnqt1f0tCkZFR-tmG0lHAtiO9ZKk15t31DeNBz8hNcUxBdQ_HkKT_h0HosqwENTn_vtW-BShUT2UShXdNUlsgs8PQsPnpKCCwII9m3QjdJvITH3dV4TrvbjnuJ9Vst2AKJoCN2wydiNiuehQoAe9FfxOPTm"
            />
            <img
              alt="Logo de Socio"
              className="h-8 object-contain"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCk4CFeRCwG6dCqChH5E6EIx1QxKZFxrsJ_zoFPIvranC4n3wqUCwsupa3WiQ59l0sue6xC7qJgHpEZzgSy5EbQU2bYsT3kKFZqA_KknCK8Km8cKEGNVAnsnwrFcrLE1AeXWiCOZt_G4GqOERSM7cylTthk4ozuetucRCA8rZtlPMLKraMbmKM4jmEDTxJFxkwMPqko1kLpDEf_TOF5y9vgQdekwg3fTPp7S9aR7ZlbZrKQCjcVGVIkGS9WqWq5ElzwaiTF2b-8wefj"
            />
          </div>
        </div>
      </section>

    </div>
  );
}
