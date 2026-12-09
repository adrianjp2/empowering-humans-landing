"use client";

import { motion } from "framer-motion";
import { Building2, Quote, Users, Award, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export default function SocialProofAndAbout() {
  return (
    <section
      id="quienes-somos"
      className="relative py-16 sm:py-24 bg-transparent overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24">
        {/* 1. Bloque de Confianza: Logos de Empresas */}
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-6">
            Empresas que confían en nuestra tecnología
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {SITE_CONFIG.clientLogos.map((client) => (
              <div
                key={client.name}
                className="px-4 py-4 rounded-2xl bg-[#161824]/70 border border-white/[0.07] flex flex-col items-center justify-center gap-1 hover:border-white/[0.15] transition-colors"
              >
                <div className="flex items-center gap-2 text-zinc-200 font-bold text-sm">
                  <Building2 className="w-4 h-4 text-[#ff4d6d] shrink-0" />
                  <span>{client.name}</span>
                </div>
                <span className="text-[11px] text-zinc-500">{client.sector}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Testimonios y Casos de Éxito */}
        <div>
          <div className="text-left max-w-3xl mb-8 sm:mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-xs font-bold text-[#ff4d6d] tracking-wider uppercase mb-3.5">
              Casos reales
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Equipos de RR.HH. que ya han dejado atrás el Excel.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SITE_CONFIG.testimonials.map((item, idx) => (
              <motion.blockquote
                key={item.author}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="p-6 sm:p-8 rounded-3xl bg-[#1a1c26]/70 border border-white/[0.08] backdrop-blur-xl shadow-2xl flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <Quote className="w-7 h-7 text-[#ff4d6d]/80" />
                  <p className="text-sm sm:text-base text-zinc-200 leading-relaxed">
                    “{item.quote}”
                  </p>
                </div>

                <footer className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-white">{item.author}</p>
                    <p className="text-xs text-zinc-400">
                      {item.role} · {item.company}
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
                    {item.metric}
                  </span>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>

        {/* 3. Sección Quiénes Somos */}
        <div className="rounded-3xl bg-[#161824]/80 border border-white/[0.08] p-6 sm:p-10 lg:p-14 backdrop-blur-xl shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-xs font-bold text-[#ff4d6d] tracking-wider uppercase">
                Quiénes somos
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Tecnología creada junto a especialistas en gestión de personas en España.
              </h2>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                En <strong>Empowering Humans</strong> nacimos con un objetivo
                claro: ayudar a las empresas españolas a profesionalizar su
                departamento de Recursos Humanos sin herramientas sobredimensionadas
                ni implantaciones eternas.
              </p>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                Combinamos conocimiento directo de la normativa laboral española
                (registro de jornada, convenios, contratos SEPE y RGPD) con una
                interfaz clara pensada tanto para dirección de RR.HH. como para el
                día a día de cada empleado.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 gap-4">
              {[
                {
                  icon: ShieldCheck,
                  title: "Enfoque 100% mercado español",
                  text: "Adaptado desde el diseño a la legislación laboral, convenios y criterios de Inspección de Trabajo.",
                },
                {
                  icon: Users,
                  title: "Acompañamiento cercano",
                  text: "Soporte directo en español durante la implantación, migración inicial y uso diario.",
                },
                {
                  icon: Award,
                  title: "Evolución continua",
                  text: "Hoja de ruta activa hacia Talento, Formación, Evaluación y Cumplimiento Normativo.",
                },
              ].map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="p-4 rounded-2xl bg-[#1e202e]/80 border border-white/[0.07] flex items-start gap-3.5"
                  >
                    <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/25 flex items-center justify-center text-[#ff4d6d] shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white mb-1">
                        {pillar.title}
                      </h3>
                      <p className="text-xs text-zinc-400 leading-relaxed">
                        {pillar.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
