import { useNavigate } from "react-router-dom";

export default function ServicesPage() {
  const navigate = useNavigate();

  return (
    <div className="bg-background-dark text-white min-h-screen">
      <main className="flex flex-col items-center">
        <section className="w-full max-w-[1200px] px-6 md:px-10 py-12">
          <div className="@container">
            <div className="relative overflow-hidden rounded-xl bg-slate-900">
              <div
                className="flex min-h-[520px] flex-col gap-6 bg-cover bg-center bg-no-repeat items-start justify-center px-8 md:px-16 py-20 relative z-10"
                style={{
                  backgroundImage:
                    'linear-gradient(90deg, rgba(6, 11, 19, 0.95) 0%, rgba(6, 11, 19, 0.4) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAsJz2O2O2aDN8lK_ZxbRW3iqyRI1PJbmbJuIUCzNXjOBMrcoaeaU0EA0IT63Oi85uX-_rP7sEUim2fQi47YpcwaldqRR_AqubnwZMKt2YDmneS_7L5v_8lK70JLf9qoZwQ6tIEF6aUbHOWDPsS-OfuNWJNiLAusXfOMxiEF-ZK5RcXrwDcl9fLi9Yy7CZnjHPMNS5NMZ4qClgVaDc_sRZw3G6kByG-JA8uXTSrGGErb-bChtPa86osfwBjWe9DWKfMGYD6duRGq5kL")'
                }}
              >
                <div className="max-w-2xl flex flex-col gap-6">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-primary-teal text-xs font-bold uppercase tracking-wider">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-teal opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-teal"></span>
                    </span>
                    Monitoreo Siempre Activo
                  </span>
                  <h1 className="text-white text-4xl md:text-6xl font-black leading-tight tracking-tight">
                    Proteja su Inversión con Servicios Gestionados 24/7
                  </h1>
                  <p className="text-slate-300 text-lg md:text-xl font-normal leading-relaxed max-w-xl">
                    Monitoreo proactivo e ingeniería experta para garantizar el
                    100% de tiempo de actividad de su infraestructura de TI
                    crítica y entornos en la nube.
                  </p>
                  <div className="flex flex-wrap gap-4 pt-4">
                    <button className="flex items-center justify-center rounded-lg h-12 px-8 bg-brand-gradient text-white text-base font-bold transition-all hover:shadow-[0_0_25px_rgba(0,196,180,0.3)]">
                      Ver Niveles de Soporte
                    </button>
                    <button className="flex items-center justify-center rounded-lg h-12 px-8 border border-white/20 text-white text-base font-bold hover:bg-white/10 transition-all">
                      Agendar Auditoría de Infraestructura
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="w-full max-w-[1200px] px-6 md:px-10 py-16">
          <div className="flex flex-col gap-2 mb-10 text-center items-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Niveles de Soporte
            </h2>
            <div className="h-1.5 w-20 bg-brand-gradient rounded-full mt-2"></div>
            <p className="text-slate-500 dark:text-slate-400 mt-4 max-w-2xl">
              Acuerdos de nivel de servicio a medida diseñados para coincidir
              con la criticidad de sus operaciones comerciales.
            </p>
          </div>
          <div className="@container overflow-x-auto">
            <div className="min-w-[800px] rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-900/50 shadow-sm overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-800/80 border-b border-slate-200 dark:border-slate-800">
                    <th className="px-6 py-6 text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider w-1/4">
                      CARACTERÍSTICA DEL SERVICIO
                    </th>
                    <th className="px-6 py-6 text-lg font-bold">Bronce</th>
                    <th className="px-6 py-6 text-lg font-bold">
                      Plata
                      <span className="text-primary-teal text-[10px] font-bold ml-1 border border-primary-teal/30 bg-primary-teal/10 px-2 py-0.5 rounded-full uppercase">
                        PRIORIDAD
                      </span>
                    </th>
                    <th className="px-6 py-6 text-lg font-bold relative bg-primary-navy/5">
                      Oro
                      <span className="absolute top-0 right-0 bg-brand-gradient text-white text-[10px] px-3 py-1 font-black uppercase tracking-tighter">
                        RECOMENDADO
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  <tr>
                    <td className="px-6 py-6 font-medium text-slate-100">
                      Tiempo de Respuesta
                    </td>
                    <td className="px-6 py-6 text-slate-500 dark:text-slate-400">
                      Próximo Día Hábil
                    </td>
                    <td className="px-6 py-6 text-slate-500 dark:text-slate-400">
                      En menos de 4 Horas
                    </td>
                    <td className="px-6 py-6 font-bold text-primary-teal bg-primary-navy/5">
                      Menos de 1 Hora
                    </td>
                  </tr>
                  <tr>
                    <td className="px-6 py-6 font-medium text-slate-100">
                      Horas Mensuales Incluidas
                    </td>
                    <td className="px-6 py-6 text-slate-500 dark:text-slate-400">
                      5 Horas
                    </td>
                    <td className="px-6 py-6 text-slate-500 dark:text-slate-400">
                      15 Horas
                    </td>
                    <td className="px-6 py-6 font-bold text-primary-teal bg-primary-navy/5">
                      Soporte Ilimitado
                    </td>
                  </tr>
                  <tr>
                    <td className="px-6 py-6 font-medium text-slate-100">
                      Monitoreo 24/7
                    </td>
                    <td className="px-6 py-6 text-slate-500 dark:text-slate-400 italic">
                      Solo Crítico
                    </td>
                    <td className="px-6 py-6 text-slate-500 dark:text-slate-400">
                      Analítica Avanzada
                    </td>
                    <td className="px-6 py-6 font-bold text-primary-teal bg-primary-navy/5">
                      Cobertura Total del SOC
                    </td>
                  </tr>
                  <tr>
                    <td className="px-6 py-6 font-medium text-slate-100">
                      Ventana de Mantenimiento
                    </td>
                    <td className="px-6 py-6 text-slate-500 dark:text-slate-400">
                      Mensual
                    </td>
                    <td className="px-6 py-6 text-slate-500 dark:text-slate-400">
                      Semanal
                    </td>
                    <td className="px-6 py-6 font-bold text-primary-teal bg-primary-navy/5">
                      Parches en Tiempo Real
                    </td>
                  </tr>
                  <tr>
                    <td className="px-6 py-6 font-medium text-slate-100">
                      Presencia en Sitio
                    </td>
                    <td className="px-6 py-6 text-slate-500 dark:text-slate-400">
                      No (Solo Remoto)
                    </td>
                    <td className="px-6 py-6 text-slate-500 dark:text-slate-400">
                      Programado Mensualmente
                    </td>
                    <td className="px-6 py-6 font-bold text-primary-teal bg-primary-navy/5">
                      Emergencia Prioritaria
                    </td>
                  </tr>
                </tbody>
                <tfoot>
                  <tr className="bg-slate-800/30">
                    <td className="px-6 py-6"></td>
                    <td className="px-6 py-6">
                      <button className="w-full py-2 border border-slate-300 dark:border-slate-700 rounded text-sm font-bold hover:border-primary-teal transition-colors">
                        Seleccionar Bronce
                      </button>
                    </td>
                    <td className="px-6 py-6">
                      <button className="w-full py-2 border border-slate-300 dark:border-slate-700 rounded text-sm font-bold hover:border-primary-teal transition-colors">
                        Seleccionar Plata
                      </button>
                    </td>
                    <td className="px-6 py-6 bg-primary-navy/10">
                      <button className="w-full py-2 bg-brand-gradient text-white rounded text-sm font-bold hover:opacity-90 transition-colors shadow-lg">
                        Mejorar a Oro
                      </button>
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </section>
        <section className="w-full bg-slate-900/30 py-20 px-6 md:px-10 flex flex-col items-center">
          <div className="max-w-[1200px] w-full">
            <div className="flex flex-col gap-2 mb-12">
              <h2 className="text-3xl font-bold tracking-tight">Qué Incluye</h2>
              <div className="h-1 w-12 bg-primary-teal rounded-full"></div>
              <p className="text-slate-500 dark:text-slate-400 mt-2">
                Cobertura integral para cada aspecto de su ecosistema de TI.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-8 rounded-xl bg-background-dark border border-slate-200 dark:border-slate-800 hover:border-primary-teal/50 transition-all group">
                <div className="size-12 rounded-lg bg-primary-teal/10 text-primary-teal flex items-center justify-center mb-6 group-hover:bg-brand-gradient group-hover:text-white transition-all">
                  <span className="material-symbols-outlined text-3xl">
                    visibility
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-3">Monitoreo 24/7</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                  Supervisión continua de servidores, redes y activos en la
                  nube. Detectamos problemas antes de que impacten a los
                  usuarios.
                </p>
              </div>
              <div className="p-8 rounded-xl bg-background-dark border border-slate-200 dark:border-slate-800 hover:border-primary-teal/50 transition-all group">
                <div className="size-12 rounded-lg bg-primary-teal/10 text-primary-teal flex items-center justify-center mb-6 group-hover:bg-brand-gradient group-hover:text-white transition-all">
                  <span className="material-symbols-outlined text-3xl">build</span>
                </div>
                <h3 className="text-xl font-bold mb-3">Mantenimiento Preventivo</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                  Aplicación programada de parches, actualizaciones de firmware
                  y chequeos de salud del sistema para maximizar la estabilidad
                  a largo plazo.
                </p>
              </div>
              <div className="p-8 rounded-xl bg-background-dark border border-slate-200 dark:border-slate-800 hover:border-primary-teal/50 transition-all group">
                <div className="size-12 rounded-lg bg-primary-teal/10 text-primary-teal flex items-center justify-center mb-6 group-hover:bg-brand-gradient group-hover:text-white transition-all">
                  <span className="material-symbols-outlined text-3xl">
                    support_agent
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-3">
                  Soporte Remoto y en Sitio
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                  Resolución inmediata de problemas vía remota o envío rápido de
                  ingenieros a sitio para fallas críticas de hardware.
                </p>
              </div>
              <div className="p-8 rounded-xl bg-background-dark border border-slate-200 dark:border-slate-800 hover:border-primary-teal/50 transition-all group">
                <div className="size-12 rounded-lg bg-primary-teal/10 text-primary-teal flex items-center justify-center mb-6 group-hover:bg-brand-gradient group-hover:text-white transition-all">
                  <span className="material-symbols-outlined text-3xl">
                    rebase_edit
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-3">Reemplazo de Hardware</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                  Gestión de garantías y adquisición de piezas de repuesto para
                  asegurar el mínimo tiempo de inactividad posible.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="w-full max-w-[1200px] px-6 md:px-10 py-24">
          <div className="rounded-2xl overflow-hidden flex flex-col lg:flex-row shadow-2xl">
            <div className="lg:w-1/2 p-10 md:p-16 flex flex-col justify-center text-white bg-brand-gradient">
              <h2 className="text-3xl md:text-5xl font-black mb-6 leading-tight">
                Solicite una Propuesta de Soporte
              </h2>
              <p className="text-white/90 text-lg mb-8 leading-relaxed">
                ¿Listo para su tranquilidad? Complete el formulario y nuestros
                consultores de infraestructura prepararán una propuesta de SLA
                personalizada basada en su stack técnico.
              </p>
              <ul className="flex flex-col gap-4">
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary-teal bg-white rounded-full p-1 text-sm font-bold">
                    check
                  </span>
                  <span className="font-medium">
                    Auditoría de infraestructura personalizada incluida
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary-teal bg-white rounded-full p-1 text-sm font-bold">
                    check
                  </span>
                  <span className="font-medium">
                    Acceso directo a Ingenieros de Nivel 3
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary-teal bg-white rounded-full p-1 text-sm font-bold">
                    check
                  </span>
                  <span className="font-medium">
                    Garantías de SLA claras y transparentes
                  </span>
                </li>
              </ul>
            </div>
            <div className="lg:w-1/2 bg-slate-900 p-8 md:p-16">
              <form className="flex flex-col gap-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-bold text-slate-300">
                      Nombre
                    </label>
                    <input
                      className="rounded-lg border-slate-200 dark:border-slate-700 bg-slate-800 text-white px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary-teal/40 transition-all"
                      placeholder="Juan Pérez"
                      type="text"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-bold text-slate-300">
                      Correo Laboral
                    </label>
                    <input
                      className="rounded-lg border-slate-200 dark:border-slate-700 bg-slate-800 text-white px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary-teal/40 transition-all"
                      placeholder="juan@empresa.com"
                      type="email"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-bold text-slate-300">
                    Nombre de la Empresa
                  </label>
                  <input
                    className="rounded-lg border-slate-200 dark:border-slate-700 bg-slate-800 text-white px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary-teal/40 transition-all"
                    placeholder="Acme Corp"
                    type="text"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-bold text-slate-300">
                    Nivel Preferido
                  </label>
                  <select className="rounded-lg border-slate-200 dark:border-slate-700 bg-slate-800 text-white px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary-teal/40 transition-all">
                    <option>Oro (Misión Crítica)</option>
                    <option>Plata (Prioridad)</option>
                    <option>Bronce (Esenciales del Negocio)</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-bold text-slate-300">
                    Detalles Adicionales
                  </label>
                  <textarea
                    className="rounded-lg border-slate-200 dark:border-slate-700 bg-slate-800 text-white px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary-teal/40 transition-all"
                    placeholder="Cuéntenos sobre su infraestructura..."
                    rows={3}
                  ></textarea>
                </div>
                <button
                  className="w-full bg-brand-gradient text-white font-bold py-4 rounded-lg mt-2 shadow-lg shadow-primary-navy/20 hover:opacity-90 transition-all"
                  type="submit"
                >
                  Solicitar Cotización Personalizada
                </button>
                <p className="text-xs text-center text-slate-400">
                  Respuesta garantizada en menos de 1 día hábil.
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>
      <footer className="w-full border-t border-slate-200 dark:border-slate-800 bg-background-dark px-6 md:px-20 lg:px-40 py-12">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="size-6">
                <svg
                  className="w-full h-full"
                  fill="none"
                  viewBox="0 0 100 100"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M20 50C20 33.4315 33.4315 20 50 20C66.5685 20 80 33.4315 80 50C80 66.5685 66.5685 80 50 80C33.4315 80 20 66.5685 20 50Z"
                    stroke="url(#paint0_footer)"
                    stroke-width="12"
                  ></path>
                  <defs>
                    <linearGradient
                      gradientUnits="userSpaceOnUse"
                      id="paint0_footer"
                      x1="20"
                      x2="80"
                      y1="50"
                      y2="50"
                    >
                      <stop stop-color="#002fa7"></stop>
                      <stop offset="1" stop-color="#00c4b4"></stop>
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <span className="text-lg font-bold">
                FlexIT<span className="text-primary-teal"> Solutions</span>
              </span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Gestión de TI de nivel empresarial y soluciones de ciberseguridad
              desde 2012.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6">Servicios</h4>
            <ul className="flex flex-col gap-3 text-sm text-slate-500 dark:text-slate-400">
              <li>
                <a className="hover:text-primary-teal transition-colors" href="#">
                  Nube Gestionada
                </a>
              </li>
              <li>
                <a className="hover:text-primary-teal transition-colors" href="#">
                  Ciberseguridad
                </a>
              </li>
              <li>
                <a className="hover:text-primary-teal transition-colors" href="#">
                  Configuración de Red
                </a>
              </li>
              <li>
                <a className="hover:text-primary-teal transition-colors" href="#">
                  Recuperación ante Desastres
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Soporte</h4>
            <ul className="flex flex-col gap-3 text-sm text-slate-500 dark:text-slate-400">
              <li>
                <a className="hover:text-primary-teal transition-colors" href="#">
                  Portal del Cliente
                </a>
              </li>
              <li>
                <a className="hover:text-primary-teal transition-colors" href="#">
                  Base de Conocimientos
                </a>
              </li>
              <li>
                <a className="hover:text-primary-teal transition-colors" href="#">
                  Estado del Servicio
                </a>
              </li>
              <li>
                <a className="hover:text-primary-teal transition-colors" href="#">
                  Contactar Soporte
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Legal</h4>
            <ul className="flex flex-col gap-3 text-sm text-slate-500 dark:text-slate-400">
              <li>
                <a className="hover:text-primary-teal transition-colors" href="#">
                  Términos del Servicio
                </a>
              </li>
              <li>
                <a className="hover:text-primary-teal transition-colors" href="#">
                  Política de Privacidad
                </a>
              </li>
              <li>
                <a className="hover:text-primary-teal transition-colors" href="#">
                  Acuerdo de SLA
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-[1200px] mx-auto mt-12 pt-8 border-t border-slate-100 dark:border-slate-800 text-center text-xs text-slate-400">
          © 2024 FlexIT Solutions. Todos los derechos reservados.
        </div>
      </footer>
    </div>
  );
}
