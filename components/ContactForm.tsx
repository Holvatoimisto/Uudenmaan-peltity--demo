import { useState } from "react";
import { Send, CheckCircle, User, Mail, Phone, MapPin, MessageSquare, Home } from "lucide-react";

interface ContactFormProps {
  variant?: "default" | "assessment";
  showRoofType?: boolean;
  showAddress?: boolean;
}

export function ContactForm({
  variant = "default",
  showRoofType = false,
  showAddress = false,
}: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    roofType: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (submitted) {
    return (
      <div className="bg-stone-50 rounded-xl p-8 lg:p-10 text-center">
        <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-stone-900 mb-3">
          Kiitos yhteydenotosta!
        </h3>
        <p className="text-stone-600 leading-relaxed">
          Olemme sinuun yhteydessä mahdollisimman pian. Yleensä vastaamme
          arviopyyntöihin 24 tunnin kuluessa.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-stone-700 mb-1.5">
          Nimi
        </label>
        <div className="relative">
          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
          <input
            type="text"
            id="name"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full pl-10 pr-4 py-3 text-sm border border-stone-300 rounded-md focus:outline-none focus:ring-2 focus:ring-stone-400 focus:border-transparent"
            placeholder="Etunimi Sukunimi"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-stone-700 mb-1.5">
            Sähköposti
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input
              type="email"
              id="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-3 text-sm border border-stone-300 rounded-md focus:outline-none focus:ring-2 focus:ring-stone-400 focus:border-transparent"
              placeholder="sähköposti@esimerkki.fi"
            />
          </div>
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-stone-700 mb-1.5">
            Puhelin
          </label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input
              type="tel"
              id="phone"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-3 text-sm border border-stone-300 rounded-md focus:outline-none focus:ring-2 focus:ring-stone-400 focus:border-transparent"
              placeholder="040 123 4567"
            />
          </div>
        </div>
      </div>

      {showAddress && (
        <div>
          <label htmlFor="address" className="block text-sm font-medium text-stone-700 mb-1.5">
            Kohteen osoite
          </label>
          <div className="relative">
            <Home className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input
              type="text"
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-3 text-sm border border-stone-300 rounded-md focus:outline-none focus:ring-2 focus:ring-stone-400 focus:border-transparent"
              placeholder="Kadunnimi 1, 00100 Helsinki"
            />
          </div>
        </div>
      )}

      {showRoofType && (
        <div>
          <label htmlFor="roofType" className="block text-sm font-medium text-stone-700 mb-1.5">
            Kattotyyppi
          </label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <select
              id="roofType"
              name="roofType"
              value={formData.roofType}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-3 text-sm border border-stone-300 rounded-md focus:outline-none focus:ring-2 focus:ring-stone-400 focus:border-transparent appearance-none bg-white"
            >
              <option value="">Valitse kattotyyppi</option>
              <option value="tiili">Tiilikatto</option>
              <option value="pelti">Peltikatto</option>
              <option value="huopa">Huopakatto</option>
              <option value="muu">Muu / En tiedä</option>
            </select>
          </div>
        </div>
      )}

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-stone-700 mb-1.5">
          Viesti
        </label>
        <div className="relative">
          <MessageSquare className="absolute left-3 top-3 w-4 h-4 text-stone-400" />
          <textarea
            id="message"
            name="message"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            className="w-full pl-10 pr-4 py-3 text-sm border border-stone-300 rounded-md focus:outline-none focus:ring-2 focus:ring-stone-400 focus:border-transparent resize-none"
            placeholder="Kerro katon tilanteesta tai kysy lisää..."
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-stone-800 rounded-md hover:bg-stone-700 transition-colors"
      >
        <Send className="w-4 h-4" />
        {variant === "assessment"
          ? "Lähetä arviopyyntö"
          : "Lähetä viesti"}
      </button>

      <p className="text-xs text-stone-500 text-center">
        Ei sitoutumista. Käsittelemme tietosi luottamuksellisesti.
      </p>
    </form>
  );
}
