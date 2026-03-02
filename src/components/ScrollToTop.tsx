import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Componente que fuerza a la ventana a hacer scroll al inicio (0, 0)
 * cada vez que cambia la ruta (pathname).
 */
export default function ScrollToTop() {
    // Obtenemos la ruta actual (pathname)
    const { pathname } = useLocation();

    useEffect(() => {
        // Al detectar un cambio en el pathname (ej: de / a /servicios/construccion),
        // forzamos el scroll al top.
        window.scrollTo(0, 0);

        // Opcionalmente, si quieres un scroll suave:
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: 'smooth'
        });


    }, [pathname]); // Se ejecuta cada vez que el pathname cambia

    // Este componente no renderiza nada, solo maneja el efecto secundario.
    return null;
}