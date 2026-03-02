import { BrowserRouter, Routes, Route } from "react-router-dom"; // Importar el router que sirbe para las rutas de navegación, osea paginas que se mueven

import Header from "./components/Header";
import Carousel from "./components/Carousel";
import Main from "./components/Main";
import WhatsAppButton from "./components/WhatsappButton";
import ServiceDetail from "./components/services/ServiceDetail";
import ScrollToTop from "./components/ScrollToTop";
import Contact from "./components/contact/Contact";
import Footer from "./components/Footer";

// Pagina de mantenimiento
import Maintenance from "./components/Maintenance";
const MANTENIMIENTO = false; // true = mantenimiento

function App() {
  if (MANTENIMIENTO) {
    return <Maintenance />;
  }

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Header />
      <Routes>
        {/* HOME */}
        <Route
          path="/"
          element={
            <>
              <Carousel />
              <Main />
              <Contact />
            </>
          }
        />

        {/* DETALLE DE SERVICIO */}
        <Route path="/servicios/:slug" element={<ServiceDetail />} />
      </Routes>

      <Footer />

      <WhatsAppButton />
    </BrowserRouter>
  );
}

export default App;
