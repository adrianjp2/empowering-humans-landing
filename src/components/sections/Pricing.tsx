"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, ArrowRight, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export default function Pricing() {
  return (
    <section
      id="precios"
      className="relative py-16 sm:py-24 bg-transparent overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado */}
        <div className="text-left sm:text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <span className="inline-block px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-xs font-bold text-[#ff4d6d] tracking-wider uppercase mb-3.5 sm:mb-4">
            Planes y Precios
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
            Planes flexibles que crecen con tu plantilla.
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Sin costes ocultos ni permanencias forzosas. Elige el plan que mejor
            encaje con el tamaño de tu empresa o pídenos un presupuesto a medida.
          </p>
        </div>

        {/* Grid de 3 planes */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {SITE_CONFIG.pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className={`relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between backdrop-blur-xl transition-all duration-300 ${
                plan.highlighted
                  ? "bg-gradient-to-b from-[#251722]/90 via-[#1a1c28]/90 to-[#141620]/95 border-2 border-[#ff4d6d]/70 shadow-[0_0_50px_rgba(255,77,109,0.18)]"
                  : "bg-[#1a1c26]/65 border border-white/[0.08] hover:border-white/[0.16] shadow-2xl"
              }`}
            >
              <div>
                {/* Cabecera del plan */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    {plan.name}
                  </h3>
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                      plan.highlighted
                        ? "bg-[#ff4d6d] text-white"
                        : "bg-zinc-800/90 text-zinc-300 border border-zinc-700"
                    }`}
                  >
                    {plan.highlighted && <Sparkles className="w-3 h-3" />}
                    {plan.badge}
                  </span>
                </div>

                {/* Precio */}
                <div className="mb-4 pb-5 border-b border-white/[0.08]">
                  <div className="flex items-baseline gap-1.5 flex-wrap">
                    <span className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                      {plan.priceLabel}
                    </span>
                    <span className="text-xs sm:text-sm text-zinc-400">
                      {plan.priceSuffix}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-[#ff4d6d] mt-2">
                    {plan.employeeLimit}
                  </p>
                </div>

                {/* Descripción */}
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-6">
                  {plan.description}
                </p>

                {/* Características */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-200"
                    >
                      <span className="mt-0.5 w-4 h-4 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5 text-emerald-400" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Botón CTA */}
              <Link
                href="#demo"
                className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl text-sm font-bold transition-all duration-200 ${
                  plan.highlighted
                    ? "bg-[#ff4d6d] hover:bg-[#e63956] text-white shadow-accent-glow hover:scale-[1.01]"
                    : "bg-zinc-900/90 hover:bg-zinc-800 text-white border border-zinc-700/80"
                }`}
              >
                <span>{plan.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-xs text-zinc-500 mt-8">
          Precios orientativos sin IVA. Descuentos disponibles por contratación
          anual y volumen de empleados.
        </p>
      </div>
    </section>
  );
}
