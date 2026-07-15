import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { services } from "@/data/services";
import { navigation } from "@/data/navigation";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-stone-900 text-stone-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <img
                src="/images/logo-up-white.png"
                alt="Uudenmaan Peltityö Oy"
                className="h-10 w-auto"
              />
            </Link>
            <p className="text-sm text-stone-400 leading-relaxed mb-6">
              Kattoremontit ja kattotyöt koko Uudellamaalla. Yli 35 vuoden
              kokemuksella toteutamme konesaumakatot, kattoremontit ja
              rakennuspeltityöt omalla verstaallamme Keravalla.
            </p>
            <div className="space-y-3">
              <a
                href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-2 text-sm hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-stone-500" />
                {siteConfig.contact.phone}
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-2 text-sm hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-stone-500" />
                {siteConfig.contact.email}
              </a>
              <div className="flex items-start gap-2 text-sm">
                <MapPin className="w-4 h-4 text-stone-500 mt-0.5" />
                {siteConfig.contact.address}
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4 text-stone-500" />
                {siteConfig.contact.hours}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Sivut
            </h3>
            <ul className="space-y-2.5">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Palvelut
            </h3>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    to={service.href}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Toimialue
            </h3>
            <ul className="space-y-2.5">
              {siteConfig.serviceAreas.slice(0, 6).map((area) => (
                <li key={area} className="text-sm text-stone-400">
                  {area}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Link
                to="/yhteys"
                className="inline-block px-5 py-2.5 text-sm font-semibold text-stone-900 bg-white rounded-md hover:bg-stone-100 transition-colors"
              >
                Ota yhteyttä
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-stone-500">
            &copy; {currentYear} {siteConfig.legalName} (y-tunnus:{" "}
            {siteConfig.yTunnus}). Kaikki oikeudet pidätetään.
          </p>
          <div className="flex items-center gap-6">
            <Link
              to="/yhteys"
              className="text-xs text-stone-500 hover:text-stone-300 transition-colors"
            >
              Tietosuoja
            </Link>
            <span className="text-xs text-stone-600">
              Keravan Vuoden Yrittäjä 2024
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
