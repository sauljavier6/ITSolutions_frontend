import { useState } from "react";

export default function TopNavbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Soluciones", href: "/soluciones" },
    { name: "Servicios gestionados", href: "/servicios-gestionados" },
    { name: "Consultoría", href: "/consultoria" },
    { name: "Casos de Éxito", href: "/casos" },
    { name: "Nosotros", href: "/nosotros" },
    { name: "Contacto", href: "/contacto" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-background-dark backdrop-blur-md">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-10 py-4 flex items-center justify-between">
        {/* LOGO */}
        <a
          href="/"
          className="flex items-center gap-2 hover:opacity-80 transition"
        >
          <div className="relative w-10 h-10 flex items-center justify-center">
            <svg className="w-full h-full" viewBox="0 0 100 50">
              <path
                d="M25 25 C 25 10, 50 10, 50 25 C 50 40, 75 40, 75 25 C 75 10, 50 10, 50 25 C 50 40, 25 40, 25 25"
                fill="none"
                stroke="url(#logoGradient)"
                strokeLinecap="round"
                strokeWidth="8"
              />
              <defs>
                <linearGradient id="logoGradient" x1="0%" x2="100%">
                  <stop offset="0%" stopColor="#0032A0" />
                  <stop offset="100%" stopColor="#00C2B2" />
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
        </a>

        {/* MENU DESKTOP */}
        <div className="hidden md:flex items-center gap-10">
          {links.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-sm font-semibold text-white hover:text-primary transition-colors"
            >
              {item.name}
            </a>
          ))}

          <button className="bg-cyan-gradient hover:opacity-90 text-white text-sm font-bold h-11 px-7 rounded-lg transition-all active:scale-95 shadow-lg shadow-primary/20">
            Comenzar
          </button>
        </div>

        {/* HAMBURGUESA */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-slate-400"
        >
          <span className="material-symbols-outlined">
            {open ? "close" : "menu"}
          </span>
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-background-dark border-t border-slate-800">
          <div className="px-6 py-4 flex flex-col gap-4">
            {links.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-white font-semibold py-2 border-b border-slate-800"
              >
                {item.name}
              </a>
            ))}

            <a
              href="/contacto"
              className="bg-cyan-gradient hover:opacity-90 text-white text-sm font-bold h-11 px-7 rounded-lg transition-all active:scale-95 shadow-lg shadow-primary/20 flex items-center justify-center"
            >
              Comenzar
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
