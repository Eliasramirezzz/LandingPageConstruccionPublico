import { useState, useEffect } from "react";

export default function Carousel() {
    const images = [
        "/img/carruselhome/img1.png",
        "/img/carruselhome/img2.png",
        "/img/carruselhome/img4.jpg",
        "/img/carruselhome/img5.png",
    ];

    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % images.length);
        }, 4000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div id="home" className="relative w-full h-screen overflow-hidden">

            {/* IMAGEN */}
            <img
                src={images[index]}
                className="w-full h-full object-cover"
                alt="slide"
            />

            {/* CAPA OSCURA */}
            <div className="absolute inset-0 bg-black/40 flex flex-col justify-center px-10 text-white">
                <h1 className="text-4xl md:text-6xl font-bold mb-6">
                    Proyecta con gran valor
                </h1>
                <p className="text-lg md:text-2xl max-w-xl">
                    Transformamos tus necesidades en proyectos que generen valor a lo largo del tiempo.
                </p>

                {/* BOTÓN */}
                <div className="mt-10">
                    <a href="#projects" className="border border-white px-8 py-3 rounded-lg cursor-pointer hover:bg-blue-700 transition ">
                        Ver Proyecto
                    </a>
                </div>
            </div>

            {/* Flechas */}
            <button
                onClick={() => setIndex((index - 1 + images.length) % images.length)}
                className="absolute left-4 top-1/2 text-white text-4xl cursor-pointer hover:bg-gray-800 hover:rounded-2xl"
            >
                ‹
            </button>
            <button
                onClick={() => setIndex((index + 1) % images.length)}
                className="absolute right-4 top-1/2 text-white text-4xl cursor-pointer  hover:bg-gray-800 hover:rounded-2xl"
            >
                ›
            </button>
        </div>
    );
}
