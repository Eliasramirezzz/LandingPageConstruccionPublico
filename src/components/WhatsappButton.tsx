// Define el número de WhatsApp y el mensaje inicial (¡ajusta estos valores!)
const WHATSAPP_NUMBER = "tu numero"; // 54 (País) 9 (Prefijo celular) 11 (Área) XXXXXXXX
const INITIAL_MESSAGE =
  "Hola, me gustaría recibir más información sobre sus servicios de construcción.";

// Codifica el mensaje para que sea válido en la URL
const encodedMessage = encodeURIComponent(INITIAL_MESSAGE);

// Construye el enlace de WhatsApp
const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      // Clases para hacerlo flotante (fijo en la esquina inferior derecha)
      className="fixed bottom-6 right-6 z-50 p-2 bg-green-500 rounded-full shadow-lg transition-all hover:bg-green-600 hover:scale-110 active:scale-95 cursor-pointer"
      aria-label="Contactar por WhatsApp"
    >
      <div className="relative">
        {/* 1. Fondo para el efecto de Pulsación Suave */}
        {/* Usamos 'bg-green-400' con 'opacity-50' y animate-ping para crear el aura pulsante */}
        <div
          className="absolute inset-0 bg-green-500 opacity-75 rounded-full animate-ping"
          style={{ animationDuration: "3s" }} // Ajusta la velocidad de la pulsación
        ></div>

        {/* 2. Botón Principal con el Icono */}
        <div className="bg-green-600 rounded-full p-1 transition-all duration-300 transform hover:scale-110 active:scale-95">
          {/* Icono de WhatsApp (SVG) */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 448 512"
            className="w-8 h-8 fill-white" // Tamaño del icono y color blanco
          >
            <path d="M380.9 97.4C339.4 51.7 283.4 25 224 25c-117.8 0-213.3 95.5-213.3 213.3 0 37.9 9.8 73.9 28.5 106.8L5.3 487.8c-2.8 10.3 7.8 20.9 18.1 18.1L128.8 456c32.9 18.7 68.9 28.5 106.8 28.5 117.8 0 213.3-95.5 213.3-213.3 0-59.4-26.7-115.4-72.4-156.9zM224 445.6c-31.5 0-61.1-8.5-86.8-25.7l-6.2-3.7-65.2 16.9 17.1-63.5-4-6.4c-17.2-25.7-25.7-55.3-25.7-86.8 0-96 78.4-174.4 174.4-174.4 47.9 0 93 18.7 127 52.7s52.7 79.1 52.7 127c0 96-78.4 174.4-174.4 174.4zm90.2-127c-4.9-2.5-29.2-14.4-33.8-16.1s-8.1-2.5-11.5 2.5c-3.4 4.9-13.1 16.1-16.1 19.4s-6.8 3.8-12.7 1.3c-6-2.5-25.4-9.5-48.4-29.8-18.4-16-30.8-35.8-34.4-42.3s-.4-9.9 2.1-12.4c2.2-2.2 4.9-5.7 7.4-8.6s3.4-4.9 5.7-8.1c2.3-3.2 2.3-6 3.4-8.1s.6-4.9-.6-6.8c-1.1-1.9-11.5-27.4-15.7-37.5s-8.1-8.4-11.5-8.6c-3.4-.2-7.3-.2-11.5-.2s-10.4 1.3-15.7 6.4c-5.3 5.1-20.4 19.9-20.4 48.4s21 55.7 23.9 59.7c3 4 41.2 64.6 99.8 89.2 14.6 6.1 26 9.8 34.8 12.6 15.1 4.7 28.8 3.9 39.8 2.4 11-1.5 35.3-14.4 40.2-28.4s4.9-26.6 3.4-29.2c-1.5-2.5-5.7-4-11.5-7.1z" />
          </svg>
        </div>
      </div>
    </a>
  );
}
