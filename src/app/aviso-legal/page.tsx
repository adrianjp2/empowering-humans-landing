import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import Footer from "@/components/shared/Footer";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata = {
  title: "Aviso Legal - Empowering Humans",
  description: "Aviso legal e información corporativa de la plataforma SaaS Empowering Humans.",
};

export default function LegalNoticePage() {
  return (
    <div className="min-h-screen bg-[#0a0b0f] text-zinc-300 flex flex-col selection:bg-[#ff4d6d] selection:text-white">

      {/* Header Superior Simplificado */}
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

      {/* Contenido Legal */}
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16">

        <div className="mb-10 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-xs font-semibold text-[#ff4d6d] mb-4">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>LSSI-CE y Normativa Española</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-3">
            Aviso Legal
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400">
            Última actualización: Agosto de 2026
          </p>
        </div>

        <div className="space-y-8 text-sm sm:text-base leading-relaxed bg-[#141620]/60 border border-zinc-800/80 rounded-2xl sm:rounded-3xl p-6 sm:p-10 backdrop-blur-xl">

          {/* 1. Datos Identificativos */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <span className="text-[#ff4d6d]">1.</span> Datos identificativos del titular
            </h2>
            <p>
              En cumplimiento del artículo 10 de la <strong>Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE)</strong>, se informa a los usuarios de los datos identificativos del responsable del sitio web:
            </p>
            <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800 space-y-2 text-xs sm:text-sm text-zinc-300">
              <p><strong className="text-white">Denominación social / Titular:</strong> {SITE_CONFIG.legal.companyLegalName}</p>
              <p><strong className="text-white">NIF / CIF:</strong> {SITE_CONFIG.legal.cif}</p>
              <p><strong className="text-white">Domicilio social y fiscal:</strong> {SITE_CONFIG.legal.address}</p>
              <p><strong className="text-white">Datos registrales:</strong> {SITE_CONFIG.legal.registry}</p>
              <p><strong className="text-white">Correo electrónico de contacto:</strong> <a href={`mailto:${SITE_CONFIG.legal.contactEmail}`} className="text-[#ff4d6d] hover:underline">{SITE_CONFIG.legal.contactEmail}</a></p>
              <p><strong className="text-white">Teléfono de contacto:</strong> <a href={SITE_CONFIG.contact.phoneHref} className="text-[#ff4d6d] hover:underline">{SITE_CONFIG.contact.phoneDisplay}</a></p>
              <p><strong className="text-white">Actividad:</strong> Desarrollo y prestación de software SaaS de gestión de Recursos Humanos, control horario, expedientes y firma documental.</p>
            </div>
            <p className="text-xs text-zinc-400 italic">
              Nota: Los datos societarios, fiscales, registrales y el dominio definitivo se completarán en este apartado una vez formalizada la constitución de la sociedad.
            </p>
          </section>

          {/* 2. Objeto y Ámbito de Aplicación */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <span className="text-[#ff4d6d]">2.</span> Objeto y ámbito de aplicación
            </h2>
            <p>
              El presente Aviso Legal regula el acceso, navegación y uso del sitio web accesible a través de este dominio. La utilización del sitio web atribuye la condición de <strong>Usuario</strong> e implica la aceptación plena de todas las disposiciones incluidas en este Aviso Legal, así como en la <Link href="/privacidad" className="text-[#ff4d6d] hover:underline">Política de Privacidad</Link> y la <Link href="/cookies" className="text-[#ff4d6d] hover:underline">Política de Cookies</Link>.
            </p>
          </section>

          {/* 3. Condiciones de Uso */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <span className="text-[#ff4d6d]">3.</span> Condiciones generales de uso
            </h2>
            <p>
              El Usuario se compromete a hacer un uso adecuado y lícito de los contenidos y servicios ofrecidos en el sitio web y a no emplearlos para:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-zinc-400">
              <li>Incurrir en actividades ilícitas, ilegales o contrarias a la buena fe y al orden público.</li>
              <li>Difundir contenidos que atenten contra los derechos humanos o la legislación vigente en España y la Unión Europea.</li>
              <li>Provocar daños en los sistemas físicos y lógicos de <strong>Empowering Humans</strong>, de sus proveedores o de terceras personas.</li>
              <li>Intentar acceder, manipular o utilizar las cuentas de correo electrónico o datos de otros usuarios sin autorización.</li>
            </ul>
          </section>

          {/* 4. Propiedad Intelectual e Industrial */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <span className="text-[#ff4d6d]">4.</span> Propiedad intelectual e industrial
            </h2>
            <p>
              Todos los contenidos del sitio web (incluyendo textos, marcas, logotipos, código fuente, diseño gráfico, esquemas de interfaz y software) son titularidad de <strong>Empowering Humans</strong> o de terceros que han autorizado su uso, estando protegidos por la legislación española e internacional sobre propiedad intelectual e industrial. Queda prohibida su reproducción, distribución o comunicación pública sin autorización expresa y por escrito.
            </p>
          </section>

          {/* 5. Exclusión de Responsabilidad */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <span className="text-[#ff4d6d]">5.</span> Exclusión de garantías y responsabilidad
            </h2>
            <p>
              <strong>Empowering Humans</strong> no se hace responsable, en ningún caso, de los daños y perjuicios de cualquier naturaleza que pudieran ocasionar: errores u omisiones en los contenidos, falta de disponibilidad del portal o la transmisión de virus o programas maliciosos, a pesar de haber adoptado todas las medidas tecnológicas necesarias para evitarlo.
            </p>
          </section>
          {/* 6. Enlaces a Terceros */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <span className="text-[#ff4d6d]">6.</span> Enlaces a terceros
            </h2>
            <p>
              En caso de que en el sitio web se dispusiesen enlaces o hipervínculos hacía otros sitios de Internet, <strong>Empowering Humans</strong> no ejercerá ningún tipo de control sobre dichos sitios y contenidos, no asumiendo responsabilidad alguna por los mismos.
            </p>
          </section>

          {/* 7. Legislación Aplicable y Jurisdicción */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <span className="text-[#ff4d6d]">7.</span> Legislación aplicable y jurisdicción
            </h2>
            <p>
              Para la resolución de todas las controversias o cuestiones relacionadas con el presente sitio web o de las actividades en él desarrolladas, será de aplicación la <strong>legislación española</strong>, a la que se someten expresamente las partes, siendo competentes para la resolución de todos los conflictos derivados o relacionados con su uso los Juzgados y Tribunales competentes conforme a la normativa de consumidores o procesal civil aplicable.
            </p>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}
