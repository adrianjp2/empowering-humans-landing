"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Clock,
  Palmtree,
  Users,
  FolderInput,
  PenTool,
  BarChart3,
  ShieldCheck,
  Building2,
  GraduationCap,
  Target,
  Megaphone,
  Scale,
} from "lucide-react";

type Category = "todos" | "operativos" | "administrativos" | "talento";

interface ModuleItem {
  id: string;
  category: Exclude<Category, "todos">;
  icon: React.ElementType;
  title: string;
  description: string;
  comingSoon?: boolean;
}

const allModules: ModuleItem[] = [
  // Operativos (4)
  {
    id: "control-horario",
    category: "operativos",
    icon: Clock,
    title: "Control Horario Legal",
    description:
      "Fichaje adaptado a la normativa española. Entrada, salida, pausas, trazabilidad IP y correcciones auditadas.",
  },
  {
    id: "turnos-sedes",
    category: "operativos",
    icon: Building2,
    title: "Centros de Trabajo y Turnos",
    description:
      "Gestión multi-sede, códigos de turno configurables y cálculo automático de horas planificadas y saldo.",
  },
  {
    id: "portal-empleado",
    category: "operativos",
    icon: Users,
    title: "Portal del Empleado",
    description:
      "Acceso web y móvil para fichar, consultar el resumen de jornada y firmar documentación sin fricción.",
  },
  {
    id: "vacaciones",
    category: "operativos",
    icon: Palmtree,
    title: "Vacaciones y Ausencias",
    description:
      "Solicitudes, aprobaciones por equipo, festivos por sede y control de bajas desde un único calendario.",
    comingSoon: true,
  },

  // Administrativos y Auditoría (4)
  {
    id: "expediente-digital",
    category: "administrativos",
    icon: FolderInput,
    title: "Ficha y Expediente Digital",
    description:
      "Alta express con códigos oficiales SEPE, datos contractuales, IBAN protegido y control de plantilla.",
  },
  {
    id: "firma-electronica",
    category: "administrativos",
    icon: PenTool,
    title: "Documentos y Firma Electrónica",
    description:
      "Envío de contratos, anexos y documentación laboral con firma digital y seguimiento de estado en vivo.",
  },
  {
    id: "auditoria-rgpd",
    category: "administrativos",
    icon: ShieldCheck,
    title: "Auditoría Inmutable y RGPD",
    description:
      "Registro completo de acciones críticas, aceptación RGPD trazada y conservación legal durante 4 años.",
  },
  {
    id: "dashboard-directivos",
    category: "administrativos",
    icon: BarChart3,
    title: "Informes y Control de Plantilla",
    description:
      "Exportación a Excel de registros horarios, altas, bajas y métricas clave listas para inspección.",
  },

  // Talento y Cumplimiento (4)
  {
    id: "formacion",
    category: "talento",
    icon: GraduationCap,
    title: "Formación",
    description:
      "Catálogo de módulos formativos, matriz de seguimiento por empleado y porcentaje completado por equipo.",
    comingSoon: true,
  },
  {
    id: "evaluacion-desempeno",
    category: "talento",
    icon: Target,
    title: "Evaluación del Desempeño",
    description:
      "Valoraciones periódicas por competencias, fortalezas, áreas de mejora y seguimiento de objetivos.",
    comingSoon: true,
  },
  {
    id: "canal-denuncias",
    category: "talento",
    icon: Megaphone,
    title: "Canal de Denuncias (Ley 2/2023)",
    description:
      "Recepción segura y confidencial de comunicaciones con control de plazos legales y trazabilidad.",
    comingSoon: true,
  },
  {
    id: "protocolo-acoso",
    category: "talento",
    icon: Scale,
    title: "Protocolo de Acoso",
    description:
      "Gestión estructurada de expedientes, plazos de instrucción, actas y resolución documentada.",
    comingSoon: true,
  },
];

const TABS: { id: Category; label: string }[] = [
  { id: "todos", label: `Todos (${allModules.length})` },
  { id: "operativos", label: "Operativos" },
  { id: "administrativos", label: "Administrativos y Auditoría" },
  { id: "talento", label: "Talento y Cumplimiento" },
];

export default function ModulesTabs() {
  const [activeTab, setActiveTab] = useState<Category>("todos");

  const filteredModules =
    activeTab === "todos"
      ? allModules
      : allModules.filter((mod) => mod.category === activeTab);

  return (
    <section
      id="modulos"
      className="relative py-16 sm:py-24 bg-transparent overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado de la Sección */}
        <div className="text-left max-w-3xl mb-8 sm:mb-10">
          <span className="inline-block px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-xs font-bold text-[#ff4d6d] tracking-wider uppercase mb-3.5 sm:mb-4">
            Módulos
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-3">
            {allModules.length} herramientas. Una plataforma.
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Arranca hoy con el núcleo operativo de control horario, expedientes,
            firma y auditoría, y escala con nuestra hoja de ruta de Talento y
            Cumplimiento Legal.
          </p>
        </div>

        {/* Navegación de Pestañas (Tabs) */}
        <div
          role="tablist"
          aria-label="Categorías de módulos"
          className="flex items-center gap-2.5 sm:gap-3 mb-8 sm:mb-10 overflow-x-auto pb-2 scrollbar-none"
        >
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                activeTab === tab.id
                  ? "bg-[#ff4d6d] text-white shadow-accent-glow"
                  : "bg-[#1e202c]/80 text-zinc-400 hover:text-white hover:bg-[#282a3a] border border-white/[0.06]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Grid Animado de Módulos */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredModules.map((module) => {
              const Icon = module.icon;
              return (
                <motion.div
                  key={module.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.25 }}
                  className="group relative p-5 sm:p-7 rounded-2xl bg-[#1c1e28]/70 border border-zinc-800/80 hover:border-zinc-700 transition-all duration-300 backdrop-blur-md flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      {/* Icono */}
                      <div className="w-10 h-10 rounded-xl bg-[#262836] border border-zinc-700/60 flex items-center justify-center text-[#ff4d6d] group-hover:scale-105 transition-transform shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>

                      {/* Badge de disponibilidad */}
                      {module.comingSoon ? (
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                          Próximamente
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
                          Disponible
                        </span>
                      )}
                    </div>

                    {/* Título */}
                    <h3 className="text-base sm:text-lg font-bold text-white mb-2 leading-snug">
                      {module.title}
                    </h3>

                    {/* Descripción */}
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                      {module.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
