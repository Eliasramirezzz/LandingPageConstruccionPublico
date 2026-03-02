// src/assets/components/About.tsx

export default function About() {
    return (
        <section id="about" className="py-20 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                {/* COLUMNA IZQUIERDA: TEXTO PROFESIONAL */}
                <div className="space-y-6">
                    <h4 className="text-blue-600 font-bold text-lg uppercase tracking-wider">
                        Trayectoria y Confianza
                    </h4>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                        Maestro Mayor de Obra <br />
                        <span className="text-blue-600 text-3xl">Comprometido con su Proyecto</span>
                    </h2>

                    <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
                        <p>
                            Soy <strong>Maestro Mayor de Obra y Contratista </strong> con amplia experiencia en la industria de la construcción, dedicado a transformar planos en realidades sólidas y funcionales.
                        </p>
                        <p>
                            Con base en Guernica y brindando servicios en toda la zona sur de Buenos Aires y alrededores, me especializo en la gestión integral de obras, desde el diseño técnico hasta la ejecución final, garantizando siempre el cumplimiento de las normativas vigentes y los más altos estándares de calidad.
                        </p>
                        <p className="font-semibold text-gray-800">
                            Mi objetivo es brindar una atención personalizada, donde la responsabilidad y la precisión técnica sean los pilares de cada construcción que emprendo junto a mi equipo.
                        </p>
                    </div>

                    {/* Datos rápidos para generar confianza */}
                    <div className="grid grid-cols-2 gap-4 pt-4">
                        <div className="border-l-4 border-blue-600 pl-4">
                            <span className="block text-2xl font-bold text-gray-900">Zona Sur</span>
                            <span className="text-sm text-gray-500">Guernica y alrededores</span>
                        </div>
                        <div className="border-l-4 border-blue-600 pl-4">
                            <span className="block text-2xl font-bold text-gray-900">Técnico</span>
                            <span className="text-sm text-gray-500">Maestro Mayor de Obra</span>
                        </div>
                    </div>
                </div>

                {/* COLUMNA DERECHA: IMAGEN (BLOB) */}
                <div className="relative flex justify-center">
                    <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-50"></div>

                    <div className="relative z-10 w-full max-w-md">
                        <img
                            src="/img/nosotros.png"
                            alt="Maestro Mayor de Obra trabajando"
                            className="w-full h-[450px] object-cover shadow-2xl"
                            style={{
                                borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%"
                            }}
                        />
                        {/* Un pequeño distintivo de "Profesional" */}
                        <div className="absolute -bottom-6 -left-6 bg-blue-600 text-white p-6 rounded-2xl shadow-xl hidden sm:block">
                            <p className="text-sm uppercase font-bold tracking-widest">Experiencia en</p>
                            <p className="text-2xl font-black">Obra Civil</p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}