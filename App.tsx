import { Routes, Route, useLocation } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  HomePage,
  KattoremonttiPage,
  KatonKorjausPage,
  KatonKuntokartoitusPage,
  ToteutuksetPage,
  YrityksestaPage,
  RahoitusPage,
  OppaatPage,
  YhteysPage,
} from "@/pages";
import { ScrollToTop } from "@/components/ScrollToTop";

export default function App() {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  return (
    <>
      <ScrollToTop />
      <Header isHomePage={isHomePage} />
      <div className={isHomePage ? "" : "pt-16 lg:pt-20"}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/kattoremontti" element={<KattoremonttiPage />} />
          <Route path="/katon-korjaus" element={<KatonKorjausPage />} />
          <Route path="/katon-kuntokartoitus" element={<KatonKuntokartoitusPage />} />
          <Route path="/toteutukset" element={<ToteutuksetPage />} />
          <Route path="/yrityksesta" element={<YrityksestaPage />} />
          <Route path="/rahoitus" element={<RahoitusPage />} />
          <Route path="/oppaat" element={<OppaatPage />} />
          <Route path="/yhteys" element={<YhteysPage />} />
        </Routes>
      </div>
      <Footer />
    </>
  );
}
