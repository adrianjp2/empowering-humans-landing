"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Clock,
  FileSignature,
  ShieldCheck,
  Building2,
  CheckCircle2,
  Users,
  Activity,
} from "lucide-react";

type PreviewTab = "rrhh" | "empleado" | "superadmin";

const PREVIEW_TABS: { id: PreviewTab; label: string; badge: string }[] = [
  { id: "rrhh", label: "Admin RR.HH.", badge: "Control horario y ficha" },
  { id: "empleado", label: "Portal Empleado", badge: "Fichaje y firma" },
  { id: "superadmin", label: "Superadmin", badge: "Multiempresa" },
];

export default function Hero() {
  const [activePreview, setActivePreview] = useState<PreviewTab>("rrhh");

  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Columna Izquierda: Texto y CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-6 flex flex-col items-start text-left"
          >
            {/* Badge Superior */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#29171e]/90 border border-[#ff4d6d]/30 text-xs font-medium text-[#ff4d6d] mb-5 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#ff4d6d] animate-pulse shrink-0" />
              <span>Plataforma SaaS de RR.HH. para España</span>
            </div>

            {/* Título Principal (copy claro y respaldable) */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-black tracking-tight text-white leading-[1.12] mb-5">
              Control horario, expedientes y firma digital{" "}
              <span className="text-[#ff4d6d]">en una sola plataforma.</span>
            </h1>

            {/* Párrafo Descriptivo */}
            <p className="text-sm sm:text-base lg:text-lg text-zinc-400 leading-relaxed mb-7 max-w-xl font-normal">
              Centraliza fichajes inmutables, turnos, fichas de empleados y
              documentación firmada con trazabilidad de auditoría. Diseñado para
              cumplir la normativa laboral española sin hojas de cálculo.
            </p>

            {/* Botones de Acción */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto mb-6">
              <Link
                href="#demo"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 sm:py-4 rounded-2xl text-sm sm:text-base font-bold text-white bg-[#ff4d6d] hover:bg-[#e63956] transition-all duration-200 shadow-[0_0_30px_rgba(255,77,109,0.5)] hover:shadow-[0_0_40px_rgba(255,77,109,0.7)] hover:scale-[1.02] active:scale-[0.98]"
              >
                Solicitar demostración →
              </Link>
              <Link
                href="#precios"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 sm:py-4 rounded-2xl text-sm sm:text-base font-semibold text-white bg-[#26242c]/90 hover:bg-[#312f38] border border-zinc-700/50 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] backdrop-blur-md text-center"
              >
                Ver planes y precios
              </Link>
            </div>

            {/* Puntos clave rápidos */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                Registro de jornada (Criterio 101/2019)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                Conservación 4 años y RGPD
              </span>
            </div>
          </motion.div>

          {/* Columna Derecha: Vista Previa Realista de los 3 Perfiles de la Plataforma */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-6 relative w-full"
          >
            <div className="absolute -inset-2 bg-gradient-to-r from-[#ff4d6d]/18 via-indigo-500/12 to-blue-900/25 rounded-3xl blur-3xl opacity-80 pointer-events-none" />

            <div
              className="relative rounded-2xl sm:rounded-[28px] bg-[#13151f]/90 border border-white/10 shadow-2xl overflow-hidden backdrop-blur-2xl"
              style={{
                boxShadow:
                  "-10px 15px 40px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.12)",
              }}
            >
              {/* Barra superior estilo navegador con selector de perfil real */}
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3 bg-[#0e1018]/90 border-b border-white/[0.08]">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                  <span className="ml-2 text-[11px] font-mono text-zinc-500 hidden sm:inline">
                    app.empoweringhumans.es
                  </span>
                </div>

                {/* Selector de vistas reales */}
                <div className="flex items-center gap-1 bg-zinc-900/90 p-1 rounded-xl border border-zinc-800">
                  {PREVIEW_TABS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActivePreview(tab.id)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                        activePreview === tab.id
                          ? "bg-[#ff4d6d] text-white shadow-sm"
                          : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Contenido de la vista previa según el perfil */}
              <div className="p-4 sm:p-6 space-y-4">
                {activePreview === "rrhh" && (
                  <>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold">
                          Panel Admin RR.HH. · MCI Finance S.L.
                        </p>
                        <h2 className="text-sm sm:text-base font-bold text-white">
                          Control horario y auditoría del día
                        </h2>
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                        Tope anual: 1.800 h
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                      <div className="p-3 rounded-xl bg-[#1b1e2c]/80 border border-white/[0.06]">
                        <span className="text-[10px] text-zinc-400 uppercase font-semibold block">
                          Plantilla activa
                        </span>
                        <span className="text-xl sm:text-2xl font-extrabold text-white">
                          102
                        </span>
                      </div>
                      <div className="p-3 rounded-xl bg-[#1b1e2c]/80 border border-white/[0.06]">
                        <span className="text-[10px] text-zinc-400 uppercase font-semibold block">
                          En jornada hoy
                        </span>
                        <span className="text-xl sm:text-2xl font-extrabold text-emerald-400">
                          94
                        </span>
                      </div>
                      <div className="p-3 rounded-xl bg-[#1b1e2c]/80 border border-white/[0.06]">
                        <span className="text-[10px] text-zinc-400 uppercase font-semibold block">
                          Correcciones
                        </span>
                        <span className="text-xl sm:text-2xl font-extrabold text-[#ff4d6d]">
                          3
                        </span>
                      </div>
                    </div>

                    <div className="rounded-xl bg-[#181a26]/90 border border-white/[0.07] p-3.5 sm:p-4 space-y-2.5">
                      <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-zinc-400 pb-2 border-b border-white/[0.06]">
                        <span>Empleado · Sede</span>
                        <span>Última marca</span>
                        <span>Estado</span>
                      </div>
                      {[
                        {
                          name: "Ana García",
                          site: "Madrid Centro",
                          mark: "08:58 · Entrada",
                          status: "Inmutable",
                          ok: true,
                        },
                        {
                          name: "Carlos Ruiz",
                          site: "Barcelona",
                          mark: "11:15 · Pausa",
                          status: "En pausa",
                          ok: true,
                        },
                        {
                          name: "Laura Méndez",
                          site: "Valencia",
                          mark: "Solicitud 09:05",
                          status: "Por revisar",
                          ok: false,
                        },
                      ].map((row) => (
                        <div
                          key={row.name}
                          className="flex items-center justify-between text-xs py-1 gap-2"
                        >
                          <div className="min-w-0">
                            <p className="font-semibold text-zinc-100 truncate">
                              {row.name}
                            </p>
                            <p className="text-[10px] text-zinc-500">{row.site}</p>
                          </div>
                          <span className="text-[11px] font-mono text-zinc-300 shrink-0">
                            {row.mark}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold shrink-0 border ${
                              row.ok
                                ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                                : "bg-rose-500/15 text-[#ff4d6d] border-rose-500/30"
                            }`}
                          >
                            {row.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {activePreview === "empleado" && (
                  <>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold">
                          Portal del Empleado · Web y Móvil
                        </p>
                        <h2 className="text-sm sm:text-base font-bold text-white">
                          Fichaje diario y documentos para firmar
                        </h2>
                      </div>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                        <Clock className="w-3 h-3" /> En turno (TM)
                      </span>
                    </div>

                    <div className="p-4 rounded-xl bg-[#1b1e2c]/90 border border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-zinc-400 font-semibold">
                          Jornada en curso
                        </span>
                        <p className="text-2xl font-mono font-extrabold text-white">
                          05:42:18
                        </p>
                        <p className="text-[11px] text-zinc-400">
                          Entrada registrada a las 09:00 · IP trazada
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <span className="px-3 py-2 rounded-xl bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-semibold">
                          Iniciar pausa
                        </span>
                        <span className="px-3 py-2 rounded-xl bg-[#ff4d6d] text-white text-xs font-semibold">
                          Fichar salida
                        </span>
                      </div>
                    </div>

                    <div className="rounded-xl bg-[#181a26]/90 border border-white/[0.07] p-3.5 space-y-2.5">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                        <FileSignature className="w-3.5 h-3.5 text-[#ff4d6d]" />
                        Mis documentos y firmas
                      </p>
                      <div className="flex items-center justify-between text-xs py-1.5 border-b border-white/[0.06]">
                        <span className="text-zinc-200 font-medium">
                          Anexo teletrabajo 2026.pdf
                        </span>
                        <span className="px-2 py-0.5 rounded bg-rose-500/15 text-[#ff4d6d] border border-rose-500/30 text-[10px] font-bold">
                          Pendiente de firma
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs py-1.5">
                        <span className="text-zinc-200 font-medium">
                          Política de desconexión digital.pdf
                        </span>
                        <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold">
                          Firmado
                        </span>
                      </div>
                    </div>
                  </>
                )}

                {activePreview === "superadmin" && (
                  <>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold">
                          Panel Superadmin · Multi-tenant
                        </p>
                        <h2 className="text-sm sm:text-base font-bold text-white">
                          Empresas cliente y trazabilidad global
                        </h2>
                      </div>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold bg-sky-500/15 text-sky-300 border border-sky-500/30">
                        <ShieldCheck className="w-3 h-3" /> Aislamiento por tenant
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 rounded-xl bg-[#1b1e2c]/80 border border-white/[0.06] flex items-center gap-3">
                        <Building2 className="w-5 h-5 text-[#ff4d6d] shrink-0" />
                        <div>
                          <span className="text-[10px] text-zinc-400 uppercase font-semibold block">
                            Empresas activas
                          </span>
                          <span className="text-lg font-extrabold text-white">18</span>
                        </div>
                      </div>
                      <div className="p-3 rounded-xl bg-[#1b1e2c]/80 border border-white/[0.06] flex items-center gap-3">
                        <Users className="w-5 h-5 text-emerald-400 shrink-0" />
                        <div>
                          <span className="text-[10px] text-zinc-400 uppercase font-semibold block">
                            Empleados gestionados
                          </span>
                          <span className="text-lg font-extrabold text-white">1.240</span>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-xl bg-[#181a26]/90 border border-white/[0.07] p-3.5 space-y-2">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                        <Activity className="w-3.5 h-3.5 text-[#ff4d6d]" />
                        Empresas recientes
                      </p>
                      {[
                        { company: "MCI Finance S.L.", plan: "Enterprise", emp: "102 emp.", state: "Activa" },
                        { company: "Grupo Meridiano S.A.", plan: "Pro", emp: "84 emp.", state: "Activa" },
                        { company: "Norte Salud S.L.", plan: "Starter", emp: "32 emp.", state: "Prueba" },
                      ].map((t) => (
                        <div key={t.company} className="flex items-center justify-between text-xs py-1">
                          <span className="font-semibold text-zinc-100">{t.company}</span>
                          <span className="text-[11px] text-zinc-400">{t.plan} · {t.emp}</span>
                          <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold">
                            {t.state}
                          </span>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                <div className="pt-1 flex items-center justify-between text-[11px] text-zinc-500 border-t border-white/[0.06]">
                  <span>Vista interactiva de los perfiles reales de la plataforma</span>
                  <span className="text-zinc-400 font-medium">Datos de demostración</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
