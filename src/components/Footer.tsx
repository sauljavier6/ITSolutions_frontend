export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-200 dark:border-slate-800 pt-24 pb-12">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="flex flex-col gap-8">
            <div className="flex items-center gap-2">
              <div className="relative w-8 h-8 flex items-center justify-center">
                <svg
                  className="w-full h-full"
                  viewBox="0 0 100 50"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M25 25 C 25 10, 50 10, 50 25 C 50 40, 75 40, 75 25 C 75 10, 50 10, 50 25 C 50 40, 25 40, 25 25"
                    fill="none"
                    stroke="url(#footerLogoGradient)"
                    stroke-linecap="round"
                    stroke-width="8"
                  ></path>
                  <defs>
                    <linearGradient
                      id="footerLogoGradient"
                      x1="0%"
                      x2="100%"
                      y1="0%"
                      y2="0%"
                    >
                      <stop offset="0%" style={{ stopColor: "#0032A0" }}></stop>
                      <stop
                        offset="100%"
                        style={{ stopColor: "#00C2B2" }}
                      ></stop>
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-lg font-extrabold tracking-tight text-white">
                  Flex<span className="text-primary">IT</span>
                </span>
              </div>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-[280px] font-medium">
              Servicios globales de infraestructura y seguridad arquitectados
              para las exigentes necesidades de las empresas modernas.
            </p>
            <div className="flex gap-4">
              <a
                className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-500 hover:text-primary transition-all"
                href="#"
              >
                <span className="material-symbols-outlined text-xl">
                  public
                </span>
              </a>
              <a
                className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-500 hover:text-primary transition-all"
                href="#"
              >
                <span className="material-symbols-outlined text-xl">chat</span>
              </a>
              <a
                className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-500 hover:text-primary transition-all"
                href="#"
              >
                <span className="material-symbols-outlined text-xl">mail</span>
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-10 text-sm uppercase tracking-[0.15em] text-slate-900 text-white">
              Soluciones
            </h4>
            <ul className="flex flex-col gap-5 text-sm font-medium text-slate-500">
              <li>
                <a className="hover:text-primary transition-colors" href="#">
                  Infraestructura
                </a>
              </li>
              <li>
                <a className="hover:text-primary transition-colors" href="#">
                  Ingeniería de Redes
                </a>
              </li>
              <li>
                <a className="hover:text-primary transition-colors" href="#">
                  Ciberseguridad
                </a>
              </li>
              <li>
                <a className="hover:text-primary transition-colors" href="#">
                  Seguridad Física
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-10 text-sm uppercase tracking-[0.15em] text-slate-900 text-white">
              Compañía
            </h4>
            <ul className="flex flex-col gap-5 text-sm font-medium text-slate-500">
              <li>
                <a className="hover:text-primary transition-colors" href="#">
                  Nosotros
                </a>
              </li>
              <li>
                <a className="hover:text-primary transition-colors" href="#">
                  Casos de Éxito
                </a>
              </li>
              <li>
                <a className="hover:text-primary transition-colors" href="#">
                  Socios
                </a>
              </li>
              <li>
                <a className="hover:text-primary transition-colors" href="#">
                  Carreras
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-10 text-sm uppercase tracking-[0.15em] text-slate-900 text-white">
              Contacto
            </h4>
            <ul className="flex flex-col gap-5 text-sm font-medium text-slate-500">
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-lg text-primary">
                  mail
                </span>{" "}
                contacto@flexit.solutions
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-lg text-primary">
                  call
                </span>{" "}
                +1 (555) 123-4567
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-lg text-primary">
                  location_on
                </span>{" "}
                Silicon Valley, CA
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-200 dark:border-slate-800 pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-[13px] font-medium text-slate-400">
          <p>
            © 2024 FlexIT Solutions Global Infrastructure Ltd. Todos los
            derechos reservados.
          </p>
          <div className="flex gap-8">
            <a className="hover:text-primary transition-colors" href="#">
              Términos de Servicio
            </a>
            <a className="hover:text-primary transition-colors" href="#">
              Política de Privacidad
            </a>
            <a className="hover:text-primary transition-colors" href="#">
              Ajustes de Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
