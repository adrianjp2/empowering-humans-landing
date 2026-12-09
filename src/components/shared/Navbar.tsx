"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ArrowRight, LogIn } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

const NAV_LINKS = [
  { href: "#modulos", label: "Módulos" },
  { href: "#precios", label: "Precios" },
  { href: "#quienes-somos", label: "Quiénes somos" },
  { href: "#faq", label: "FAQ" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#0d0e12]/95 backdrop-blur-md border-b border-zinc-800/80 py-3 shadow-xl"
          : "bg-[#0d0e12]/60 backdrop-blur-sm border-b border-white/5 py-3.5 sm:py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Logo - Izquierda */}
          <Link
            href="/"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
              if (window.location.hash) {
                window.history.pushState(null, "", "/");
              }
            }}
            className="flex items-center group py-0.5 cursor-pointer shrink-0"
            aria-label="Ir al inicio"
          >
            <Image
              src="/logo-dark-header.png"
              alt="Empowering Humans"
              width={200}
              height={95}
              className="h-9 sm:h-11 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
              priority
            />
          </Link>

          {/* Enlaces de Navegación y Botones - Desktop */}
          <div className="hidden lg:flex items-center gap-7">
            <nav aria-label="Navegación principal" className="flex items-center gap-6">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-zinc-300 hover:text-white transition-colors duration-200"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-3 pl-2 border-l border-zinc-800">
              <a
                href={SITE_CONFIG.appLoginUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold text-zinc-200 hover:text-white bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-700/70 transition-all duration-200"
              >
                <LogIn className="w-4 h-4 text-[#ff4d6d]" />
                <span>Acceder</span>
              </a>

              <Link
                href="#demo"
                className="px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-[#ff4d6d] hover:bg-[#e63956] transition-all duration-200 shadow-accent-glow hover:scale-[1.02] active:scale-[0.98]"
              >
                Solicitar demo
              </Link>
            </div>
          </div>

          {/* Botones Móvil / Tablet */}
          <div className="flex lg:hidden items-center gap-2.5">
            <a
              href={SITE_CONFIG.appLoginUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-zinc-200 bg-zinc-900/90 border border-zinc-800 hover:text-white transition-colors"
            >
              <LogIn className="w-3.5 h-3.5 text-[#ff4d6d]" />
              <span>Acceder</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-zinc-900/90 border border-zinc-800 text-zinc-300 hover:text-white focus-visible:outline-2 focus-visible:outline-[#ff4d6d] cursor-pointer"
              aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Menú Desplegable Móvil */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0d0e12]/98 border-b border-zinc-800 px-5 pt-4 pb-6 space-y-4 backdrop-blur-2xl">
          <nav aria-label="Navegación móvil" className="flex flex-col space-y-2.5">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-zinc-300 hover:text-white py-2 transition-colors border-b border-zinc-800/40"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="pt-2 flex flex-col gap-2.5">
            <a
              href={SITE_CONFIG.appLoginUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl text-sm font-semibold text-zinc-100 bg-zinc-900 border border-zinc-700 hover:bg-zinc-800 transition-colors"
            >
              <LogIn className="w-4 h-4 text-[#ff4d6d]" />
              <span>Acceder a la plataforma</span>
            </a>
            <Link
              href="#demo"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl text-sm font-semibold text-white bg-[#ff4d6d] hover:bg-[#e63956] transition-colors shadow-accent-glow"
            >
              <span>Solicitar demostración</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
