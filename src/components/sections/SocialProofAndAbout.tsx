"use client";

import { motion } from "framer-motion";
import { Heart, Users, ShieldCheck, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export default function SocialProofAndAbout() {
  const { eyebrow, title, paragraphs, closingQuote } = SITE_CONFIG.aboutStory;

  return (
    <section
      id="quienes-somos"
      className="relative py-16 sm:py-24 bg-transparent overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl bg-[#161824]/80 border border-white/[0.08] p-6 sm:p-10 lg:p-14 backdrop-blur-xl shadow-2xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Historia oficial de Empowering Humans */}
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-xs font-bold text-[#ff4d6d] tracking-wider uppercase">
                {eyebrow}
              </span>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
                {title}
              </h2>

              <div className="space-y-3.5 text-sm sm:text-base text-zinc-300 leading-relaxed pt-1">
                {paragraphs.map((paragraph, idx) => (
                  <p key={idx} className={idx === 0 ? "text-zinc-200 font-medium" : "text-zinc-300"}>
                    {paragraph}
                  </p>
                ))}
              </div>

              <blockquote className="mt-6 pl-4 border-l-2 border-[#ff4d6d] py-1">
                <p className="text-sm sm:text-base font-semibold text-white italic leading-relaxed">
                  “{closingQuote}”
                </p>
              </blockquote>
            </div>

            {/* Pilares del propósito */}
            <div className="lg:col-span-5 grid grid-cols-1 gap-4 lg:pt-8">
              {[
                {
                  icon: Heart,
                  title: "Valor humano en cada proceso",
                  text: "Buscamos el equilibrio entre las necesidades operativas de la organización y el bienestar de las personas que la hacen crecer.",
                },
                {
                  icon: Users,
                  title: "Cercanía y acompañamiento real",
                  text: "Un proyecto nacido con ilusión y compromiso para acompañar a cada empresa en su día a día, sin frialdad ni complejidad innecesaria.",
                },
                {
                  icon: ShieldCheck,
                  title: "Diseñado para el entorno español",
                  text: "Unificamos fichajes, expedientes y documentación laboral respetando la normativa vigente y simplificando la gestión.",
                },
                {
                  icon: Sparkles,
                  title: "Simplificar para avanzar",
                  text: "Menos tiempo en tareas administrativas dispersas y más espacio para cuidar de los equipos y del futuro de la empresa.",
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
        </motion.div>
      </div>
    </section>
  );
}
