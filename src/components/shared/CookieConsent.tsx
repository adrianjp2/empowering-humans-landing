"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Cookie, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    // Comprobar si ya existe consentimiento registrado
    const consent = localStorage.getItem("eh_cookie_consent");
    if (!consent) {
      // Pequeño delay de 800ms para no interferir con la carga inicial de la página
      const timer = setTimeout(() => setShowBanner(true), 800);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem("eh_cookie_consent", "all");
    setShowBanner(false);
  };

  const handleRejectNonEssential = () => {
    localStorage.setItem("eh_cookie_consent", "necessary_only");
    setShowBanner(false);
  };

  return (
    <AnimatePresence>
      {showBanner && (
        <motion.aside
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.3 }}
          aria-label="Gestión de consentimiento de cookies"
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-50 bg-[#161824]/95 border border-white/10 rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-2xl backdrop-blur-2xl text-left"
        >
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#ff4d6d]/15 border border-[#ff4d6d]/30 text-[#ff4d6d] flex items-center justify-center flex-shrink-0 mt-0.5">
              <Cookie className="w-4 h-4" />
            </div>

            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white tracking-tight">
                  Control de privacidad y cookies
                </h3>
                <button
                  onClick={handleRejectNonEssential}
                  className="text-zinc-500 hover:text-white transition-colors p-1"
                  aria-label="Cerrar y mantener solo necesarias"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                Utilizamos cookies técnicas necesarias para el funcionamiento del sitio y analíticas para optimizar tu experiencia, siempre conforme a la directiva de la AEPD y el RGPD. Puedes consultar nuestra{" "}
                <Link
                  href="/cookies"
                  className="text-white underline hover:text-[#ff4d6d] font-medium"
                >
                  Política de Cookies
                </Link>.
              </p>

              <div className="mt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <button
                  onClick={handleAcceptAll}
                  className="flex-1 py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-[#ff4d6d] hover:bg-[#e63956] transition-colors text-center cursor-pointer shadow-accent-glow-sm"
                >
                  Aceptar todas
                </button>
                <button
                  onClick={handleRejectNonEssential}
                  className="flex-1 py-2.5 px-4 rounded-xl text-xs font-semibold text-zinc-300 hover:text-white bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-700/60 transition-colors text-center cursor-pointer"
                >
                  Solo necesarias
                </button>
              </div>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
