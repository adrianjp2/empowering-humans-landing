"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Send,
  AlertCircle,
  Phone,
  Mail,
  MessageCircle,
  Clock,
} from "lucide-react";
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/site-config";

interface FormData {
  nombre: string;
  empresa: string;
  tamanoEmpresa: string;
  email: string;
  telefono: string;
  aceptaPolitica: boolean;
}

export default function CTAForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setSubmitError(null);
    const endpoint = SITE_CONFIG.backendApiUrl
      ? `${SITE_CONFIG.backendApiUrl.replace(/\/$/, "")}/api/v1/public/demo-requests`
      : "/api/lead";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...data,
          // Campos en inglés listos para el endpoint Laravel de Bloque A
          name: data.nombre,
          company_name: data.empresa,
          employees_range: data.tamanoEmpresa,
          phone: data.telefono,
          privacy_accepted: data.aceptaPolitica,
        }),
      });

      const contentType = response.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        // En exportación estática sin backend conectado aún, confirmamos en modo demostración
        if (!SITE_CONFIG.backendApiUrl) {
          console.info("[DEMO FORM - MODO ESTÁTICO]", data);
          setIsSubmitted(true);
          reset();
          return;
        }
        throw new Error("No se pudo conectar con el servidor de solicitudes.");
      }

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error ||
            result.message ||
            "Hubo un error al procesar la solicitud."
        );
      }

      setIsSubmitted(true);
      reset();
    } catch (err: unknown) {
      console.error("Error al enviar solicitud:", err);
      const message =
        err instanceof Error
          ? err.message
          : "Error inesperado al enviar los datos.";
      setSubmitError(message);
    }
  };

  return (
    <section
      id="demo"
      className="relative py-16 sm:py-28 bg-transparent overflow-hidden"
    >
      {/* Línea roja vertical decorativa superior */}
      <div className="w-[2px] h-12 sm:h-16 bg-gradient-to-b from-transparent to-[#ff4d6d] mx-auto mb-8 sm:mb-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-[1.15] mb-4">
            Solicita tu{" "}
            <span className="text-[#ff4d6d]">demostración personalizada</span>
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-zinc-400 leading-relaxed">
            Te enseñamos la plataforma en directo con un caso adaptado a tu
            empresa, número de sedes y convenio. Sin compromiso.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Columna izquierda: Contacto directo visible */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 sm:p-7 rounded-3xl bg-[#161824]/80 border border-white/[0.08] backdrop-blur-xl space-y-5">
              <div>
                <h3 className="text-lg font-bold text-white mb-1">
                  ¿Prefieres hablar directamente?
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400">
                  Nuestro equipo comercial en España te atiende por teléfono,
                  WhatsApp o correo electrónico.
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#1e202e]/80 border border-white/[0.06] hover:border-[#ff4d6d]/40 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/25 flex items-center justify-center text-[#ff4d6d] shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold">
                      Teléfono comercial
                    </p>
                    <p className="text-sm font-bold text-white group-hover:text-[#ff4d6d] transition-colors">
                      {SITE_CONFIG.contact.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#1e202e]/80 border border-white/[0.06] hover:border-emerald-500/40 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 shrink-0">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold">
                      WhatsApp directo
                    </p>
                    <p className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors">
                      {SITE_CONFIG.contact.whatsappDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#1e202e]/80 border border-white/[0.06] hover:border-[#ff4d6d]/40 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/25 flex items-center justify-center text-sky-400 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold">
                      Correo corporativo
                    </p>
                    <p className="text-sm font-bold text-white group-hover:text-sky-300 transition-colors truncate">
                      {SITE_CONFIG.contact.email}
                    </p>
                  </div>
                </a>
              </div>

              <div className="pt-3 border-t border-white/[0.07] flex items-center gap-2 text-xs text-zinc-400">
                <Clock className="w-4 h-4 text-[#ff4d6d] shrink-0" />
                <span>{SITE_CONFIG.contact.schedule}</span>
              </div>
            </div>
          </div>

          {/* Columna derecha: Formulario de solicitud de demo */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7 text-left rounded-3xl bg-[#1c1e28]/95 border border-white/[0.1] p-6 sm:p-8 lg:p-10 shadow-2xl backdrop-blur-2xl"
          >
            {isSubmitted ? (
              <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                  <Send className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white">
                  ¡Solicitud recibida con éxito!
                </h3>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  Hemos registrado tu solicitud y avisado a nuestro equipo. Nos
                  pondremos en contacto contigo en las próximas horas laborables
                  para agendar tu demo.
                </p>
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="mt-2 text-xs font-semibold text-[#ff4d6d] hover:underline cursor-pointer"
                >
                  Enviar otra solicitud
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="space-y-4"
              >
                {submitError && (
                  <div
                    role="alert"
                    className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center gap-2 text-xs text-rose-300"
                  >
                    <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="demo-nombre"
                      className="block text-[11px] font-semibold text-zinc-300 uppercase tracking-wider mb-1.5"
                    >
                      Nombre completo *
                    </label>
                    <input
                      id="demo-nombre"
                      type="text"
                      autoComplete="name"
                      placeholder="Ej. Ana García"
                      {...register("nombre", {
                        required: "El nombre es obligatorio",
                      })}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-[#ff4d6d] transition-colors"
                    />
                    {errors.nombre && (
                      <span className="text-xs text-rose-400 mt-1 block">
                        {errors.nombre.message}
                      </span>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="demo-empresa"
                      className="block text-[11px] font-semibold text-zinc-300 uppercase tracking-wider mb-1.5"
                    >
                      Empresa *
                    </label>
                    <input
                      id="demo-empresa"
                      type="text"
                      autoComplete="organization"
                      placeholder="Ej. MCI Finance S.L."
                      {...register("empresa", {
                        required: "El nombre de la empresa es obligatorio",
                      })}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-[#ff4d6d] transition-colors"
                    />
                    {errors.empresa && (
                      <span className="text-xs text-rose-400 mt-1 block">
                        {errors.empresa.message}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="demo-email"
                      className="block text-[11px] font-semibold text-zinc-300 uppercase tracking-wider mb-1.5"
                    >
                      Email corporativo *
                    </label>
                    <input
                      id="demo-email"
                      type="email"
                      autoComplete="email"
                      placeholder="ana@tuempresa.es"
                      {...register("email", {
                        required: "El email es obligatorio",
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: "Introduce un email válido",
                        },
                      })}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-[#ff4d6d] transition-colors"
                    />
                    {errors.email && (
                      <span className="text-xs text-rose-400 mt-1 block">
                        {errors.email.message}
                      </span>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="demo-telefono"
                      className="block text-[11px] font-semibold text-zinc-300 uppercase tracking-wider mb-1.5"
                    >
                      Teléfono *
                    </label>
                    <input
                      id="demo-telefono"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+34 600 000 000"
                      {...register("telefono", {
                        required: "El teléfono es obligatorio",
                        minLength: {
                          value: 9,
                          message: "Introduce un teléfono válido",
                        },
                      })}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-[#ff4d6d] transition-colors"
                    />
                    {errors.telefono && (
                      <span className="text-xs text-rose-400 mt-1 block">
                        {errors.telefono.message}
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="demo-empleados"
                    className="block text-[11px] font-semibold text-zinc-300 uppercase tracking-wider mb-1.5"
                  >
                    Número de empleados *
                  </label>
                  <select
                    id="demo-empleados"
                    {...register("tamanoEmpresa", {
                      required: "Selecciona el número aproximado de empleados",
                    })}
                    className="w-full px-4 py-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white text-sm focus:outline-none focus:border-[#ff4d6d] transition-colors"
                  >
                    <option value="">Seleccionar rango...</option>
                    <option value="1-10">1 - 10 empleados</option>
                    <option value="11-50">11 - 50 empleados</option>
                    <option value="51-150">51 - 150 empleados</option>
                    <option value="151-250">151 - 250 empleados</option>
                    <option value="250+">Más de 250 empleados</option>
                  </select>
                  {errors.tamanoEmpresa && (
                    <span className="text-xs text-rose-400 mt-1 block">
                      {errors.tamanoEmpresa.message}
                    </span>
                  )}
                </div>

                {/* Casilla RGPD */}
                <div className="flex items-start gap-2.5 pt-1">
                  <input
                    type="checkbox"
                    id="aceptaPolitica"
                    {...register("aceptaPolitica", {
                      required:
                        "Debes aceptar la Política de Privacidad para continuar",
                    })}
                    className="mt-1 w-4 h-4 rounded bg-zinc-950 border-zinc-800 text-[#ff4d6d] focus:ring-[#ff4d6d] accent-[#ff4d6d] cursor-pointer"
                  />
                  <label
                    htmlFor="aceptaPolitica"
                    className="text-xs text-zinc-400 leading-normal cursor-pointer"
                  >
                    He leído y acepto la{" "}
                    <Link
                      href="/privacidad"
                      target="_blank"
                      className="text-white underline hover:text-[#ff4d6d] font-medium"
                    >
                      Política de Privacidad
                    </Link>{" "}
                    para la gestión de mi solicitud de demostración.
                  </label>
                </div>
                {errors.aceptaPolitica && (
                  <span className="text-xs text-rose-400 block">
                    {errors.aceptaPolitica.message}
                  </span>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl text-sm sm:text-base font-semibold text-white bg-[#ff4d6d] hover:bg-[#e63956] transition-all duration-200 shadow-accent-glow cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    "Enviando solicitud..."
                  ) : (
                    <>
                      <span>Solicitar demostración gratuita</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                {/* Primera Capa RGPD */}
                <div className="pt-3 border-t border-zinc-800/80 text-[10px] text-zinc-500 leading-relaxed space-y-0.5">
                  <p className="font-semibold text-zinc-400">
                    Información básica de protección de datos:
                  </p>
                  <p>
                    <span className="text-zinc-400 font-medium">
                      Responsable:
                    </span>{" "}
                    {SITE_CONFIG.legal.companyLegalName}.{" "}
                    <span className="text-zinc-400 font-medium">Finalidad:</span>{" "}
                    Atender tu solicitud de demo y contacto comercial.{" "}
                    <span className="text-zinc-400 font-medium">
                      Legitimación:
                    </span>{" "}
                    Consentimiento del interesado.
                  </p>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
