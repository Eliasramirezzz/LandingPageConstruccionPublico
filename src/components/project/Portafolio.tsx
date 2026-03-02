import { useState } from 'react';
import { proyectosData } from './Project'; // Importas tus datos
import ProjectModal from './ProjectModal'; // Asegúrate de tener este componente para el modal

export default function Portfolio() {
    const [proyectosVisibles, setProyectosVisibles] = useState(4);
    const [proyectoSeleccionado, setProyectoSeleccionado] = useState<any>(null);

    const mostrarMas = () => setProyectosVisibles(prev => prev + 4);

    return (
        <section id="projects" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-6">

                {/* Título */}
                <div className="text-center mb-14">
                    <h2 className="text-3xl md:text-3xl font-bold">PROYECTOS</h2>
                    <p className="text-gray-600 mt-2 italic">Algunos de mis proyectos</p>
                </div>

                {/* GRILLA DE PROYECTOS */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                    {proyectosData.slice(0, proyectosVisibles).map((proyecto) => (
                        <div
                            key={proyecto.id}
                            onClick={() => setProyectoSeleccionado(proyecto)}
                            className="relative group cursor-pointer overflow-hidden rounded-2xl bg-gray-200 shadow-lg h-80"
                        >
                            <img
                                src={proyecto.imagenPrincipal.url}
                                alt={proyecto.titulo}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            {/* Overlay con info al pasar el mouse (en PC) o fijo (en móvil) */}
                            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                                <span className="text-blue-400 font-bold text-sm uppercase">{proyecto.categoria}</span>
                                <h3 className="text-white text-2xl font-bold">{proyecto.titulo}</h3>
                                <p className="text-gray-300 text-sm">{proyecto.ubicacion} - {proyecto.fecha}</p>

                            </div>
                        </div>
                    ))}
                </div>

                {/* BOTÓN VER MÁS */}
                {proyectosVisibles < proyectosData.length && (
                    <div className="mt-12 text-center">
                        <button
                            onClick={mostrarMas}
                            className="px-8 py-3 bg-linear-to-r from-blue-800 to-blue-500 text-white font-bold rounded-full hover:bg-black transition shadow-lg cursor-pointer"
                        >
                            Ver más proyectos
                        </button>
                    </div>
                )}
            </div>

            {/* MODAL DE DETALLE */}
            {proyectoSeleccionado && (
                <ProjectModal
                    proyecto={proyectoSeleccionado}
                    onClose={() => setProyectoSeleccionado(null)}
                />
            )}
        </section>
    );
}