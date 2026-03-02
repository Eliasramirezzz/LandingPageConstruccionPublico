import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [enviando, setEnviando] = useState(false);
  const [estado, setEstado] = useState<{
    tipo: "exito" | "error";
    texto: string;
  } | null>(null);

  const enviarEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setEnviando(true);

    // --- CONFIGURACIÓN DE EMAILJS ---
    const SERVICE_ID = "tu_service_id";
    const TEMPLATE_ID = "tu_template_id";
    const PUBLIC_KEY = "tu_public_key";

    if (formRef.current) {
      emailjs
        .sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
        .then(() => {
          setEstado({
            tipo: "exito",
            texto: "¡Mensaje enviado con éxito, nos contactaremos pronto!",
          });
          formRef.current?.reset();
        })
        .catch((error) => {
          console.log(error);

          // Detectar límite de EmailJS
          if (
            // 429: Too Many Requests (token limit)
            error?.status === 429 ||
            error?.text?.toLowerCase().includes("limit") ||
            error?.text?.toLowerCase().includes("quota")
          ) {
            setEstado({
              tipo: "error",
              texto:
                "📩 El formulario está temporalmente deshabilitado. Contactanos por WhatsApp.",
            });
          } else {
            setEstado({
              tipo: "error",
              texto:
                "Error al enviar. Intenta nuevamente o escribinos por WhatsApp.",
            });
          }
        })
        .finally(() => {
          setEnviando(false);
          // El mensaje de éxito desaparece después de 6 segundos
          setTimeout(() => setEstado(null), 6000);
        });
    }
  };

  return (
    <section id="contact" className="py-20  bg-gray-100">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-3xl font-bold text-gray-900 mb-4">
            CONTACTO
          </h2>
          <div className="h-1.5 w-20 bg-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col md:flex-row">
          {/* COLUMNA IZQUIERDA: Info de la Empresa */}
          <div className="bg-linear-to-r from-blue-800 to-blue-500 text-white hover:from-blue-800 hover:to-blue-500 p-10 md:p-14 md:w-2/5 flex flex-col justify-center">
            <h3 className="text-3xl font-bold mb-6">
              Presupuestamos tu obra sin cargo
            </h3>
            <p className="text-blue-100 mb-10 text-lg">
              Dejanos tus datos y nos pondremos en contacto para coordinar una
              visita o enviarte un presupuesto detallado.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-2xl">
                  📍
                </div>
                <div>
                  <p className="text-blue-200 text-sm">Ubicación</p>
                  <p className="font-bold">Guernica, Buenos Aires</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-2xl">
                  📞
                </div>
                <div>
                  <p className="text-blue-200 text-sm">Teléfono</p>
                  <p className="font-bold">tu numero</p>
                </div>
              </div>
            </div>
          </div>

          {/* COLUMNA DERECHA: Formulario */}
          <form
            ref={formRef}
            onSubmit={enviarEmail}
            className="p-10 md:p-14 md:w-3/5 space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Nombre Completo
                </label>
                <input
                  name="name"
                  type="text"
                  required
                  pattern="^[a-zA-ZÀ-ÿ\s]{3,40}$"
                  title="El nombre solo debe contener letras y tener al menos 3 caracteres."
                  className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                  placeholder="Ej: Juan Pérez"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Correo Electrónico
                </label>
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="Tu correo@ejemplo.com"
                  className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  WhatsApp / Teléfono
                </label>
                <input
                  name="user_phone"
                  type="tel"
                  pattern="^[0-9\s+]{10,15}$"
                  title="Ingresa un número válido (mínimo 10 dígitos, solo números)."
                  required
                  className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:border-blue-500 outline-none"
                  placeholder="Ej: 54 3644 111111"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Mensaje o Consulta
              </label>
              <textarea
                name="message"
                required
                rows={5}
                className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all resize-none"
                placeholder="Describinos brevemente qué necesitas construir..."
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={enviando}
              className={`w-full py-5 rounded-2xl font-black text-xl shadow-xl transition-all active:scale-95 ${
                enviando
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-linear-to-r from-blue-800 to-blue-500 text-white hover:from-blue-800 hover:to-blue-500 hover:shadow-blue-500/30"
              } cursor-pointer`}
            >
              {enviando ? "ENVIANDO..." : "ENVIAR MENSAJE"}
            </button>

            {/* ESTADO DEL ENVÍO */}
            {estado && (
              <div
                className={`p-4 rounded-2xl text-center font-bold animate-in fade-in slide-in-from-bottom-2 ${
                  estado.tipo === "exito"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {estado.texto}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
