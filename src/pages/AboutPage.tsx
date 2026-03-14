import { useNavigate } from "react-router-dom";

export default function AboutPage() {
  const navigate = useNavigate();

  return (
    <div className="bg-background-dark font-display text-white">
      <div className="px-4 md:px-20 lg:px-40 flex justify-center py-5">
        <div className="layout-content-container flex flex-col max-w-[1200px] flex-1">
          <div className="@container">
            <div className="@[480px]:p-4">
              <div
                className="flex min-h-[520px] flex-col gap-6 bg-cover bg-center bg-no-repeat @[480px]:gap-8 @[480px]:rounded-xl items-center justify-center p-8 relative overflow-hidden shadow-2xl"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(11, 17, 29, 0.75) 0%, rgba(11, 17, 29, 0.95) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuCPYo9BFkcHuWYaRYfLmIq2S6URcXLjgSc6S9io1gVU21PB3TPWJA-ft2_z0xxQwgAk4J63oY7DIUFdRI1ioSLKN5dOk-A0CrIw3zfxORDMg2-nWFwQaSv7tqoNVkOukTGuoE6fskZ2fGI_wV3ZK0_v6NAv8DIdCXwU9Zb4-tK3Ej139VicajMiQwfuLfhZJr7AgBphcBuZKCSOwnK6lk1H76XyVV9d03WtBKKFj1lKwVEKOsm3c0XEn2GPESsN8GY3-opn0CDAebpM")',
                }}
              >
                <div className="flex flex-col gap-4 text-center max-w-[800px] z-10">
                  <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-6xl">
                    Su Socio Estratégico en{" "}
                    <span className="text-primary">Evolución Tecnológica</span>
                  </h1>
                  <p className="text-white/90 text-base font-normal leading-relaxed @[480px]:text-xl">
                    FlexIT Solutions impulsa a empresas globales con
                    infraestructura de TI resiliente, escalable y segura que se
                    adapta a la velocidad de los negocios.
                  </p>
                </div>
                <button className="z-10 flex min-w-[200px] cursor-pointer items-center justify-center rounded-lg h-14 px-8 bg-primary text-background-dark text-base font-bold leading-normal tracking-[0.015em] hover:scale-105 transition-all shadow-lg shadow-primary/20">
                  <span className="truncate">Conozca Nuestra Historia</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="px-4 md:px-20 lg:px-40 flex justify-center py-10">
        <div className="layout-content-container flex flex-col max-w-[1200px] flex-1">
          <div className="flex flex-wrap gap-4 p-4">
            <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-xl p-6 bg-secondary/10 border border-secondary/30 backdrop-blur-sm">
              <p className="text-primary text-xs font-bold leading-normal uppercase tracking-[0.2em]">
                Garantía de Tiempo de Actividad
              </p>
              <p className="text-white tracking-light text-4xl font-black leading-tight">
                99.9%
              </p>
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-primary text-sm">
                  verified
                </span>
                <p className="text-[#92a4c9] text-xs font-medium leading-normal">
                  Estándar Tier IV
                </p>
              </div>
            </div>
            <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-xl p-6 bg-secondary/10 border border-secondary/30 backdrop-blur-sm">
              <p className="text-primary text-xs font-bold leading-normal uppercase tracking-[0.2em]">
                Despliegues Globales
              </p>
              <p className="text-white tracking-light text-4xl font-black leading-tight">
                1,200+
              </p>
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-primary text-sm">
                  public
                </span>
                <p className="text-[#92a4c9] text-xs font-medium leading-normal">
                  En 40 Países
                </p>
              </div>
            </div>
            <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-xl p-6 bg-secondary/10 border border-secondary/30 backdrop-blur-sm">
              <p className="text-primary text-xs font-bold leading-normal uppercase tracking-[0.2em]">
                Soporte Experto
              </p>
              <p className="text-white tracking-light text-4xl font-black leading-tight">
                24/7/365
              </p>
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-primary text-sm">
                  support_agent
                </span>
                <p className="text-[#92a4c9] text-xs font-medium leading-normal">
                  Disponibilidad NOC
                </p>
              </div>
            </div>
            <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-xl p-6 bg-secondary/10 border border-secondary/30 backdrop-blur-sm">
              <p className="text-primary text-xs font-bold leading-normal uppercase tracking-[0.2em]">
                Calificación de Seguridad
              </p>
              <p className="text-white tracking-light text-4xl font-black leading-tight">
                SOC2
              </p>
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-primary text-sm">
                  gpp_good
                </span>
                <p className="text-[#92a4c9] text-xs font-medium leading-normal">
                  Cumplimiento Total
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="px-4 md:px-20 lg:px-40 flex justify-center py-10">
        <div className="layout-content-container flex flex-col max-w-[1200px] flex-1">
          <div className="flex flex-col gap-10 px-4 py-10 @container">
            <div className="flex flex-col gap-4 text-center items-center">
              <h2 className="text-primary text-sm font-bold tracking-[0.3em] uppercase">
                Nuestra Filosofía
              </h2>
              <h1 className="text-white tracking-tight text-[32px] font-black leading-tight @[480px]:text-5xl max-w-[800px]">
                Ingeniería del Futuro con{" "}
                <span className="text-primary">Precisión</span>
              </h1>
              <p className="text-[#92a4c9] text-lg font-normal leading-relaxed max-w-[720px]">
                En FlexIT Solutions, vamos más allá de la TI tradicional
                combinando una profunda experiencia técnica con una comprensión
                integral de sus objetivos comerciales.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-0">
              <div className="flex flex-1 gap-6 rounded-2xl border border-secondary/20 bg-secondary/5 p-8 flex-col hover:border-primary/50 transition-all duration-300 group">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-background-dark transition-all">
                  <span className="material-symbols-outlined text-3xl">
                    architecture
                  </span>
                </div>
                <div className="flex flex-col gap-3">
                  <h2 className="text-white text-xl font-bold leading-tight">
                    Soluciones Personalizadas
                  </h2>
                  <p className="text-[#92a4c9] text-base font-normal leading-relaxed">
                    Sin arquitecturas de caja negra. Adaptamos cada componente
                    para ajustarse a sus cargas de trabajo específicas y
                    requisitos de cumplimiento.
                  </p>
                </div>
              </div>
              <div className="flex flex-1 gap-6 rounded-2xl border border-secondary/20 bg-secondary/5 p-8 flex-col hover:border-primary/50 transition-all duration-300 group">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-background-dark transition-all">
                  <span className="material-symbols-outlined text-3xl">
                    verified
                  </span>
                </div>
                <div className="flex flex-col gap-3">
                  <h2 className="text-white text-xl font-bold leading-tight">
                    Excelencia Técnica
                  </h2>
                  <p className="text-[#92a4c9] text-base font-normal leading-relaxed">
                    Estándares rigurosos en el despliegue y redundancia de
                    múltiples capas aseguran que su negocio permanezca siempre
                    en línea.
                  </p>
                </div>
              </div>
              <div className="flex flex-1 gap-6 rounded-2xl border border-secondary/20 bg-secondary/5 p-8 flex-col hover:border-primary/50 transition-all duration-300 group">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-background-dark transition-all">
                  <span className="material-symbols-outlined text-3xl">
                    insights
                  </span>
                </div>
                <div className="flex flex-col gap-3">
                  <h2 className="text-white text-xl font-bold leading-tight">
                    Innovación Estratégica
                  </h2>
                  <p className="text-[#92a4c9] text-base font-normal leading-relaxed">
                    Aprovechamos el edge computing, hardware optimizado para IA
                    y estrategias de nube híbrida para mantenerlo a la
                    vanguardia.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="px-4 md:px-20 lg:px-40 flex justify-center py-12">
        <div className="layout-content-container flex flex-col max-w-[1200px] flex-1">
          <div className="flex flex-col md:flex-row justify-between items-end px-4 pb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-primary text-sm font-bold tracking-[0.3em] uppercase mb-2">
                Nuestro Equipo
              </h2>
              <h1 className="text-white text-4xl font-black leading-tight tracking-tight">
                Experiencia &amp; Liderazgo
              </h1>
            </div>
            <p className="text-[#92a4c9] text-sm max-w-sm">
              Impulsando la innovación a través de décadas de experiencia
              colectiva en infraestructura empresarial.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-4">
            <div className="flex flex-col gap-4 group">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-secondary/20 relative">
                <img
                  alt="Retrato profesional del Director Ejecutivo"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuZPHprqqbMYORURMonhNSoj3lAkmeR9TsfZE2_DmUo7S6XZocflXESEJsfqqM2V4d7gnSE8HsB0YDRD7D7--NNJT1UZlcePmUDQh5Wc_dAJhnhaKr8UXVQR0kBgQC9dd2JLA4BtKMC4Wbu8jnSzvJd4pbxCle0zwhS0_-nmA226mpMAHkrm5aXsxQEVB6EvXZWuq2ou3KTko3GK1NaqWL7RNBs5LVNby8FC4_dL-ZtXRKNfIx0O3XsTpaKlUm7eGWJ52i6E8yl5sk"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent opacity-60"></div>
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
                  <div className="bg-primary/90 backdrop-blur-sm rounded-lg p-2 text-background-dark">
                    <span className="material-symbols-outlined text-lg block">
                      military_tech
                    </span>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-white font-bold text-xl group-hover:text-primary transition-colors">
                  Marcus Chen
                </h3>
                <p className="text-primary text-xs font-bold uppercase tracking-widest mt-1">
                  Director Ejecutivo
                </p>
                <p className="text-[#92a4c9] text-sm mt-3 line-clamp-2">
                  Más de 15 años en Arquitectura y Estrategia de Nube. Pionero
                  en marcos de TI ágiles.
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-4 group">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-secondary/20 relative">
                <img
                  alt="Retrato profesional de la Directora de Tecnología"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWxcr5WKTCu8uL5hHujqUUU7GiHUll7Me7k5FJ0CIxEsf_441LlryJ6TiVXphMniRwnIDx1L98vVrfSfgi1O3bt7R-fUn3iKnzxuRe7fEiXJCqUsZqAPLsWLhj_FwL4Hb48YSTdmnaLLGPZh0Wm8aJixeW8I5ULAKwsIWnOydC9peBERBP1gwjEtRQk5yODe8UBxzyDhQ-_7z7R-f9DGW2vi12EB9U1QKZzUtihec9DcomygTbvhT16JSP5PB7d03SRU-faz2WlOfx"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent opacity-60"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="w-fit bg-primary/90 backdrop-blur-sm rounded-lg p-2 text-background-dark">
                    <span className="material-symbols-outlined text-lg block">
                      settings_suggest
                    </span>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-white font-bold text-xl group-hover:text-primary transition-colors">
                  Dra. Elena Rodriguez
                </h3>
                <p className="text-primary text-xs font-bold uppercase tracking-widest mt-1">
                  Directora de Tecnología
                </p>
                <p className="text-[#92a4c9] text-sm mt-3 line-clamp-2">
                  Doctora en Sistemas de Información, Arquitecta certificada en
                  Multi-cloud e Investigadora.
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-4 group">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-secondary/20 relative">
                <img
                  alt="Retrato profesional del Jefe de Infraestructura"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6X79kmNuyyq7ZdFOMWXxCipQ5VVYogFxecZwSTzf3F9D2_WzCGcXFDC5pboTnpr7K7uqLh5VvSSrHhvvOlN_DyR3wt4AE3NFynigbEU_62RXIJzdRSWKL8JrZbBvTcIFemH_bCN4VQwRkdYbbx8wZ4OBk3sAG3CYfLcpyewENhX8stKt2owOUBy6r4RnVXjNPwkZ1qx_izXSsvLMLQG1qb49CrXSo-srhT4VfYpktlNBmQJqIhh62x5eQxRFKO4DYyun1sKuXvxu0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent opacity-60"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="w-fit bg-primary/90 backdrop-blur-sm rounded-lg p-2 text-background-dark">
                    <span className="material-symbols-outlined text-lg block">
                      lan
                    </span>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-white font-bold text-xl group-hover:text-primary transition-colors">
                  Jameson Wright
                </h3>
                <p className="text-primary text-xs font-bold uppercase tracking-widest mt-1">
                  Jefe de Infraestructura
                </p>
                <p className="text-[#92a4c9] text-sm mt-3 line-clamp-2">
                  CCIE #45021. Especialista en orquestación de redes globales y
                  redundancia.
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-4 group">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-secondary/20 relative">
                <img
                  alt="Retrato profesional de la Directora de Seguridad"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCRPz7qrMlax686w0KXjpid7MfL1ka5oTZViZwKb_aj1v0mZaRqBL2P3OVOMHgeIglK6iPkLMIvXL_r0OT7G__Io9TSwObxcrAwLM1tLI_BWH6cgaCLuvkXnu9oIPOWDzFpgW5iKiPw44UETzOlaHbHhvMWbAjZw2Ejuga-KHVH7ka8OCeeNfMyPvi3xmtRjXvTYpzKCNbH7QwLMspNr3Sx4DkZwa-lswnNJJxLkcUB-5IlE-gxRGvMNIQozgESQbI46O8ang8zgESQ"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent opacity-60"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="w-fit bg-primary/90 backdrop-blur-sm rounded-lg p-2 text-background-dark">
                    <span className="material-symbols-outlined text-lg block">
                      lock
                    </span>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-white font-bold text-xl group-hover:text-primary transition-colors">
                  Sarah Jenkins
                </h3>
                <p className="text-primary text-xs font-bold uppercase tracking-widest mt-1">
                  Directora de Seguridad
                </p>
                <p className="text-[#92a4c9] text-sm mt-3 line-clamp-2">
                  CISSP. Experta en mitigación proactiva de amenazas y
                  cumplimiento global.
                </p>
              </div>
            </div>
          </div>
          <div className="mt-16 p-10 rounded-3xl bg-gradient-to-r from-secondary/20 to-primary/5 border border-secondary/30 flex flex-col md:flex-row items-center justify-between gap-8 mx-4">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-primary text-4xl">
                  handshake
                </span>
              </div>
              <div>
                <h4 className="text-white font-black text-2xl tracking-tight">
                  Nuestro Enfoque de Alianza
                </h4>
                <p className="text-[#92a4c9] text-base max-w-xl mt-2 leading-relaxed">
                  No solo vendemos servicios; nos convertimos en una extensión
                  de su departamento de TI, proporcionando consultoría premium y
                  liderazgo operativo en cada nivel.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 justify-center md:justify-end">
              <div className="flex items-center gap-2 bg-background-dark px-4 py-2 rounded-full border border-secondary/40 shadow-sm">
                <span className="material-symbols-outlined text-primary text-sm">
                  check_circle
                </span>
                <span className="text-xs font-black uppercase tracking-widest text-white">
                  ISO 27001
                </span>
              </div>
              <div className="flex items-center gap-2 bg-background-dark px-4 py-2 rounded-full border border-secondary/40 shadow-sm">
                <span className="material-symbols-outlined text-primary text-sm">
                  check_circle
                </span>
                <span className="text-xs font-black uppercase tracking-widest text-white">
                  HIPAA
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="px-4 md:px-20 lg:px-40 flex justify-center py-24">
        <div className="layout-content-container flex flex-col max-w-[1000px] flex-1">
          <div className="flex flex-col items-center text-center gap-10 py-16 px-8 rounded-[2.5rem] bg-gradient-to-br from-secondary/40 to-background-dark border border-secondary/30 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/20 blur-[100px] -ml-32 -mb-32"></div>
            <div className="size-20 rounded-2xl bg-primary text-background-dark flex items-center justify-center shadow-xl shadow-primary/20 relative z-10">
              <span className="material-symbols-outlined text-5xl font-bold">
                rocket_launch
              </span>
            </div>
            <div className="flex flex-col gap-4 relative z-10">
              <h2 className="text-white text-4xl md:text-6xl font-black tracking-tight leading-tight">
                Construyamos su{" "}
                <span className="text-primary">Infraestructura</span> Juntos
              </h2>
              <p className="text-[#92a4c9] text-lg md:text-xl max-w-2xl mx-auto font-medium">
                ¿Listo para evolucionar? Nuestros consultores están listos para
                auditar sus sistemas actuales y diseñar una hoja de ruta
                preparada para el futuro de su crecimiento.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-5 relative z-10 w-full justify-center">
              <button className="flex min-w-[240px] cursor-pointer items-center justify-center rounded-xl h-16 px-8 bg-primary text-background-dark text-lg font-black leading-normal tracking-wide hover:scale-105 transition-all shadow-lg shadow-primary/30">
                Agendar una Consulta
              </button>
              <button className="flex min-w-[240px] cursor-pointer items-center justify-center rounded-xl h-16 px-8 bg-white/5 border-2 border-white/20 text-white text-lg font-bold leading-normal hover:bg-white/10 transition-colors">
                Ver Casos de Éxito
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
