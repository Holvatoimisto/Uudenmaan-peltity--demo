import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, Phone, ChevronDown, ChevronRight } from "lucide-react";
import { serviceCategories } from "@/data/serviceArchitecture";
import { siteConfig } from "@/data/siteConfig";
import { useScrollState } from "@/hooks/useScrollState";

const mainNav = [
  { label: "Etusivu", href: "/" },
  { label: "Toteutukset", href: "/toteutukset" },
  { label: "Yrityksestä", href: "/yrityksesta" },
  { label: "Rahoitus", href: "/rahoitus" },
  { label: "Oppaat", href: "/oppaat" },
  { label: "Yhteys", href: "/yhteys" },
];

interface HeaderProps {
  isHomePage?: boolean;
}

export function Header({ isHomePage = false }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const scrolled = useScrollState(20);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileActiveCategory, setMobileActiveCategory] = useState<string | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Transparent state only on home page when not scrolled
  const isTransparent = isHomePage && !scrolled;

  useEffect(() => {
    setIsOpen(false);
    setMegaOpen(false);
    setMobileServicesOpen(false);
    setMobileActiveCategory(null);
  }, [location.pathname]);

  const isActive = (href: string) => location.pathname === href;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out ${
        isTransparent
          ? "bg-transparent border-b border-transparent shadow-none"
          : "bg-white/95 backdrop-blur-md border-b border-stone-100/80 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <img
              src="/images/logo-up-new.png"
              alt="Uudenmaan Peltityö Oy"
              className={`h-9 lg:h-11 w-auto transition-all duration-300 ${
                isTransparent ? "brightness-0 invert" : ""
              }`}
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            <Link
              to="/"
              className={`px-3 py-2 text-sm font-medium rounded-md transition-all duration-300 ${
                isActive("/")
                  ? isTransparent
                    ? "text-white bg-white/15"
                    : "text-stone-900 bg-stone-100"
                  : isTransparent
                    ? "text-white/85 hover:text-white hover:bg-white/10"
                    : "text-stone-600 hover:text-stone-900 hover:bg-stone-50"
              }`}
            >
              Etusivu
            </Link>

            {/* Palvelut mega menu trigger */}
            <div
              className="relative"
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <button
                className={`flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-all duration-300 ${
                  megaOpen || serviceCategories.some(c => location.pathname === c.href)
                    ? isTransparent
                      ? "text-white bg-white/15"
                      : "text-stone-900 bg-stone-100"
                    : isTransparent
                      ? "text-white/85 hover:text-white hover:bg-white/10"
                      : "text-stone-600 hover:text-stone-900 hover:bg-stone-50"
                }`}
              >
                Palvelut
                <ChevronDown className={`w-4 h-4 transition-transform ${megaOpen ? "rotate-180" : ""} ${isTransparent ? "text-white/70" : ""}`} />
              </button>

              {/* Mega Menu */}
              {megaOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-[720px] bg-white rounded-xl shadow-lg border border-stone-100 py-6 px-6 z-50">
                  <div className="grid grid-cols-3 gap-x-6 gap-y-5">
                    {serviceCategories.map((cat) => (
                      <div key={cat.id}>
                        <p className="text-xs font-semibold uppercase tracking-wider text-stone-400 mb-2">
                          {cat.title}
                        </p>
                        <ul className="space-y-1">
                          {cat.items.map((item) => (
                            <li key={item.name}>
                              <Link
                                to={item.href}
                                className="group flex items-center gap-1 text-sm text-stone-600 hover:text-red-700 transition-colors py-0.5"
                              >
                                {item.name}
                                <ChevronRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {mainNav.slice(1).map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-all duration-300 ${
                  isActive(item.href)
                    ? isTransparent
                      ? "text-white bg-white/15"
                      : "text-stone-900 bg-stone-100"
                    : isTransparent
                      ? "text-white/85 hover:text-white hover:bg-white/10"
                      : "text-stone-600 hover:text-stone-900 hover:bg-stone-50"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA + Phone */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
              className={`flex items-center gap-2 text-sm font-medium transition-colors duration-300 ${
                isTransparent
                  ? "text-white/90 hover:text-white"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              <Phone className={`w-4 h-4 transition-colors duration-300 ${isTransparent ? "text-white/70" : ""}`} />
              {siteConfig.contact.phone}
            </a>
            <button
              onClick={() => navigate("/katon-kuntokartoitus")}
              className={`px-5 py-2.5 text-sm font-semibold rounded-md transition-all duration-300 ${
                isTransparent
                  ? "bg-white text-stone-900 hover:bg-stone-100"
                  : "bg-red-700 text-white hover:bg-red-800"
              }`}
            >
              Varaa arviokäynti
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 rounded-md transition-colors duration-300 ${
              isTransparent
                ? "text-white hover:bg-white/10"
                : "text-stone-600 hover:text-stone-900 hover:bg-stone-100"
            }`}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-stone-100 shadow-lg max-h-[80vh] overflow-y-auto">
          <div className="px-4 py-3 space-y-1">
            <Link
              to="/"
              className={`block px-3 py-2.5 text-sm font-medium rounded-md ${
                isActive("/") ? "bg-stone-100 text-stone-900" : "text-stone-600 hover:bg-stone-50"
              }`}
            >
              Etusivu
            </Link>

            {/* Mobile Palvelut accordion */}
            <div>
              <button
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium text-stone-600 hover:bg-stone-50 rounded-md"
              >
                <span>Palvelut</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`} />
              </button>
              {mobileServicesOpen && (
                <div className="ml-3 space-y-1 mt-1">
                  {serviceCategories.map((cat) => (
                    <div key={cat.id}>
                      <button
                        onClick={() => setMobileActiveCategory(
                          mobileActiveCategory === cat.id ? null : cat.id
                        )}
                        className="w-full flex items-center justify-between px-3 py-2 text-sm font-medium text-stone-500 hover:bg-stone-50 rounded-md"
                      >
                        <span>{cat.title}</span>
                        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${
                          mobileActiveCategory === cat.id ? "rotate-180" : ""
                        }`} />
                      </button>
                      {mobileActiveCategory === cat.id && (
                        <div className="ml-3 space-y-0.5">
                          {cat.items.map((item) => (
                            <Link
                              key={item.name}
                              to={item.href}
                              className="block px-3 py-1.5 text-sm text-stone-600 hover:text-red-700 hover:bg-stone-50 rounded-md"
                            >
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {mainNav.slice(1).map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`block px-3 py-2.5 text-sm font-medium rounded-md ${
                  isActive(item.href)
                    ? "bg-stone-100 text-stone-900"
                    : "text-stone-600 hover:bg-stone-50"
                }`}
              >
                {item.label}
              </Link>
            ))}

            <div className="pt-3 border-t border-stone-100 space-y-3">
              <a
                href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-stone-600"
              >
                <Phone className="w-4 h-4" />
                {siteConfig.contact.phone}
              </a>
              <button
                onClick={() => {
                  navigate("/katon-kuntokartoitus");
                  setIsOpen(false);
                }}
                className="w-full px-5 py-3 text-sm font-semibold text-white bg-red-700 rounded-md hover:bg-red-800"
              >
                Varaa arviokäynti
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
