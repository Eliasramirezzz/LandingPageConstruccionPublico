import { useParams, Link } from "react-router-dom"; // Importamos Link para la navegación interna
// Definición de tipos para TypeScript
interface ServiceData {
  title: string;
  image: string;
  summary: string; // Resumen corto (encabezado)
  description: string; // Descripción larga (contenido principal)
}

const servicesData: { [key: string]: ServiceData } = {
  // ----------------------------------------------------
  // CONSTRUCCIÓN (Ejemplo de contenido detallado)
  // ----------------------------------------------------
  construccion: {
    title: "Construcción",
    image: "/img/services/construccion.jpg",
    summary:
      "Construimos proyectos de alta calidad en la Ciudad de Buenos Aires. Nos encargamos desde el diseño inicial hasta la ejecución final.",
    description: `
            Nuestro servicio de Construcción abarca desde la cimentación hasta los acabados finales.
            Empleamos procesos eficientes y contamos con profesionales altamente calificados para asegurar la calidad, el cumplimiento de los plazos y la máxima seguridad en la obra.
            Nos enfocamos en reducir costos a través de metodologías constructivas modernas como Lean Construction, asegurando valor permanente para nuestros clientes.

            La infraestructura que construimos representa un gran porcentaje de la inversión para iniciar un negocio o para el patrimonio familiar, por eso nuestro equipo de expertos diseña la mejor estrategia para que sus proyectos puedan alcanzar el máximo rendimiento y durabilidad.
        `,
  },
  // ----------------------------------------------------
  // REMODELACIÓN
  // ----------------------------------------------------
  remodelacion: {
    title: "Remodelación",
    image: "/img/services/remodelacion.png",
    summary:
      "Transformamos y ampliamos edificaciones existentes para modernizar y optimizar espacios.",
    description: `
            La remodelación es una oportunidad para maximizar el potencial de su propiedad.
            Nuestro equipo se especializa en la renovación de cocinas, baños, ampliaciones y actualizaciones de fachada, mejorando la funcionalidad y el valor estético de su hogar o negocio.
        `,
  },
  // ----------------------------------------------------
  // PINTURA
  // ----------------------------------------------------
  pintura: {
    title: "Pintura",
    image: "/img/services/pintura.png",
    summary:
      "Servicios de pintura interior y exterior con materiales de primera calidad.",
    description:
      "Brindamos servicios de pintura profesional para todo tipo de edificaciones garantizando durabilidad y acabados impecables. Utilizamos pinturas ecológicas de bajo olor.",
  },
  // ----------------------------------------------------
  // PISCINAS
  // ----------------------------------------------------
  piscinas: {
    title: "Piscinas",
    image: "/img/services/piscina.png",
    summary: "Diseño y construcción de piscinas personalizadas.",
    description:
      "Diseñamos y construimos la piscina de sus sueños, adaptada a su espacio y presupuesto, desde diseños clásicos hasta modernos *infinity pools*.",
  },
};

export default function ServiceDetail() {
  const { slug } = useParams();
  // Usamos el type assertion para tipar el acceso al objeto
  const service = servicesData[slug as keyof typeof servicesData];
  // Obtener la lista de todos los slugs para el menú lateral
  const allSlugs = Object.keys(servicesData);

  // CONFIGURACIÓN DE WHATSAPP
  const telefonoTio = "tu_numero_de_whatsapp"; // Número de teléfono de destino (incluye código de país)
  // Creamos el mensaje dinámico
  const mensajeWA = encodeURIComponent(
    `¡Hola! Vi tu página web y me gustaría solicitar un presupuesto para el servicio de: *${service?.title}*. ¿Podríamos coordinar una visita o una charla?`,
  );
  const whatsappUrl = `https://wa.me/${telefonoTio}?text=${mensajeWA}`;

  if (!service) {
    // Aseguramos un padding superior para que no lo tape el Header fijo
    return (
      <div className="pt-24 min-h-screen p-8 text-center text-2xl text-red-500">
        Servicio no encontrado.
      </div>
    );
  }

  return (
    <div className="pt-24 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-12 gap-10">
        {/* 1. MENÚ LATERAL DE SERVICIOS (COLUMNA 1-3) - FIJO */}
        <aside className="md:col-span-3 bg-white p-6 rounded-xl shadow-lg h-fit md:sticky md:top-28">
          <h3 className="text-xl font-bold mb-4 border-b pb-2 text-gray-800">
            Servicios
          </h3>
          <ul>
            {allSlugs.map((serviceSlug) => (
              <li key={serviceSlug} className="mb-2">
                <Link
                  to={`/servicios/${serviceSlug}`}
                  className={`block p-2 rounded transition-all duration-200 
                                        ${
                                          serviceSlug === slug
                                            ? "bg-linear-to-r from-blue-800 to-blue-500 text-white font-semibold shadow-md"
                                            : "text-gray-700 hover:bg-gray-100"
                                        }`}
                >
                  {servicesData[serviceSlug as keyof typeof servicesData].title}
                </Link>
              </li>
            ))}
          </ul>
        </aside>

        {/* 2. CONTENIDO PRINCIPAL Y CTA (COLUMNAS 4-12) */}
        <main className="md:col-span-9 space-y-12">
          {/* A. SECCIÓN PRINCIPAL: Título, Imagen y Texto */}
          <section className="bg-white p-8 rounded-xl shadow-lg">
            <h1 className="text-4xl font-extrabold mb-4 text-blue-700 border-b pb-2">
              {service.title}
            </h1>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
              {/* TEXTO Y DESCRIPCIÓN */}
              <div className="lg:col-span-2">
                <p className="text-xl text-gray-700 mb-6 font-semibold">
                  {service.summary}
                </p>
                <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                  {service.description}
                </p>
              </div>

              {/* IMAGEN */}
              <div className="lg:col-span-1">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-auto rounded-xl shadow-2xl object-cover"
                />
              </div>
            </div>
          </section>

          {/* B. CALL TO ACTION (CTA) Final - Contenedor Azul */}
          <section className="bg-linear-to-r from-blue-800 to-blue-500 text-white p-8 rounded-xl shadow-2xl text-center">
            <h2 className="text-3xl font-bold mb-4">
              ¿Listo para comenzar su proyecto de {service.title}?
            </h2>
            <p className="text-lg mb-6">
              Contáctenos hoy para una cotización sin compromiso.
            </p>
            {/* CAMBIO: Usamos una etiqueta <a> con target="_blank" para abrir WhatsApp en otra pestaña */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white text-blue-600 px-8 py-3 rounded-full text-lg font-bold hover:bg-gray-100 transition shadow-lg transform hover:scale-105 active:scale-95"
            >
              Solicitar Presupuesto vía WhatsApp
            </a>
          </section>
        </main>
      </div>
    </div>
  );
}
