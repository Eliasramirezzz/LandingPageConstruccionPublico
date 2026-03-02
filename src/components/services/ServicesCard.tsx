// ServiceCard.jsx
import { Link } from "react-router-dom";

interface ServiceCardProps {
    image: string;
    title: string;
    description: string;
    slug: string; // <-- Viene del padre.
} // Esto es una interfaz para las props del componente

export default function ServiceCard({ image, title, description, slug }: ServiceCardProps) {

    return (
        <div className="relative h-[320px] rounded-2xl overflow-hidden group shadow-lg flex items-center justify-center">

            {/* Imagen de fondo */}
            <img
                src={image}
                alt={title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />

            {/* Overlay oscuro */}
            <div className="absolute inset-0 bg-black/50"></div>

            {/* Contenido */}
            <div className="relative z-10 h-full text-center flex flex-col items-center justify-center p-6 text-white">

                {/* Título */}
                <h3 className="text-xl md:text-2xl font-bold mb-3 uppercase">
                    {title}
                </h3>

                {/* Descripción */}
                <p className="text-sm mb-4 leading-relaxed">
                    {description}
                </p>

                {/* LINK */}
                <Link
                    to={`/servicios/${slug}`}
                    className="bg-white text-black px-5 py-2 rounded-full text-sm font-medium hover:bg-black hover:text-white transition"
                >
                    → Más información
                </Link>
            </div>
        </div>
    );
}
