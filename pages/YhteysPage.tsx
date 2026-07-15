import { Phone, Mail, MapPin, Clock, ArrowRight } from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { SectionHeader } from "@/components/SectionHeader";
import { ContactForm } from "@/components/ContactForm";
import { siteConfig } from "@/data/siteConfig";
import { teamMembers, additionalContacts } from "@/data/team";

export function YhteysPage() {
  return (
    <main>
      <HeroSection
        title="Ota yhteyttä"
        subtitle="Yhteystiedot"
        description="Olemme täällä auttamassa kattosi kanssa. Ota yhteyttä puhelimitse, sähköpostitse tai täytä yhteydenottolomake."
        compact
      />

      {/* Contact Info + Form */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left - Contact Info */}
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-stone-500 mb-3">
                Yhteystiedot
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight mb-6">
                Ota yhteyttä tiimiimme
              </h2>
              <p className="text-stone-600 leading-relaxed mb-8">
                Voit ottaa meihin yhteyttä puhelimitse, sähköpostitse tai
                täyttämällä oheisen lomakkeen. Pyrimme vastaamaan
                yhteydenottoihin 24 tunnin kuluessa.
              </p>

              <div className="space-y-5 mb-10">
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-4 p-4 bg-stone-50 rounded-xl hover:bg-stone-100 transition-colors"
                >
                  <div className="w-12 h-12 bg-red-700 rounded-lg flex items-center justify-center">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-stone-500">Puhelin</p>
                    <p className="text-lg font-semibold text-stone-900">
                      {siteConfig.contact.phone}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center gap-4 p-4 bg-stone-50 rounded-xl hover:bg-stone-100 transition-colors"
                >
                  <div className="w-12 h-12 bg-red-700 rounded-lg flex items-center justify-center">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-stone-500">Sähköposti</p>
                    <p className="text-lg font-semibold text-stone-900">
                      {siteConfig.contact.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 bg-stone-50 rounded-xl">
                  <div className="w-12 h-12 bg-red-700 rounded-lg flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-stone-500">Osoite</p>
                    <p className="text-lg font-semibold text-stone-900">
                      {siteConfig.contact.address}
                    </p>
                    <p className="text-xs text-stone-500 mt-1">
                      Verstas: {siteConfig.contact.workshopAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-stone-50 rounded-xl">
                  <div className="w-12 h-12 bg-red-700 rounded-lg flex items-center justify-center">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-stone-500">Aukioloajat</p>
                    <p className="text-lg font-semibold text-stone-900">
                      {siteConfig.contact.hours}
                    </p>
                  </div>
                </div>
              </div>

              {/* Team contacts */}
              <div>
                <h3 className="text-lg font-semibold text-stone-900 mb-4">
                  Vastuuhenkilöt
                </h3>
                <div className="space-y-3">
                  {teamMembers.map((member) => (
                    <div
                      key={member.id}
                      className="flex items-center gap-3 p-3 bg-stone-50 rounded-lg"
                    >
                      <div className="w-10 h-10 rounded-full bg-stone-200 overflow-hidden flex-shrink-0 flex items-center justify-center text-sm font-bold text-stone-600">
                        {member.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-stone-900">
                          {member.name}
                        </p>
                        <p className="text-xs text-stone-500">{member.role}</p>
                        <p className="text-xs text-stone-400">
                          {member.phone}
                        </p>
                      </div>
                    </div>
                  ))}
                  {additionalContacts.map((contact, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 p-3 bg-stone-50 rounded-lg"
                    >
                      <div className="w-10 h-10 rounded-full bg-stone-200 overflow-hidden flex-shrink-0 flex items-center justify-center text-sm font-bold text-stone-600">
                        {contact.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-stone-900">
                          {contact.name}
                        </p>
                        <p className="text-xs text-stone-500">{contact.role}</p>
                        <p className="text-xs text-stone-400">
                          {contact.phone}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right - Form */}
            <div className="bg-stone-50 rounded-xl p-6 lg:p-8 border border-stone-200">
              <h3 className="text-xl font-semibold text-stone-900 mb-2">
                Lähetä viesti
              </h3>
              <p className="text-sm text-stone-600 mb-6">
                Täytä lomake, niin olemme sinuun yhteydessä mahdollisimman pian.
              </p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas + Map Placeholder */}
      <section className="bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <SectionHeader
                title="Toimialueemme"
                subtitle="Palvelemme koko Uudellamaalla"
                align="left"
                className="mb-6"
              />
              <p className="text-stone-600 leading-relaxed mb-6">
                Teemme kattotyöt koko Uudenmaan alueella. Ota yhteyttä, niin
                tarkistamme mahdollisuuden tulla paikan päälle kohteeseesi.
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                {siteConfig.serviceAreas.map((area) => (
                  <span
                    key={area}
                    className="px-4 py-2 bg-white border border-stone-200 rounded-full text-sm font-medium text-stone-700"
                  >
                    {area}
                  </span>
                ))}
                <span className="px-4 py-2 bg-white border border-stone-200 rounded-full text-sm font-medium text-stone-700">
                  Muu Uusimaa
                </span>
              </div>
              <a
                href="/katon-kuntokartoitus"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-stone-700 border border-stone-300 rounded-md hover:bg-white transition-colors"
              >
                Varaa maksuton arviokäynti
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
            <div className="aspect-[4/3] rounded-xl overflow-hidden bg-stone-200 border border-stone-200">
              <img
                src="/images/map-area.jpg"
                alt="Toimialueemme Uudellamaalla"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Assessment CTA */}
      <section className="bg-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4">
            Haluatko keskustella kattosi tilanteesta?
          </h2>
          <p className="text-stone-300 max-w-2xl mx-auto mb-8">
            Varaa maksuton arviokäynti. Saat selkeän arvion kunnosta
            ja tarjouksen jatkotoimenpiteistä.
          </p>
          <a
            href="/katon-kuntokartoitus"
            className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-red-700 bg-white rounded-md hover:bg-stone-100 transition-colors"
          >
            Varaa maksuton arviokäynti
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>
    </main>
  );
}
