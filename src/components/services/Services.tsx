// Services.jsx
import ServiceCard from "./ServicesCard";


export default function Services() {

    const services = [
        {
            title: "Construcción",
            description:
                "Uno de nuestros servicios principales es la construcción de obras de infraestructura en general.",
            image: "/img/services/construccion.jpg",
            slug: "construccion", // <-- AÑADIDO
        },
        {
            title: "Remodelación",
            description:
                "Ofrecemos servicios de remodelación y ampliación de edificaciones existentes.",
            image: "/img/services/remodelacion.png",
            slug: "remodelacion", // <-- AÑADIDO
        },
        {
            title: "Pintura",
            description:
                "Brindamos servicios de pintura interior y exterior para todo tipo de edificaciones.",
            image: "/img/services/pintura.png",
            slug: "pintura", // <-- AÑADIDO
        },
        {
            title: "Piscinas",
            description:
                "Diseñamos y construimos piscinas personalizadas según las necesidades de nuestros clientes.",
            image: "/img/services/piscina.png",
            slug: "piscinas", // <-- AÑADIDO
        },
    ];

    return (
        <section id="services" className="py-20 bg-gray-100">

            {/* Título */}
            <div className="text-center mb-14">
                <h2 className="text-3xl md:text-3xl font-bold">
                    NUESTRO SERVICIOS
                </h2>
            </div>

            {/* Grid */}
            <div className="max-w-7xl mx-auto px-6 grid gap-8 grid-cols-1 md:grid-cols-2">
                {services.map((service, index) => (
                    <ServiceCard
                        key={index}
                        title={service.title}
                        description={service.description}
                        image={service.image}
                        slug={service.slug}
                    />
                ))}
            </div>

        </section>
    );
}
