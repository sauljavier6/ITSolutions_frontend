import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, Loader2 } from "lucide-react";
import { useState } from "react";
import emailjs from "@emailjs/browser";

export default function FormPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          company: formData.company,
          message: formData.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );

      setSuccess(true);
      setFormData({ name: "", email: "", company: "", message: "" });
    } catch (error) {
      console.error("EmailJS Error:", error);
      alert("Error al enviar el mensaje.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-navy dark:text-white min-h-screen">
      <main className="max-w-[1200px] mx-auto px-4 md:px-10 lg:px-20 py-12">
        <section className="mb-12">
          <div className="@container">
            <div className="relative overflow-hidden rounded-2xl bg-navy border border-white/10">
              <div
                className="flex min-h-[340px] flex-col gap-6 bg-cover bg-center bg-no-repeat p-8 md:p-14 items-start justify-center"
                style={{
                  backgroundImage: 'linear-gradient(135deg, rgba(5, 29, 59, 0.95) 0%, rgba(5, 29, 59, 0.7) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuBkZBuad1WKSSw6nMcc0NImb_FRiPDWnMWh0QDehkPYyXivSxj3JhQq3P74QFFo5H-01hboyzbq4Od5KvlKdl-D2IKcHCRXdD_lB-BM3m9bfm23kMJxTXpZ0B-LGSYq7YiRrVAtNQmH6yaSFhZF01wkgahUuCotKAbYJ-9Ssukdoc4WDIwoG7rbT0DxOFN8d5GNLUeVHYu_NY3rIkW4KvJxwwvoD9mKSLk0MDy5wNPWvDEtXjKRJw66OibTFtsqvC5DbUraDMjkVkIC")'
                }}
              >
                <div className="max-w-2xl relative z-10">
                  <div className="inline-block px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-4">
                    Consulta de Proyecto
                  </div>
                  <h1 className="text-white text-4xl font-bold leading-tight tracking-tight md:text-5xl">
                    Solicite una Cotización de Solución Personalizada
                  </h1>
                  <p className="mt-4 text-gray-300 text-lg font-normal leading-relaxed">
                    Escale su infraestructura con excelencia en ingeniería.
                    Alíese con FlexIT Solutions para entornos de TI seguros,
                    robustos y preparados para el futuro.
                  </p>
                </div>
                <div className="absolute right-0 bottom-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-32 -mb-32"></div>
              </div>
            </div>
          </div>
        </section>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white dark:bg-white/5 p-6 rounded-xl border border-gray-100 dark:border-white/10 shadow-sm">
              <div className="flex flex-col gap-3">
                <div className="flex gap-6 justify-between items-center">
                  <p className="text-xs font-bold uppercase tracking-widest text-primary">
                    PASO 1 DE 4: ASPECTOS BÁSICOS DEL PROYECTO
                  </p>
                  <p className="text-sm font-bold text-navy dark:text-white">
                    25% Completado
                  </p>
                </div>
                <div className="rounded-full bg-gray-100 dark:bg-gray-800 h-2.5 overflow-hidden">
                  <div
                      className="h-full rounded-full bg-primary transition-all duration-700 ease-out"
                      style={{ width: "25%" }}
                    ></div>
                </div>
              </div>
            </div>
            <div className="bg-white dark:bg-white/5 rounded-2xl border border-gray-100 dark:border-white/10 shadow-sm overflow-hidden">
              <div className="p-6 md:p-10 space-y-10">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-navy dark:text-white mb-2">
                    Información del Proyecto
                  </h2>
                  <p className="text-gray-500 text-sm">
                    Proporcione sus requisitos técnicos para recibir una
                    propuesta formal en menos de 24 horas.
                  </p>
                </div>
                <form className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-bold text-navy dark:text-gray-300 mb-2">
                      Categoría del Servicio
                    </label>
                    <select className="w-full rounded-lg border-gray-200 dark:border-white/10 dark:bg-navy/50 focus:border-primary focus:ring-primary h-12 px-4 transition-all appearance-none cursor-pointer">
                      <option value="">Seleccione una categoría...</option>
                      <option value="infra">Infraestructura y Hardware</option>
                      <option value="net">Arquitectura de Red y SD-WAN</option>
                      <option value="cyber">
                        Ciberseguridad y Cumplimiento
                      </option>
                      <option value="cloud">
                        Migración y Gestión de la Nube
                      </option>
                      <option value="wifi">
                        Despliegue Inalámbrico de Alta Densidad
                      </option>
                    </select>
                  </div>
                  <div className="col-span-1">
                    <label className="block text-sm font-bold text-navy dark:text-gray-300 mb-2">
                      Cronograma del Proyecto
                    </label>
                    <select className="w-full rounded-lg border-gray-200 dark:border-white/10 dark:bg-navy/50 focus:border-primary focus:ring-primary h-12 px-4 transition-all cursor-pointer">
                      <option value="">Fecha de Inicio Prevista</option>
                      <option value="asap">Inmediato (ASAP)</option>
                      <option value="30days">En menos de 30 días</option>
                      <option value="90days">En menos de 90 días</option>
                      <option value="planning">
                        Fase de Planeación Estratégica
                      </option>
                    </select>
                  </div>
                  <div className="col-span-1">
                    <label className="block text-sm font-bold text-navy dark:text-gray-300 mb-2">
                      Rango de Presupuesto Estimado
                    </label>
                    <select className="w-full rounded-lg border-gray-200 dark:border-white/10 dark:bg-navy/50 focus:border-primary focus:ring-primary h-12 px-4 transition-all cursor-pointer">
                      <option value="">Seleccione un rango...</option>
                      <option value="small">$10k - $50k</option>
                      <option value="med">$50k - $250k</option>
                      <option value="large">$250k - $1M</option>
                      <option value="enterprise">$1M+</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-bold text-navy dark:text-gray-300 mb-2">
                      Requisitos Técnicos / Planos
                    </label>
                    <div className="relative border-2 border-dashed border-gray-200 dark:border-white/10 rounded-xl p-10 transition-all hover:border-primary/50 group bg-gray-50/50 dark:bg-navy/20">
                      <input
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        type="file"
                      />
                      <div className="flex flex-col items-center justify-center text-center">
                        <div className="size-14 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                          <span className="material-symbols-outlined text-3xl text-primary">
                            upload_file
                          </span>
                        </div>
                        <p className="text-sm font-bold text-navy dark:text-white">
                          Arrastre y suelte archivos aquí o{" "}
                          <span className="text-primary underline decoration-primary/30 underline-offset-4">
                            busque
                          </span>
                        </p>
                        <p className="text-xs text-gray-500 mt-2">
                          PDF, DOCX, DWG o ZIP (Máx. 50MB)
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-bold text-navy dark:text-gray-300 mb-2">
                      Descripción del Proyecto
                    </label>
                    <textarea
                      className="w-full rounded-lg border-gray-200 dark:border-white/10 dark:bg-navy/50 focus:border-primary focus:ring-primary p-4 min-h-[120px]"
                      placeholder="Describa brevemente sus objetivos y cualquier desafío de infraestructura específico..."
                    ></textarea>
                  </div>
                </form>
              </div>
              <div className="bg-gray-50 dark:bg-white/5 px-8 py-6 border-t border-gray-100 dark:border-white/10 flex justify-between items-center">
                <button className="px-6 py-2.5 rounded-lg font-bold text-gray-400 hover:text-navy dark:hover:text-white transition-all">
                  Guardar Borrador
                </button>
                <button className="bg-primary text-navy px-10 py-3 rounded-lg font-bold hover:shadow-lg hover:shadow-primary/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0">
                  Siguiente: Datos de Contacto
                </button>
              </div>
            </div>
            <div className="pt-8">
              <p className="text-center text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-8">
                ALIANZAS TECNOLÓGICAS OFICIALES
              </p>
              <div className="flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
                <div className="flex flex-col items-center gap-3">
                  <span className="material-symbols-outlined text-4xl">
                    wifi_tethering
                  </span>
                  <span className="text-[9px] font-bold tracking-widest">
                    CERTIFICADO EKAHAU
                  </span>
                </div>
                <div className="flex flex-col items-center gap-3">
                  <span className="material-symbols-outlined text-4xl">lan</span>
                  <span className="text-[9px] font-bold tracking-widest">
                    CISCO PREMIER
                  </span>
                </div>
                <div className="flex flex-col items-center gap-3">
                  <span className="material-symbols-outlined text-4xl">router</span>
                  <span className="text-[9px] font-bold tracking-widest">
                    ARUBA PLATINUM
                  </span>
                </div>
                <div className="flex flex-col items-center gap-3">
                  <span className="material-symbols-outlined text-4xl">
                    security
                  </span>
                  <span className="text-[9px] font-bold tracking-widest">
                    ISO 27001
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="bg-navy text-white p-8 rounded-2xl shadow-2xl relative overflow-hidden border border-white/5">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl -mr-16 -mt-16"></div>
              <h3 className="text-xl font-bold mb-8 relative z-10">
                ¿Por qué FlexIT?
              </h3>
              <ul className="space-y-8 relative z-10">
                <li className="flex gap-4">
                  <div className="bg-primary/20 p-2.5 rounded-xl shrink-0 h-fit">
                    <span className="material-symbols-outlined text-primary">
                      timer
                    </span>
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">Evaluación Rápida</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      Revisión garantizada por un arquitecto de soluciones en
                      menos de 24 horas hábiles.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="bg-primary/20 p-2.5 rounded-xl shrink-0 h-fit">
                    <span className="material-symbols-outlined text-primary">
                      architecture
                    </span>
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">Plano Experto</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      Las cotizaciones incluyen un diseño preliminar realizado
                      por personal senior de infraestructura.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="bg-primary/20 p-2.5 rounded-xl shrink-0 h-fit">
                    <span className="material-symbols-outlined text-primary">
                      verified_user
                    </span>
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">
                      Certificación de Élite
                    </h4>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      Nuestros ingenieros cuentan con las certificaciones
                      líderes en la industria de Cisco, Aruba y Ekahau.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="bg-white dark:bg-white/5 p-8 rounded-2xl border border-gray-100 dark:border-white/10 shadow-sm">
              <h3 className="font-bold text-lg text-navy dark:text-white mb-4">
                Asistencia Inmediata
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-8 leading-relaxed">
                ¿Tiene preguntas técnicas antes de comprometerse? Conéctese con
                un ingeniero hoy mismo.
              </p>
              <div className="space-y-5">
                <a className="flex items-center gap-4 group" href="tel:18004637277">
                  <div className="size-10 rounded-lg bg-gray-50 dark:bg-navy/50 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                    <span className="material-symbols-outlined text-primary">
                      phone_in_talk
                    </span>
                  </div>
                  <span className="font-bold text-navy dark:text-white group-hover:text-primary transition-colors">
                    +1 (800) FLEX-IT-PRO
                  </span>
                </a>
                <a className="flex items-center gap-4 group" href="#">
                  <div className="size-10 rounded-lg bg-gray-50 dark:bg-navy/50 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                    <span className="material-symbols-outlined text-primary">
                      forum
                    </span>
                  </div>
                  <span className="font-bold text-navy dark:text-white group-hover:text-primary transition-colors">
                    Iniciar Chat en Vivo
                  </span>
                </a>
                <a
                  className="flex items-center gap-4 group"
                  href="mailto:solutions@flexit.com"
                >
                  <div className="size-10 rounded-lg bg-gray-50 dark:bg-navy/50 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                    <span className="material-symbols-outlined text-primary">
                      mail
                    </span>
                  </div>
                  <span className="font-bold text-navy dark:text-white group-hover:text-primary transition-colors">
                    solutions@flexit.com
                  </span>
                </a>
              </div>
            </div>
            <div className="p-8 rounded-2xl border-l-4 border-primary bg-primary/5 dark:bg-primary/10">
              <p className="italic text-sm text-navy/80 dark:text-gray-300 leading-relaxed">
                "FlexIT Solutions entregó nuestro plano de infraestructura
                inalámbrica de alta densidad antes de lo previsto y con una
                precisión técnica inigualable."
              </p>
              <div className="mt-4 flex items-center gap-2">
                <div className="w-8 h-px bg-primary/40"></div>
                <p className="font-bold text-xs text-navy dark:text-white uppercase tracking-wider">
                  VP de Operaciones, Global Tech
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
