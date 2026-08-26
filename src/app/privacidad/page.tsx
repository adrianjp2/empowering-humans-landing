import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Lock, ShieldCheck } from "lucide-react";
import Footer from "@/components/shared/Footer";

export const metadata = {
  title: "Política de Privacidad y RGPD - Empowering Humans",
  description: "Política de Privacidad y Protección de Datos personales conforme al RGPD y la LOPDGDD de Empowering Humans.",
};

export default function PrivacyPolicyPage() {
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
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold text-emerald-400 mb-4">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Conforme a RGPD (UE 2016/679) y LOPDGDD 3/2018</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-3">
            Política de Privacidad
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400">
            Última actualización: Agosto de 2026
          </p>
        </div>

        <div className="space-y-8 text-sm sm:text-base leading-relaxed bg-[#141620]/60 border border-zinc-800/80 rounded-2xl sm:rounded-3xl p-6 sm:p-10 backdrop-blur-xl">
          
          {/* Introducción */}
          <p>
            En <strong>Empowering Humans</strong> estamos firmemente comprometidos con la protección de la privacidad y el uso transparente de los datos personales de nuestros usuarios y clientes potenciales. La presente Política de Privacidad describe cómo recopilamos, utilizamos, almacenamos y protegemos la información personal facilitada a través de este sitio web.
          </p>

          {/* 1. Responsable del Tratamiento */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <span className="text-[#ff4d6d]">1.</span> Responsable del tratamiento de sus datos
            </h2>
            <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800 space-y-2 text-xs sm:text-sm text-zinc-300">
              <p><strong className="text-white">Identidad:</strong> Empowering Humans [Entidad en proceso de constitución / CIF y datos mercantiles en trámite]</p>
              <p><strong className="text-white">Domicilio:</strong> España</p>
              <p><strong className="text-white">Correo de Privacidad y DPD:</strong> <a href="mailto:empoweringhumans2026@gmail.com" className="text-[#ff4d6d] hover:underline">empoweringhumans2026@gmail.com</a></p>
            </div>
          </section>

          {/* 2. Principio de Minimización y Datos Recopilados */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <span className="text-[#ff4d6d]">2.</span> Datos que recopilamos (Principio de Minimización)
            </h2>
            <p>
              En cumplimiento del principio de minimización de datos (art. 5.1.c del RGPD), únicamente solicitamos los datos estrictamente necesarios para cumplir con las finalidades legítimas del servicio:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-zinc-400">
              <li><strong className="text-zinc-200">Datos identificativos:</strong> Nombre y apellidos.</li>
              <li><strong className="text-zinc-200">Datos de contacto corporativo:</strong> Dirección de correo electrónico corporativo.</li>
              <li><strong className="text-zinc-200">Datos contextuales de la empresa:</strong> Comunidad Autónoma o ubicación geográfica (para evaluar la viabilidad de reuniones o desplazamientos presenciales) y rango de tamaño de la plantilla (para dimensionar la demo técnica del software).</li>
            </ul>
          </section>

          {/* 3. Finalidad del Tratamiento */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <span className="text-[#ff4d6d]">3.</span> Finalidad del tratamiento
            </h2>
            <p>Tratamos sus datos personales con las siguientes finalidades exclusivas:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-zinc-400">
              <li>Gestionar, tramitar y dar respuesta a su solicitud de demostración del software SaaS.</li>
              <li>Coordinar una sesión online o reunión presencial según la ubicación geográfica del solicitante.</li>
              <li>Remitir información técnica, comercial o de funcionalidades estrictamente relacionada con la plataforma solicitada.</li>
            </ul>
          </section>

          {/* 4. Base Jurídica / Legitimación */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <span className="text-[#ff4d6d]">4.</span> Base jurídica que legitima el tratamiento
            </h2>
            <p>
              La base legal para el tratamiento de sus datos es el <strong>consentimiento expreso e inequívoco</strong> otorgado por usted al cumplimentar y enviar el formulario de solicitud de demostración, habiendo marcado de forma voluntaria e independiente la casilla de aceptación de la presente Política de Privacidad (art. 6.1.a RGPD).
            </p>
          </section>

          {/* 5. Conservación de los Datos */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <span className="text-[#ff4d6d]">5.</span> Plazo de conservación de los datos
            </h2>
            <p>
              Los datos personales facilitados se conservarán durante el tiempo necesario para atender su solicitud de demostración y realizar el seguimiento comercial correspondiente, o hasta que usted solicite su supresión u oposición. Posteriormente, los datos se mantendrán debidamente bloqueados durante los plazos legales aplicables para la atención de posibles responsabilidades.
            </p>
          </section>

          {/* 6. Destinatarios y Transferencias Internacionales */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <span className="text-[#ff4d6d]">6.</span> Destinatarios y transferencias internacionales
            </h2>
            <p>
              No se cederán datos a terceros salvo obligación legal expresa. Para la prestación de nuestros servicios, podemos utilizar proveedores tecnológicos (servicios de correo electrónico, infraestructura cloud y alojamiento web) que actúan como Encargados del Tratamiento bajo contratos conformes al art. 28 del RGPD y con servidores ubicados en el Espacio Económico Europeo (EEE) o amparados en Cláusulas Contractuales Tipo de la Comisión Europea.
            </p>
          </section>

          {/* 7. Derechos del Usuario */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <span className="text-[#ff4d6d]">7.</span> Ejercicio de sus derechos (ARCO / RGPD)
            </h2>
            <p>
              En cualquier momento, usted tiene derecho a:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-zinc-400">
              <li><strong className="text-zinc-200">Acceso:</strong> Saber qué datos personales suyos estamos tratando.</li>
              <li><strong className="text-zinc-200">Rectificación:</strong> Solicitar la corrección de datos inexactos o incompletos.</li>
              <li><strong className="text-zinc-200">Supresión (&quot;Derecho al olvido&quot;):</strong> Solicitar la eliminación de sus datos cuando ya no sean necesarios.</li>
              <li><strong className="text-zinc-200">Limitación del tratamiento:</strong> Solicitar la restricción del tratamiento en los casos previstos por ley.</li>
              <li><strong className="text-zinc-200">Portabilidad:</strong> Recibir sus datos en un formato estructurado y de uso común.</li>
              <li><strong className="text-zinc-200">Oposición:</strong> Oponerse al tratamiento de sus datos personales.</li>
              <li><strong className="text-zinc-200">Retirar el consentimiento:</strong> Retirar en cualquier momento el consentimiento prestado sin que afecte a la licitud del tratamiento previo.</li>
            </ul>
            <div className="mt-3 p-4 rounded-xl bg-zinc-950/80 border border-zinc-800 text-xs sm:text-sm text-zinc-300">
              <p>
                Para ejercer cualquiera de estos derechos, puede enviar una solicitud por escrito acreditando su identidad a:
              </p>
              <p className="mt-2 font-semibold text-white">
                ✉️ Correo electrónico: <a href="mailto:empoweringhumans2026@gmail.com" className="text-[#ff4d6d] hover:underline">empoweringhumans2026@gmail.com</a>
              </p>
              <p className="mt-2 text-zinc-400">
                Asimismo, le informamos de que tiene derecho a presentar una reclamación ante la autoridad de control competente, la <strong>Agencia Española de Protección de Datos (AEPD)</strong> a través de su sitio web <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer" className="text-[#ff4d6d] hover:underline">www.aepd.es</a>.
              </p>
            </div>
          </section>

          {/* 8. Medidas de Seguridad */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <span className="text-[#ff4d6d]">8.</span> Medidas de seguridad
            </h2>
            <p>
              <strong>Empowering Humans</strong> ha adoptado las medidas de índole técnica y organizativa necesarias para garantizar la seguridad de los datos de carácter personal y evitar su alteración, pérdida, tratamiento o acceso no autorizado, habida cuenta del estado de la tecnología, la naturaleza de los datos almacenados y los riesgos a que están expuestos.
            </p>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}
