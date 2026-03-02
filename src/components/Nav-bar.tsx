import { useEffect, useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom"; // <-- ¡IMPORTAR ESTO!
// <-- ¡AÑADIDO!

export default function NavBar() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const SCROLL_THRESHOLD = 50;

    // Obtener la ruta actual
    const location = useLocation();
    const navigate = useNavigate(); // <-- Inicializar useNavigate
    const isHomePage = location.pathname === '/'; // TRUE si estamos en la raíz

    // Función que maneja la navegación a una sección específica    
    const handleNavigation = (path: string) => {
        if (!isHomePage) {
            // Si NO estamos en Home, navegamos a Home Y añadimos el hash para el scroll.
            // Esto fuerza a React Router a ir a la página principal y luego dispara el scroll.
            navigate(`/${path}`); // Ej: navigate('/#about')

            // Opcional: Si el scroll no funciona inmediatamente, puedes forzar un pequeño retraso
            // después de la navegación.
            setTimeout(() => {
                const element = document.getElementById(path.replace('#', ''));
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }, 100);

        } else {
            // Si estamos en Home, simplemente confiamos en el comportamiento normal del ancla (hash)
            // que es manejado por el navegador o por los componentes Link.
            // Para asegurar el scroll suave, usamos scrollIntoView si el target existe.
            const element = document.getElementById(path.replace('#', ''));
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
        // Cerrar menú móvil si está abierto
        setOpen(false);
    };

    // Función que maneja el clic en el logo
    const handleLogoClick = () => {
        if (isHomePage) {
            // 1. Si estamos en la página principal (Home):
            // Simplemente hacemos scroll hasta el top de la página.
            window.scrollTo({
                top: 0,
                behavior: 'smooth' // Scroll suave
            });
        } else {
            // 2. Si estamos en cualquier otra página (ej: ServiceDetail):
            // Navegamos al Home (la ruta raíz '/')
            navigate('/');
        }
    };

    useEffect(() => {
        // Función que verifica el scroll (solo se usa en Home)
        const handleScroll = () => {
            setScrolled(window.scrollY > SCROLL_THRESHOLD);
        };

        // Si estamos en la página principal, escuchamos el scroll
        if (isHomePage) {
            window.addEventListener("scroll", handleScroll);
        }

        // Limpieza: importante remover el listener
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };

        // La dependencia es la ruta. Si la ruta cambia, el useEffect se ejecuta y re-evalúa si debe escuchar el scroll.
    }, [isHomePage, location.pathname]);

    // 1. Lógica principal para determinar el estilo del texto y fondo:
    //    - Si NO es la Home (estamos en /servicios/:slug), queremos el estilo sólido.
    //    - Si es la Home, usamos el estado 'scrolled'.
    const isSolidStyle = !isHomePage || scrolled;

    // 2. Clases CSS dinámicas para el NAV
    const navClasses = `
        w-full transition-all duration-300
        ${isSolidStyle
            ? 'bg-white shadow-md' // Estilo SÓLIDO (cuando scrolleamos en Home, o siempre en otra página)
            : 'bg-transparent'  // Estilo TRANSPARENTE (solo al inicio de Home)
        }
    `;

    // Contenedor interno del nav para centrar y aplicar padding
    const innerContainerClasses = "max-w-7xl mx-auto flex items-center justify-between p-4";

    // Determinar el color del texto para el logo y los enlaces
    const textColor = isSolidStyle ? 'text-gray-800' : 'text-white';
    const logoSrc = isSolidStyle ? "/img/icono.png" : "/img/icono2.png";
    const linkColor = isSolidStyle ? 'text-gray-700' : 'text-white';

    // NOTA: El botón Contáctenos usa 'btn-standard' cuando está sólido.
    const contactBtnClasses = isSolidStyle
        ? 'bg-gradient-to-r from-blue-800 to-blue-500 text-white hover:from-blue-800 hover:to-blue-500' // Botón coloreado cuando es sólido
        : 'text-white border border-white hover:bg-blue-700 hover:text-white'; // Botón transparente/blanco al inicio de Home


    return (
        // Aplicamos las clases de fondo y sombra aquí
        <nav className={navClasses}>
            <div className={innerContainerClasses}>

                {/* Logo */}
                <div className="logo flex items-center gap-2 cursor-pointer hover:opacity-50"
                    onClick={handleLogoClick} >
                    <img
                        src={logoSrc}
                        alt="Logo no encontrado"
                        className="w-10 h-10 object-contain"
                    />
                    <span className={`font-bold text-xl ${textColor}`}>MiEmpresa</span>
                </div>

                {/* Botón hamburguesa (color del icono) */}
                <button
                    className={`md:hidden p-2 focus:outline-none ${textColor}`}
                    onClick={() => setOpen(!open)}
                >
                    {/* SVG usa 'currentColor' que heredará el color de 'textColor' */}
                    <svg /* ... tu SVG aquí ... */
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor" // Usar currentColor para heredar
                        className="w-7 h-7"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                    </svg>
                </button>

                {/* Links en PC */}
                <ul className="hidden md:flex gap-6 text-lg">
                    {/* INICIO - (Normalmente es el logo o '/') pero lo incluimos si fuera necesario */}
                    <li>
                        <button
                            onClick={() => handleNavigation('#home')}
                            className={`hover:text-blue-500 ${linkColor} cursor-pointer`}
                        >
                            Inicio
                        </button>
                    </li>

                    {/* NOSOTROS */}
                    <li>
                        <button
                            onClick={() => handleNavigation('#about')}
                            className={`hover:text-blue-500 ${linkColor} cursor-pointer`}
                        >
                            Nosotros
                        </button>
                    </li>

                    {/* SERVICIOS */}
                    <li>
                        <button
                            onClick={() => handleNavigation('#services')}
                            className={`hover:text-blue-500 ${linkColor} cursor-pointer`}
                        >
                            Servicios
                        </button>
                    </li>

                    {/* PROYECTOS*/}
                    <li>
                        <button
                            onClick={() => handleNavigation('#projects')}
                            className={`hover:text-blue-500 ${linkColor} cursor-pointer`}
                        >
                            Proyectos
                        </button>
                    </li>
                </ul>

                {/* Botón en PC */}
                <button
                    onClick={() => handleNavigation('#contact')}
                    className={`hidden md:block ${contactBtnClasses} py-2 px-4 rounded-lg transition cursor-pointer font-bold`}
                >
                    Contáctenos
                </button>

                {/* Menú móvil (cuando open = true) */}
                {open && (
                    <div className="absolute top-full left-0 w-full bg-white shadow-md md:hidden text-gray-800">
                        <ul className="flex flex-col gap-4 p-4 text-lg">
                            {/* Usamos el handler aquí también */}
                            <li><button onClick={() => handleNavigation('#home')}>Inicio</button></li>
                            <li><button onClick={() => handleNavigation('#about')}>Nosotros</button></li>
                            <li><button onClick={() => handleNavigation('#services')}>Servicios</button></li>
                            <li><button onClick={() => handleNavigation('#projects')}>Proyectos</button></li>
                            <li><button onClick={() => handleNavigation('#contact')}
                                className="w-full bg-gradient-to-r from-blue-800 to-blue-500 text-white py-3 px-4 rounded-lg hover:bg-blue-800 transition font-bold">Contáctenos
                            </button></li>
                        </ul>
                    </div>
                )}

            </div>
        </nav >
    );
}