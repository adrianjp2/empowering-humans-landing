import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Cookie, ShieldCheck } from "lucide-react";
import Footer from "@/components/shared/Footer";

export const metadata = {
  title: "Política de Cookies - Empowering Humans",
  description: "Información sobre el uso y gestión de cookies en el sitio web de Empowering Humans.",
};

export default function CookiesPolicyPage() {
  return (
    <div className="min-h-screen bg-[#0a0b0f] text-zinc-300 flex flex-col selection:bg-[#ff4d6d] selection:text-white">
      
      {/* Header Superior */}
      <header className="border-b border-zinc-800/80 bg-[#0d0e12]/90 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center group">
            <Image
              src="/logo-dark-header.png"
              alt="Empowering Humans"
              width={160}
              height={75}
              className="h-8 sm:h-9 w-auto object-contain transition-transform group-hover:scale-[1.02]"
            />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver a la web</span>
          </Link>
        </div>
      </header>

      {/* Contenido Principal */}
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        
        <div className="mb-10 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs font-semibold text-amber-400 mb-4">
            <Cookie className="w-3.5 h-3.5" />
            <span>Guía de Cookies de la AEPD y Directiva ePrivacy</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-3">
            Política de Cookies
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400">
            Última actualización: Agosto de 2026
          </p>
        </div>

        <div className="space-y-8 text-sm sm:text-base leading-relaxed bg-[#141620]/60 border border-zinc-800/80 rounded-2xl sm:rounded-3xl p-6 sm:p-10 backdrop-blur-xl">
          
          {/* 1. ¿Qué son las cookies? */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <span className="text-[#ff4d6d]">1.</span> ¿Qué son las cookies?
            </h2>
            <p>
              Una cookie es un pequeño archivo de texto que los sitios web almacenan en su navegador o dispositivo durante su navegación. Las cookies permiten que el sitio web reconozca su dispositivo, recuerde sus preferencias de navegación y mejore la funcionalidad y velocidad de uso del servicio.
            </p>
          </section>

          {/* 2. Tipos de cookies utilizadas */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <span className="text-[#ff4d6d]">2.</span> Tipos de cookies que podemos utilizar
            </h2>
            <div className="space-y-3 text-zinc-400">
              <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800">
                <h3 className="font-bold text-white text-sm mb-1">
                  1. Cookies técnicas y estrictamente necesarias (Exentas de consentimiento)
                </h3>
                <p className="text-xs sm:text-sm">
                  Son indispensables para el funcionamiento correcto y seguro del sitio web, tales como la gestión de la sesión, la navegación segura o el almacenamiento del propio estado del consentimiento de cookies.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800">
                <h3 className="font-bold text-white text-sm mb-1">
                  2. Cookies analíticas y de medición (Requieren consentimiento previo)
                </h3>
                <p className="text-xs sm:text-sm">
                  Permiten cuantificar el número de usuarios y realizar la medición y análisis estadístico de la utilización que hacen los usuarios de la web, con el fin de optimizar el rendimiento y la experiencia de usuario. Solo se activan si el usuario las autoriza expresamente.
                </p>
              </div>
            </div>
          </section>

          {/* 3. Tabla informativa de Cookies */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <span className="text-[#ff4d6d]">3.</span> Detalle de cookies utilizadas en este sitio
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-zinc-800 text-zinc-400 uppercase tracking-wider font-semibold">
                    <th className="py-2.5 px-3">Cookie / Clave</th>
                    <th className="py-2.5 px-3">Tipo</th>
                    <th className="py-2.5 px-3">Finalidad</th>
                    <th className="py-2.5 px-3">Duración</th>
                    <th className="py-2.5 px-3">Gestión</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/60 text-zinc-300">
                  <tr>
                    <td className="py-2.5 px-3 font-mono text-[#ff4d6d]">eh_cookie_consent</td>
                    <td className="py-2.5 px-3">Técnica / Necesaria</td>
                    <td className="py-2.5 px-3">Almacena la preferencia del usuario sobre el consentimiento de cookies.</td>
                    <td className="py-2.5 px-3">12 meses</td>
                    <td className="py-2.5 px-3">Propia</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-mono text-zinc-400">__next_session</td>
                    <td className="py-2.5 px-3">Técnica</td>
                    <td className="py-2.5 px-3">Gestión de sesión técnica y optimización de carga del framework.</td>
                    <td className="py-2.5 px-3">Sesión</td>
                    <td className="py-2.5 px-3">Propia</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 4. Cómo configurar o revocar el consentimiento */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <span className="text-[#ff4d6d]">4.</span> ¿Cómo modificar o revocar su consentimiento?
            </h2>
            <p>
              Usted puede en cualquier momento aceptar o rechazar el uso de cookies no esenciales mediante el banner de cookies disponible en este sitio web. Asimismo, puede configurar su navegador para bloquear o eliminar las cookies instaladas:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-zinc-400">
              <li><strong className="text-zinc-200">Google Chrome:</strong> Configuración &gt; Privacidad y seguridad &gt; Cookies y otros datos de sitios.</li>
              <li><strong className="text-zinc-200">Mozilla Firefox:</strong> Opciones &gt; Privacidad &amp; Seguridad &gt; Cookies y datos del sitio.</li>
              <li><strong className="text-zinc-200">Apple Safari:</strong> Preferencias &gt; Privacidad &gt; Bloquear todas las cookies.</li>
              <li><strong className="text-zinc-200">Microsoft Edge:</strong> Configuración &gt; Permisos del sitio &gt; Cookies y datos del sitio.</li>
            </ul>
          </section>

          {/* 5. Contacto */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <span className="text-[#ff4d6d]">5.</span> Dudas y consultas
            </h2>
            <p>
              Si tiene cualquier duda acerca de nuestra Política de Cookies, puede ponerse en contacto con nosotros a través de:{" "}
              <a href="mailto:empoweringhumans2026@gmail.com" className="text-[#ff4d6d] font-semibold hover:underline">
                empoweringhumans2026@gmail.com
              </a>.
            </p>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}
