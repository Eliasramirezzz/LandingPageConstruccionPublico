import NavBar from "./Nav-bar";

export default function Header() {
    // El Header SOLO se encarga de la posición FIJA. 
    // El fondo (bg-white/bg-transparent) y la sombra los maneja el NavBar.
    return (
        <header className="w-full fixed top-0 left-0 z-50">
            <NavBar />
        </header>
    );
}