// src/components/project/proyectos.ts

export interface ImagenDetalle {
    url: string;
    descripcion?: string; // Opcional
}

export interface Proyecto {
    id: number;
    titulo: string;
    ubicacion: string;
    categoria: string;
    imagenPrincipal: ImagenDetalle; // Ahora es un objeto
    imagenesProceso: ImagenDetalle[]; // Lista de objetos
    videoYoutube?: string;
    descripcion: string;
    fecha: string;
    destacado?: boolean;
}

export const proyectosData: Proyecto[] = [
    {
        id: 1,
        titulo: "Piscina en Guernica - Proyecto Completo ",
        ubicacion: "Guernica",
        categoria: "Piscinas",
        imagenPrincipal: {
            url: "https://res.cloudinary.com/dmzgla2p5/image/upload/v1766175270/borrar2_d3wwkf.png",
            descripcion: "Resultado final: Piscina terminada con revestimiento azul premium."
        },
        imagenesProceso: [
            {
                url: "https://res.cloudinary.com/dmzgla2p5/image/upload/v1766175224/borrar1_f0yazp.png",
                descripcion: "Etapa inicial: Excavación y armado de la estructura de hierro."
            },
            {
                url: "https://res.cloudinary.com/dmzgla2p5/image/upload/v1766175270/borrar2_d3wwkf.png",
                descripcion: "Etapa Final: Piscina terminada con revestimiento azul premium."
                // Aquí no ponemos descripción para probar que sea opcional

            }
        ],
        videoYoutube: "https://www.youtube.com/embed/OSCnu8WzcGY?si=b879rcHEg4iSEVRt",
        descripcion: "Construcción desde cero de piscina. Incluye muros de concreto, paredes y piso.",
        fecha: "Diciembre 2024",
        destacado: true
    },

    {
        id: 2,
        titulo: "Piscina en Guernica - Proyecto Completo ",
        ubicacion: "Guernica",
        categoria: "Piscinas",
        imagenPrincipal: {
            url: "https://res.cloudinary.com/dmzgla2p5/image/upload/v1766175270/borrar2_d3wwkf.png",
            descripcion: "Resultado final: Piscina terminada con revestimiento azul premium."
        },
        imagenesProceso: [
            {
                url: "https://res.cloudinary.com/dmzgla2p5/image/upload/v1766175224/borrar1_f0yazp.png",
                descripcion: "Etapa inicial: Excavación y armado de la estructura de hierro."
            },
            {
                url: "https://res.cloudinary.com/dmzgla2p5/image/upload/v1766175270/borrar2_d3wwkf.png",
                descripcion: "Etapa Final: Piscina terminada con revestimiento azul premium."
                // Aquí no ponemos descripción para probar que sea opcional

            }
        ],
        videoYoutube: "https://www.youtube.com/embed/OSCnu8WzcGY?si=b879rcHEg4iSEVRt",
        descripcion: "Construcción desde cero de piscina. Incluye muros de concreto, paredes y piso.",
        fecha: "Diciembre 2024",
        destacado: true
    },


];