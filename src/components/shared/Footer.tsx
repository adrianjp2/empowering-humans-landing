"use client";

import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MessageCircle, LogIn } from "lucide-react";
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/site-config";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#0a0b0f] border-t border-zinc-900/80 py-10 sm:py-14 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-zinc-900">
          {/* Marca */}
          <div className="md:col-span-5 space-y-3">
            <Link
              href="/"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
                if (window.location.hash) {
                  window.history.pushState(null, "", "/");
                }
              }}
              className="inline-flex items-center group py-0.5 cursor-pointer"
              aria-label="Ir al inicio"
            >
              <Image
                src="/logo-dark-header.png"
                alt="Empowering Humans"
                width={180}
                height={85}
                className="h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
              />
            </Link>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-sm">
              Software SaaS de Recursos Humanos y control horario diseñado para
              empresas en España.
            </p>
          </div>

          {/* Enlaces rápidos */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-300">
              Plataforma
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-zinc-400">
              <li>
                <Link href="#modulos" className="hover:text-white transition-colors">
                  Módulos
                </Link>
              </li>
              <li>
                <Link href="#precios" className="hover:text-white transition-colors">
                  Planes y precios
                </Link>
              </li>
              <li>
                <Link href="#quienes-somos" className="hover:text-white transition-colors">
                  Quiénes somos
                </Link>
              </li>
              <li>
                <Link href="#faq" className="hover:text-white transition-colors">
                  Preguntas frecuentes
                </Link>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.appLoginUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#ff4d6d] hover:text-rose-300 font-semibold transition-colors"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  Acceder a la app
                </a>
              </li>
            </ul>
          </div>

          {/* Contacto visible */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-300">
              Contacto directo
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-400">
              <li>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#ff4d6d]" />
                  <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-emerald-400 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>WhatsApp: {SITE_CONFIG.contact.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-sky-400" />
                  <span>{SITE_CONFIG.contact.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Fila inferior: Copyright y Enlaces Legales */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-[11px] sm:text-xs text-zinc-500">
            © {currentYear} {SITE_CONFIG.brandName}. Todos los derechos
            reservados.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-[11px] sm:text-xs text-zinc-400">
            <Link
              href="/aviso-legal"
              className="hover:text-white transition-colors duration-200 py-1"
            >
              Aviso Legal
            </Link>
            <Link
              href="/privacidad"
              className="hover:text-white transition-colors duration-200 py-1"
            >
              Política de Privacidad
            </Link>
            <Link
              href="/cookies"
              className="hover:text-white transition-colors duration-200 py-1"
            >
              Política de Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
