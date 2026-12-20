import { Outlet, ScrollRestoration } from "react-router";

import BootcampLeadPopup from "../BootcampLeadPopup.jsx";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";
import SeoManager from "../seo/SeoManager.jsx";

import { useLocation } from "react-router";


export default function RootLayout() {

  const location = useLocation();

  const isJoinPage = location.pathname === "/join" || location.pathname === "/space-forum";
  const isEmbeddedPage = location.pathname === "/unirse-whatsapp";

  return (
    <>
      <SeoManager />
      {!isJoinPage && !isEmbeddedPage && (
        <>
          <a
            href="#contenido-principal"
            className="fixed top-4 left-4 z-[1000] -translate-y-[200%]
              rounded-lg bg-astra-yellow px-5 py-3 font-semibold
              text-brand-ink shadow-lg focus:translate-y-0
              focus:outline-2 focus:outline-offset-2
              focus:outline-brand-ink"
          >
            Saltar al contenido principal
          </a>
          <Navbar />
        </>
      )}

      <main id="contenido-principal" tabIndex={-1}>
        <Outlet />
      </main>
      {!isJoinPage && !isEmbeddedPage && <Footer />}
      <ScrollRestoration />
      {location.pathname === "/" && <BootcampLeadPopup />}
    </>
  );
}
