export default function Maintenance() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center text-center px-6
        bg-gradient-to-b from-gray-400 via-white to-gray-400">
            <h1 className="text-4xl font-black mb-4 animate-bounce">🚧 Sitio en mantenimiento 🚧</h1>
            <p className="text-lg text-gray-600 max-w-xl">
                En este momento estamos realizando mejoras.
            </p>
            <p className="text-lg text-gray-600 max-w-xl animate-pulse"> Volvemos en breve 🙌</p>
        </div>
    );
}
