import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface LeadPayload {
  nombre: string;
  empresa: string;
  email: string;
  telefono: string;
  tamanoEmpresa: string;
  aceptaPolitica: boolean;
}

export async function POST(req: Request) {
  try {
    const body: LeadPayload = await req.json();
    const { nombre, empresa, email, telefono, tamanoEmpresa, aceptaPolitica } =
      body;

    if (!nombre || !empresa || !email || !telefono || !tamanoEmpresa) {
      return NextResponse.json(
        { error: "Todos los campos obligatorios deben ser completados." },
        { status: 400 }
      );
    }

    if (!aceptaPolitica) {
      return NextResponse.json(
        { error: "Debes aceptar la política de privacidad." },
        { status: 400 }
      );
    }

    const recipientEmail =
      process.env.LEAD_NOTIFICATION_EMAIL ||
      process.env.SMTP_USER ||
      "empoweringhumans2026@gmail.com";

    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = parseInt(process.env.SMTP_PORT || "587", 10);
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASSWORD || process.env.SMTP_PASS;
    const smtpFrom =
      process.env.SMTP_FROM ||
      `"Empowering Humans Leads" <${smtpUser || "noreply@empoweringhumans.es"}>`;

    const fechaEnvio = new Date().toLocaleString("es-ES", {
      timeZone: "Europe/Madrid",
      dateStyle: "full",
      timeStyle: "medium",
    });

    const htmlTemplate = `
      <!DOCTYPE html>
      <html lang="es">
      <head><meta charset="utf-8"></head>
      <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; background-color: #0d0e12; color: #ffffff; margin: 0; padding: 24px;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #1a1c24; border: 1px solid #2d303e; border-radius: 16px; overflow: hidden;">
          <div style="background: linear-gradient(135deg, #ff4d6d, #be123c); padding: 24px; text-align: center;">
            <h1 style="margin: 0; font-size: 20px; color: #ffffff;">Nueva Solicitud de Demostración</h1>
            <p style="margin: 6px 0 0 0; font-size: 13px; color: rgba(255,255,255,0.9);">Web Comercial Empowering Humans</p>
          </div>
          <div style="padding: 24px;">
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr><td style="padding: 8px 0; color: #a1a1aa;">Nombre:</td><td style="padding: 8px 0; text-align: right; font-weight: 600;">${nombre}</td></tr>
              <tr><td style="padding: 8px 0; color: #a1a1aa;">Empresa:</td><td style="padding: 8px 0; text-align: right; font-weight: 600; color: #ff4d6d;">${empresa}</td></tr>
              <tr><td style="padding: 8px 0; color: #a1a1aa;">Nº de empleados:</td><td style="padding: 8px 0; text-align: right; font-weight: 600;">${tamanoEmpresa}</td></tr>
              <tr><td style="padding: 8px 0; color: #a1a1aa;">Email:</td><td style="padding: 8px 0; text-align: right;"><a href="mailto:${email}" style="color: #ff4d6d;">${email}</a></td></tr>
              <tr><td style="padding: 8px 0; color: #a1a1aa;">Teléfono:</td><td style="padding: 8px 0; text-align: right; font-weight: 600;">${telefono}</td></tr>
              <tr><td style="padding: 8px 0; color: #a1a1aa;">Fecha:</td><td style="padding: 8px 0; text-align: right;">${fechaEnvio}</td></tr>
            </table>
          </div>
        </div>
      </body>
      </html>
    `;

    if (smtpHost && smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: { user: smtpUser, pass: smtpPass },
      });

      await transporter.sendMail({
        from: smtpFrom,
        to: recipientEmail,
        replyTo: email,
        subject: `Nueva Demo: ${empresa} (${tamanoEmpresa} emp.) — ${nombre}`,
        text: `Nueva solicitud de demo:\nNombre: ${nombre}\nEmpresa: ${empresa}\nEmpleados: ${tamanoEmpresa}\nEmail: ${email}\nTeléfono: ${telefono}\nFecha: ${fechaEnvio}`,
        html: htmlTemplate,
      });

      return NextResponse.json({
        success: true,
        message: "Solicitud enviada y correo entregado correctamente.",
      });
    }

    console.log("[SIMULACIÓN LEAD RECIBIDO]", {
      nombre,
      empresa,
      tamanoEmpresa,
      email,
      telefono,
      recipientEmail,
    });

    return NextResponse.json({
      success: true,
      message: "Solicitud registrada correctamente (modo simulación SMTP).",
      simulated: true,
    });
  } catch (error: unknown) {
    console.error("Error al procesar el lead:", error);
    const errorMessage =
      error instanceof Error ? error.message : "Error interno del servidor";
    return NextResponse.json(
      { error: "Ocurrió un error al procesar la solicitud.", details: errorMessage },
      { status: 500 }
    );
  }
}
