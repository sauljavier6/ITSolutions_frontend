import { useNavigate } from "react-router-dom";

export default function TopNavbar() {
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-solid border-slate-200 dark:border-slate-800 bg-background-dark backdrop-blur-md">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-10 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="relative w-10 h-10 flex items-center justify-center">
            <svg
              className="w-full h-full"
              viewBox="0 0 100 50"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M25 25 C 25 10, 50 10, 50 25 C 50 40, 75 40, 75 25 C 75 10, 50 10, 50 25 C 50 40, 25 40, 25 25"
                fill="none"
                stroke="url(#logoGradient)"
                stroke-linecap="round"
                stroke-width="8"
              ></path>
              <defs>
                <linearGradient
                  id="logoGradient"
                  x1="0%"
                  x2="100%"
                  y1="0%"
                  y2="0%"
                >
                  <stop offset="0%" style={{ stopColor: "#0032A0" }}></stop>
                  <stop offset="100%" style={{ stopColor: "#00C2B2" }}></stop>
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-xl font-extrabold tracking-tight text-white">
              Flex<span className="text-primary">IT</span>
            </span>
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-slate-500">
              Solutions
            </span>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-10">
          <a
            className="text-sm font-semibold text-white hover:text-primary transition-colors"
            href="/soluciones"
          >
            Soluciones
          </a>
          <a
            className="text-sm font-semibold text-white hover:text-primary transition-colors"
            href="/servicios-gestionados"
          >
            Servicios gestionados
          </a>
          <a
            className="text-sm font-semibold text-white hover:text-primary transition-colors"
            href="/consultoria"
          >
            Consultoría
          </a>
          <a
            className="text-sm font-semibold text-white hover:text-primary transition-colors"
            href="/casos"
          >
            Casos de Éxito
          </a>
          <a
            className="text-sm font-semibold text-white hover:text-primary transition-colors"
            href="/nosotros"
          >
            Nosotros
          </a>
          <a
            className="text-sm font-semibold text-white hover:text-primary transition-colors"
            href="#"
          >
            Contacto
          </a>
          <button className="bg-cyan-gradient hover:opacity-90 text-white text-sm font-bold h-11 px-7 rounded-lg transition-all active:scale-95 shadow-lg shadow-primary/20">
            Comenzar
          </button>
        </div>
        <button className="md:hidden text-slate-400">
          <span className="material-symbols-outlined">menu</span>
        </button>
      </div>
    </nav>
  );
}
