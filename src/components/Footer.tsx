export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* COLUMNA 1: Sobre la Empresa */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-blue-500">
              Ariel Construcciones
            </h3>
            <p className="text-gray-400 leading-relaxed mb-6">
              Especialistas en construcción de piscinas, viviendas y refacciones
              en general. Calidad y compromiso en cada m2.
            </p>
            <div className="flex gap-4">
              {/* Iconos de Redes (puedes poner links reales) */}
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors"
              >
                <img src="\img\Ico_Face.png" alt="Facebook" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors"
              >
                <img src="\img\Ico_Inst.png" alt="Instagram" />
              </a>
            </div>
          </div>

          {/* COLUMNA 2: Enlaces Rápidos */}
          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-wider">
              Navegación
            </h4>
            <ul className="space-y-4 text-gray-400">
              <li>
                <a
                  href="#home"
                  className="hover:text-blue-500 transition-colors"
                >
                  Inicio
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="hover:text-blue-500 transition-colors"
                >
                  Sobre Nosotros
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-blue-500 transition-colors"
                >
                  Servicios
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  className="hover:text-blue-500 transition-colors"
                >
                  Proyectos
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-blue-500 transition-colors"
                >
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* COLUMNA 3: Contacto Directo */}
          <div>
            <h4 className="text-lg font-bold mb-6 uppercase tracking-wider">
              Contacto
            </h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-center gap-3">
                <span>📍</span> Guernica, Buenos Aires
              </li>
              <li className="flex items-center gap-3">
                <span>📞</span> + tu numero
              </li>
              <li className="flex items-center gap-3">
                <span>✉️</span> correoOpcional@gmail.com
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-gray-800 mb-8" />

        {/* COPYRIGHT */}
        <div className="flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm gap-4">
          <p>© {year} Ariel Construcciones. Todos los derechos reservados.</p>
          <p className="flex justify-center items-center mr-5">
            Desarrollado por
            <span className="text-white font-medium ml-2">Ramirez Elias</span>
            <img
              src="\img\LogoERH.png"
              alt="Chaco-Prcia Roque Saenz Peña"
              className="w-20 h-10 mr-10"
            />
          </p>
        </div>
      </div>
    </footer>
  );
}
