import { ChevronDown } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export default function FAQ() {
  return (
    <section
      id="faq"
      className="relative py-16 sm:py-24 bg-transparent overflow-hidden"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-left sm:text-center mb-10 sm:mb-14">
          <span className="inline-block px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-xs font-bold text-[#ff4d6d] tracking-wider uppercase mb-3.5">
            Preguntas Frecuentes
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-3">
            Resolvemos tus dudas antes de empezar.
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Precios, tiempos de implantación, migración desde Excel y condiciones
            del servicio explicados con total transparencia.
          </p>
        </div>

        <div className="space-y-3.5">
          {SITE_CONFIG.faqs.map((faq, index) => (
            <details
              key={faq.question}
              name="empowering-faq"
              open={index === 0}
              className="group rounded-2xl bg-[#1a1c26]/75 border border-white/[0.08] open:border-[#ff4d6d]/40 backdrop-blur-xl transition-colors"
            >
              <summary className="flex items-center justify-between gap-4 p-5 sm:p-6 cursor-pointer list-none text-left font-semibold text-sm sm:text-base text-white select-none [&::-webkit-details-marker]:hidden">
                <span>{faq.question}</span>
                <ChevronDown className="w-5 h-5 text-zinc-400 group-open:text-[#ff4d6d] group-open:rotate-180 transition-transform duration-200 shrink-0" />
              </summary>
              <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0 text-xs sm:text-sm text-zinc-400 leading-relaxed border-t border-white/[0.05]">
                <p className="pt-4">{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
