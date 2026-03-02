import { useEffect, useState } from "react";

export default function ProjectModal({
  proyecto,
  onClose,
}: {
  proyecto: any;
  onClose: () => void;
}) {
  const [imgFull, setImgFull] = useState<{
    url: string;
    descripcion?: string;
  } | null>(null);

  const whatsappLink = `https://wa.me/tu:numero?text=${encodeURIComponent(`Hola Ariel, vi el proyecto "${proyecto.titulo}"  de la pagina web y me interesa consultar por algo similar.`)}`;

  useEffect(() => {
    // Bloqueamos el scroll del fondo
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <>
      {/* Contenedor Principal del Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 md:bg-black/80 md:backdrop-blur-sm p-0 md:p-6">
        {/* Botón Cerrar - Mejorado para PC y Celular */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-[70] bg-white text-black w-10 h-10 rounded-full flex items-center justify-center shadow-2xl hover:bg-red-600 hover:text-white transition-all active:scale-90"
          title="Cerrar modal"
        >
          <span className="text-xl font-bold">✕</span>
        </button>

        {/* Cuerpo del Modal: Altura fija en PC para permitir scroll interno */}
        <div className="bg-white w-full h-full md:h-[90vh] md:max-w-6xl md:rounded-3xl overflow-hidden relative flex flex-col md:flex-row shadow-2xl animate-in fade-in zoom-in duration-300">
          {/* 1. Lado de Contenido (Media) - Ocupa todo el alto disponible */}
          <div className="w-full md:w-2/3 overflow-y-auto p-4 md:p-8 space-y-8 bg-gray-100 scroll-smooth">
            {/* Espaciador móvil */}
            <div className="h-8 md:hidden"></div>

            {/* Video de YouTube */}
            {proyecto.videoYoutube && (
              <div className="aspect-video rounded-2xl overflow-hidden shadow-lg border-4 border-white">
                <iframe
                  src={proyecto.videoYoutube}
                  className="w-full h-full"
                  allowFullScreen
                  title="Video del proyecto"
                ></iframe>
              </div>
            )}

            {/* Galería de Imágenes */}
            <div className="grid gap-10">
              {/* Imagen Principal */}
              <div className="space-y-3">
                <img
                  src={proyecto.imagenPrincipal.url}
                  className="w-full rounded-2xl shadow-md cursor-zoom-in hover:brightness-95 transition"
                  alt="Final"
                  onClick={() => setImgFull(proyecto.imagenPrincipal)}
                />
                {proyecto.imagenPrincipal.descripcion && (
                  <p className="text-sm md:text-base text-gray-600 italic px-4 border-l-4 border-blue-500 py-1 bg-blue-50/50 rounded-r-lg">
                    {proyecto.imagenPrincipal.descripcion}
                  </p>
                )}
              </div>

              {/* Imágenes de Proceso */}
              {proyecto.imagenesProceso.map((img: any, i: number) => (
                <div key={i} className="space-y-3">
                  <img
                    src={img.url}
                    className="w-full rounded-2xl shadow-md cursor-zoom-in hover:brightness-95 transition"
                    alt={`Proceso ${i}`}
                    onClick={() => setImgFull(img)}
                  />
                  {img.descripcion && (
                    <p className="text-sm md:text-base text-gray-600 italic px-4 border-l-4 border-gray-400 py-1 bg-gray-50 rounded-r-lg">
                      {img.descripcion}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* INFO PARA MÓVIL (Solo se ve al final del scroll en celulares) */}
            <div className="md:hidden pt-10 pb-20 border-t border-gray-200 mt-10">
              <h2 className="text-3xl font-black text-gray-900 mb-2">
                {proyecto.titulo}
              </h2>
              <p className="text-blue-600 font-bold mb-4">
                {proyecto.ubicacion} — {proyecto.fecha}
              </p>
              <p className="text-gray-700 leading-relaxed mb-8">
                {proyecto.descripcion}
              </p>
              <a
                href={whatsappLink}
                target="_blank"
                className="block w-full bg-green-600 text-white text-center py-5 rounded-2xl font-black text-xl shadow-xl"
              >
                Consultar por este proyecto
              </a>
            </div>
          </div>

          {/* 2. Lado de Información (Desktop) - Se mantiene fijo al costado */}
          <div className="hidden md:flex md:w-1/3 p-10 flex-col justify-between border-l bg-white overflow-y-auto">
            <div>
              <span className="bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-tighter mb-4 inline-block">
                {proyecto.categoria}
              </span>
              <h2 className="text-4xl font-black text-gray-900 mb-3 leading-tight">
                {proyecto.titulo}
              </h2>
              <p className="text-blue-600 font-bold mb-6">
                📍 {proyecto.ubicacion} — {proyecto.fecha}
              </p>
              <div className="h-1.5 w-12 bg-blue-600 rounded-full mb-8"></div>
              <p className="text-gray-600 leading-relaxed text-lg">
                {proyecto.descripcion}
              </p>
            </div>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 text-white text-center py-5 rounded-2xl font-black text-xl shadow-xl hover:bg-green-700 transition-all mt-8"
            >
              Consultar por este proyecto
            </a>
          </div>
        </div>
      </div>

      {/* LIGHTBOX (Pantalla Completa) */}
      {imgFull && (
        <div
          className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center p-4 cursor-zoom-out animate-in fade-in duration-200"
          onClick={() => setImgFull(null)}
        >
          <div className="relative max-w-5xl w-full flex flex-col items-center">
            <img
              src={imgFull.url}
              className="max-w-full max-h-[80vh] rounded-lg shadow-2xl object-contain"
              alt="Full"
            />
            {imgFull.descripcion && (
              <div className="mt-6 bg-white/10 backdrop-blur-md p-4 rounded-2xl max-w-2xl text-center border border-white/20">
                <p className="text-white text-lg font-medium">
                  {imgFull.descripcion}
                </p>
              </div>
            )}
          </div>
          <button className="absolute top-6 right-6 text-white text-5xl font-thin">
            ✕
          </button>
        </div>
      )}
    </>
  );
}
