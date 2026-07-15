import { useState } from "react";
import {
  ArrowRight, ArrowLeft, Check, ChevronRight, CheckCircle2,
} from "lucide-react";
import { calculatePrice, formatPrice } from "@/lib/calculatorLogic";
import type { useCalculator } from "@/hooks/useCalculator";

interface WizardProps {
  calc: ReturnType<typeof useCalculator>;
}

// --- Step 0: Intro ---
function IntroStep({ onStart }: { onStart: () => void }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight leading-tight">
          Laske kattoremonttisi suuntaa-antava hinta minuutissa
        </h2>
        <p className="mt-4 text-sm text-stone-500 leading-relaxed">
          Hintaan vaikuttavat katon koko, muoto, kattoprofiili, kaltevuus ja omat valintasi.
          Tällä laskurilla saat nopeasti suuntaa-antavan hinta-arvion.
        </p>
        <div className="mt-6 space-y-3">
          {[
            { num: "1", text: "Täytä katon perustiedot" },
            { num: "2", text: "Kerro mikä sinulle on tärkeää" },
            { num: "3", text: "Jätä yhteystietosi ja näe hinta-arvio" },
          ].map((item) => (
            <div key={item.num} className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-full bg-red-700 flex items-center justify-center flex-shrink-0">
                <span className="text-xs font-bold text-white">{item.num}</span>
              </div>
              <span className="text-sm text-stone-700">{item.text}</span>
            </div>
          ))}
        </div>
        <button
          onClick={onStart}
          className="mt-8 inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold text-white bg-red-700 rounded-md hover:bg-red-800 transition-colors shadow-sm w-full sm:w-auto justify-center"
        >
          Aloita
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
      <div className="hidden lg:block">
        <img
          src="/images/hero-home.jpg"
          alt="Kattoremontti"
          className="w-full rounded-xl object-cover aspect-[4/3]"
        />
      </div>
    </div>
  );
}

// --- Generic Selectable Option ---
function SelectOption({
  label,
  description,
  selected,
  onClick,
  icon,
  image,
}: {
  label: string;
  description?: string;
  selected: boolean;
  onClick: () => void;
  icon?: React.ReactNode;
  image?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left rounded-xl border-2 p-4 transition-all duration-200 flex items-center gap-4 ${
        selected
          ? "border-red-700 bg-red-50/50 shadow-sm"
          : "border-stone-200 hover:border-stone-300 hover:bg-stone-50"
      }`}
    >
      {image && (
        <img src={image} alt={label} className="w-16 h-16 rounded-lg object-cover flex-shrink-0" />
      )}
      {icon && !image && <div className="flex-shrink-0">{icon}</div>}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className={`text-sm font-semibold ${selected ? "text-red-800" : "text-stone-900"}`}>
            {label}
          </span>
        </div>
        {description && (
          <p className="text-xs text-stone-500 mt-0.5 leading-relaxed">{description}</p>
        )}
      </div>
      <div
        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
          selected ? "border-red-700 bg-red-700" : "border-stone-300"
        }`}
      >
        {selected && <Check className="w-3.5 h-3.5 text-white" />}
      </div>
    </button>
  );
}

// --- Step header ---
function StepHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="text-center mb-8">
      <h3 className="text-xl sm:text-2xl font-bold text-stone-900">{title}</h3>
      {subtitle && <p className="mt-2 text-sm text-stone-500">{subtitle}</p>}
    </div>
  );
}

// --- Navigation ---
function NavButtons({
  onNext,
  onPrev,
  canNext,
  nextLabel = "Jatka",
  isLast = false,
}: {
  onNext: () => void;
  onPrev: () => void;
  canNext: boolean;
  nextLabel?: string;
  isLast?: boolean;
}) {
  return (
    <div className="flex items-center justify-between mt-8 pt-6 border-t border-stone-100">
      <button
        onClick={onPrev}
        className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-stone-500 hover:text-stone-800 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Takaisin
      </button>
      <button
        onClick={onNext}
        disabled={!canNext}
        className={`inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold rounded-md transition-colors ${
          canNext
            ? isLast
              ? "text-white bg-red-700 hover:bg-red-800 shadow-sm"
              : "text-white bg-red-700 hover:bg-red-800 shadow-sm"
            : "text-stone-400 bg-stone-100 cursor-not-allowed"
        }`}
      >
        {nextLabel}
        {!isLast && <ArrowRight className="w-4 h-4" />}
      </button>
    </div>
  );
}

// --- Wizard Content ---
export function CalculatorWizard({ calc }: WizardProps) {
  const { answers, contact, setAnswer, setContactField, next, prev, goTo, step, submit } = calc;
  const [areaSlider, setAreaSlider] = useState(answers.area ?? 140);

  // Step 0: Intro
  if (step === 0) {
    return <IntroStep onStart={() => goTo(1)} />;
  }

  // Step 1: Roof shape
  if (step === 1) {
    const options = [
      { label: "Harjakatto", image: "/images/roof-harja.jpg" },
      { label: "Pulpettikatto", image: "/images/roof-pulpetti.jpg" },
      { label: "Aumakatto", image: "/images/roof-auma.jpg" },
    ];
    return (
      <div>
        <StepHeader title="Valitse katon muoto" subtitle="Valitse kohteeseesi parhaiten sopiva kattomuoto." />
        <div className="space-y-3 max-w-lg mx-auto">
          {options.map((opt) => (
            <SelectOption
              key={opt.label}
              label={opt.label}
              selected={answers.roofShape === opt.label}
              onClick={() => setAnswer("roofShape", opt.label)}
              image={opt.image}
            />
          ))}
        </div>
        <NavButtons onNext={next} onPrev={() => goTo(0)} canNext={!!answers.roofShape} />
      </div>
    );
  }

  // Step 2: Area slider
  if (step === 2) {
    return (
      <div>
        <StepHeader title="Katon pinta-ala" subtitle="Arvioi katon pinta-ala. Riittää, että valitset suuruusluokan." />
        <div className="max-w-lg mx-auto">
          <div className="text-center mb-8">
            <span className="text-4xl font-bold text-stone-900">{areaSlider}</span>
            <span className="text-lg text-stone-500 ml-1">m²</span>
          </div>
          <input
            type="range"
            min={80}
            max={350}
            step={5}
            value={areaSlider}
            onChange={(e) => {
              const val = Number(e.target.value);
              setAreaSlider(val);
              setAnswer("area", val);
            }}
            className="w-full h-2 bg-stone-200 rounded-full appearance-none cursor-pointer accent-red-700"
          />
          <div className="flex justify-between text-xs text-stone-400 mt-2">
            <span>80 m²</span>
            <span>350 m²</span>
          </div>
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {[100, 120, 140, 160, 180, 200].map((val) => (
              <button
                key={val}
                onClick={() => {
                  setAreaSlider(val);
                  setAnswer("area", val);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-colors ${
                  areaSlider === val
                    ? "border-red-700 bg-red-50 text-red-800"
                    : "border-stone-200 text-stone-500 hover:border-stone-300"
                }`}
              >
                {val} m²
              </button>
            ))}
          </div>
        </div>
        <NavButtons onNext={next} onPrev={prev} canNext={!!answers.area} />
      </div>
    );
  }

  // Step 3: Slope
  if (step === 3) {
    const options = [
      { label: "Loiva", description: "Alle 1:3 (alle 18°) — matala kaltevuus" },
      { label: "Normaali", description: "1:3–1:1.5 (18°–33°) — tyypillinen suomalainen katto" },
      { label: "Jyrkkä", description: "Yli 1:1.5 (yli 33°) — jyrkkä kaltevuus" },
    ];
    return (
      <div>
        <StepHeader title="Katon kaltevuus" subtitle="Katon kaltevuus kertoo, kuinka jyrkkä katto on." />
        <div className="space-y-3 max-w-lg mx-auto">
          {options.map((opt) => (
            <SelectOption
              key={opt.label}
              label={opt.label}
              description={opt.description}
              selected={answers.slope === opt.label}
              onClick={() => setAnswer("slope", opt.label)}
            />
          ))}
        </div>
        <NavButtons onNext={next} onPrev={prev} canNext={!!answers.slope} />
      </div>
    );
  }

  // Step 4: Floors
  if (step === 4) {
    const options = [
      { label: "1", description: "Yksikerroksinen talo" },
      { label: "1,5", description: "1,5 kerrosta" },
      { label: "2", description: "Kaksikerroksinen talo" },
    ];
    return (
      <div>
        <StepHeader title="Kerrosten lukumäärä" subtitle="Kerrosluku vaikuttaa työn vaativuuteen." />
        <div className="space-y-3 max-w-lg mx-auto">
          {options.map((opt) => (
            <SelectOption
              key={opt.label}
              label={opt.label}
              description={opt.description}
              selected={answers.floors === opt.label}
              onClick={() => setAnswer("floors", opt.label)}
            />
          ))}
        </div>
        <NavButtons onNext={next} onPrev={prev} canNext={!!answers.floors} />
      </div>
    );
  }

  // Step 5: Priority
  if (step === 5) {
    const options = [
      { label: "Toimiva perusratkaisu edullisesti", description: "Hyvä ja selkeä ratkaisu, kun tärkeintä on saada toimiva lopputulos järkevällä hinnalla." },
      { label: "Tasapainoinen ratkaisu", description: "Hyvä tasapaino hinnan, kestävyyden ja ulkonäön välillä." },
      { label: "Pitkäikäinen ja huoleton ratkaisu", description: "Kun tärkeintä on pitkä käyttöikä, laadukas toteutus ja mahdollisimman huoleton ratkaisu." },
    ];
    return (
      <div>
        <StepHeader title="Mikä on sinulle tärkeintä kattoremontissa?" />
        <div className="space-y-3 max-w-lg mx-auto">
          {options.map((opt) => (
            <SelectOption
              key={opt.label}
              label={opt.label}
              description={opt.description}
              selected={answers.priority === opt.label}
              onClick={() => setAnswer("priority", opt.label)}
            />
          ))}
        </div>
        <NavButtons onNext={next} onPrev={prev} canNext={!!answers.priority} />
      </div>
    );
  }

  // Step 6: Profile
  if (step === 6) {
    const options = [
      { label: "Konesaumakatto", description: "Perinteinen ja kestävä seisomasaumakatto, jopa 100 vuoden käyttöiällä.", image: "/images/profile-konesauma.jpg" },
      { label: "Lukkosaumapelti", description: "Nopea asentaa ja tyylikäs lopputulos.", image: "/images/profile-lukkosauma.jpg" },
      { label: "Profiilipeltikatto", description: "Kustannustehokas ja kestävä valinta.", image: "/images/profile-profiili.jpg" },
      { label: "Tiilikuvioinen peltikatto", description: "Perinteisen tiilikaton näköä pellillä.", image: "/images/profile-tiilikuvio.jpg" },
    ];
    return (
      <div>
        <StepHeader title="Valitse kattoprofiili" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl mx-auto">
          {options.map((opt) => (
            <button
              key={opt.label}
              onClick={() => setAnswer("profile", opt.label)}
              className={`rounded-xl border-2 p-4 text-left transition-all duration-200 ${
                answers.profile === opt.label
                  ? "border-red-700 bg-red-50/50 shadow-sm"
                  : "border-stone-200 hover:border-stone-300 hover:bg-stone-50"
              }`}
            >
              <img src={opt.image} alt={opt.label} className="w-full h-24 object-cover rounded-lg mb-3" />
              <div className="flex items-center justify-between">
                <span className={`text-sm font-semibold ${answers.profile === opt.label ? "text-red-800" : "text-stone-900"}`}>
                  {opt.label}
                </span>
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    answers.profile === opt.label ? "border-red-700 bg-red-700" : "border-stone-300"
                  }`}
                >
                  {answers.profile === opt.label && <Check className="w-3 h-3 text-white" />}
                </div>
              </div>
              {opt.description && <p className="text-xs text-stone-500 mt-1 leading-relaxed">{opt.description}</p>}
            </button>
          ))}
        </div>
        <NavButtons onNext={next} onPrev={prev} canNext={!!answers.profile} />
      </div>
    );
  }

  // Step 7: Longevity
  if (step === 7) {
    const options = ["Erittäin tärkeää", "Tärkeää", "Ei erityisen tärkeää"];
    return (
      <div>
        <StepHeader title="Kuinka tärkeää katon pitkäikäisyys on sinulle?" />
        <div className="space-y-3 max-w-lg mx-auto">
          {options.map((opt) => (
            <SelectOption
              key={opt}
              label={opt}
              selected={answers.longevity === opt}
              onClick={() => setAnswer("longevity", opt)}
            />
          ))}
        </div>
        <NavButtons onNext={next} onPrev={prev} canNext={!!answers.longevity} />
      </div>
    );
  }

  // Step 8: Maintenance
  if (step === 8) {
    const options = ["Erittäin tärkeää", "Tärkeää", "Ei erityisen tärkeää"];
    return (
      <div>
        <StepHeader title="Kuinka tärkeää katon ja sadevesijärjestelmän helppohoitoisuus on sinulle?" />
        <div className="space-y-3 max-w-lg mx-auto">
          {options.map((opt) => (
            <SelectOption
              key={opt}
              label={opt}
              selected={answers.maintenance === opt}
              onClick={() => setAnswer("maintenance", opt)}
            />
          ))}
        </div>
        <NavButtons onNext={next} onPrev={prev} canNext={!!answers.maintenance} />
      </div>
    );
  }

  // Step 9: Eco-friendly
  if (step === 9) {
    const options = ["Erittäin tärkeitä", "Tärkeitä", "Ei erityisen tärkeitä"];
    return (
      <div>
        <StepHeader title="Kuinka tärkeitä ympäristöystävälliset materiaalit ovat sinulle?" />
        <div className="space-y-3 max-w-lg mx-auto">
          {options.map((opt) => (
            <SelectOption
              key={opt}
              label={opt}
              selected={answers.ecoFriendly === opt}
              onClick={() => setAnswer("ecoFriendly", opt)}
            />
          ))}
        </div>
        <NavButtons onNext={next} onPrev={prev} canNext={!!answers.ecoFriendly} />
      </div>
    );
  }

  // Step 10: Contact info
  if (step === 10) {
    const canProceed = contact.phone.trim().length >= 7 && contact.email.includes("@") && contact.postalCode.trim().length >= 4 && contact.consent;
    return (
      <div>
        <StepHeader title="Yhteystietosi" subtitle="Täytä yhteystietosi, niin lähetämme sinulle hinta-arvion." />
        <div className="max-w-lg mx-auto space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-stone-500 mb-1">Etunimi</label>
              <input
                type="text"
                value={contact.firstName}
                onChange={(e) => setContactField("firstName", e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-700/20 focus:border-red-700 transition-colors"
                placeholder="Matti"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-500 mb-1">Sukunimi</label>
              <input
                type="text"
                value={contact.lastName}
                onChange={(e) => setContactField("lastName", e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-700/20 focus:border-red-700 transition-colors"
                placeholder="Meikäläinen"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-stone-500 mb-1">Puhelinnumero *</label>
            <input
              type="tel"
              value={contact.phone}
              onChange={(e) => setContactField("phone", e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-700/20 focus:border-red-700 transition-colors"
              placeholder="040 123 4567"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-stone-500 mb-1">Sähköpostiosoite *</label>
            <input
              type="email"
              value={contact.email}
              onChange={(e) => setContactField("email", e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-700/20 focus:border-red-700 transition-colors"
              placeholder="matti@esimerkki.fi"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-stone-500 mb-1">Katuosoite</label>
              <input
                type="text"
                value={contact.address}
                onChange={(e) => setContactField("address", e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-700/20 focus:border-red-700 transition-colors"
                placeholder="Katutie 1"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-500 mb-1">Postinumero *</label>
              <input
                type="text"
                value={contact.postalCode}
                onChange={(e) => setContactField("postalCode", e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-700/20 focus:border-red-700 transition-colors"
                placeholder="04250"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-stone-500 mb-1">Kaupunki / kunta</label>
            <input
              type="text"
              value={contact.city}
              onChange={(e) => setContactField("city", e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-700/20 focus:border-red-700 transition-colors"
              placeholder="Kerava"
            />
          </div>
          <label className="flex items-start gap-3 cursor-pointer pt-2">
            <input
              type="checkbox"
              checked={contact.consent}
              onChange={(e) => setContactField("consent", e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded border-stone-300 text-red-700 focus:ring-red-700/20"
            />
            <span className="text-xs text-stone-500 leading-relaxed">
              Hyväksyn, että Uudenmaan Peltityö voi käsitellä antamiani tietoja yhteydenottoa ja tarjouspyyntöä varten. *
            </span>
          </label>
        </div>
        <NavButtons onNext={next} onPrev={prev} canNext={canProceed} nextLabel="Näe hinta-arvio" />
      </div>
    );
  }

  // Step 11: Result
  if (step === 11) {
    const price = calculatePrice(answers);
    const summary = [
      { label: "Kattomuoto", value: answers.roofShape },
      { label: "Pinta-ala", value: `${answers.area} m²` },
      { label: "Kaltevuus", value: answers.slope },
      { label: "Kerrokset", value: answers.floors },
      { label: "Tärkein tavoite", value: answers.priority },
      { label: "Profiili", value: answers.profile },
      { label: "Pitkäikäisyys", value: answers.longevity },
      { label: "Helppohoitoisuus", value: answers.maintenance },
      { label: "Ympäristöystävällisyys", value: answers.ecoFriendly },
    ];

    return (
      <div>
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-stone-900">Hinta-arvio</h3>
          <p className="mt-2 text-sm text-stone-500 max-w-md mx-auto">
            Tämä on valintojesi perusteella laskettu suuntaa-antava arvio. Lopullinen hinta tarkentuu kohteen arvioinnin ja yksityiskohtien perusteella.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Price */}
          <div>
            {price && (
              <div className="text-center lg:text-left">
                <div className="inline-block">
                  <span className="text-4xl sm:text-5xl font-bold text-stone-900">
                    {formatPrice(price.min)} €
                  </span>
                  <span className="text-xl text-stone-400 mx-2">—</span>
                  <span className="text-4xl sm:text-5xl font-bold text-stone-900">
                    {formatPrice(price.max)} €
                  </span>
                </div>
                <p className="mt-2 text-xs text-stone-400">Hinta sisältää arvonlisäveron 25,5 %</p>
              </div>
            )}

            <button
              onClick={() => goTo(12)}
              className="mt-6 inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold text-white bg-red-700 rounded-md hover:bg-red-800 transition-colors shadow-sm w-full sm:w-auto justify-center"
            >
              Pyydä tarkka tarjous
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => goTo(1)}
              className="mt-3 block text-sm text-stone-500 hover:text-red-700 transition-colors"
            >
              Palaa muokkaamaan valintoja
            </button>

            {/* Tax deduction */}
            <div className="mt-6 p-4 bg-stone-50 rounded-xl border border-stone-100">
              <p className="text-xs font-semibold text-stone-700 mb-1">Kotitalousvähennys</p>
              <p className="text-xs text-stone-500 leading-relaxed">
                Voit mahdollisesti hyödyntää kotitalousvähennystä työn osuuden osalta. Lopullinen vähennyksen määrä riippuu kohteesta, työn osuudesta ja ajantasaisista verotusehdoista.
              </p>
              <p className="text-xs text-stone-400 mt-1">Tarkista ajantasaiset ehdot verottajalta.</p>
            </div>

            {/* Financing */}
            <div className="mt-4 p-4 bg-stone-50 rounded-xl border border-stone-100">
              <p className="text-xs font-semibold text-stone-700 mb-1">Rahoitusmahdollisuus</p>
              <p className="text-xs text-stone-500 leading-relaxed">
                Kattoremontin voi toteuttaa myös rahoituksella. Kysy lisää, niin katsotaan kohteeseesi sopiva vaihtoehto.
              </p>
              <a href="/rahoitus" className="inline-flex items-center gap-1 mt-2 text-xs font-medium text-red-700 hover:text-red-800 transition-colors">
                Lue lisää rahoituksesta <ChevronRight className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Summary */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-stone-400 mb-3">Valintojesi yhteenveto</p>
            <div className="space-y-2">
              {summary.map((item) => (
                <div key={item.label} className="flex justify-between items-center py-2 border-b border-stone-100">
                  <span className="text-xs text-stone-500">{item.label}</span>
                  <span className="text-xs font-medium text-stone-800">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mt-8 pt-6 border-t border-stone-100">
          <button onClick={prev} className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-stone-500 hover:text-stone-800 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Takaisin
          </button>
        </div>
      </div>
    );
  }

  // Step 12: Offer request
  if (step === 12) {
    return (
      <div>
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-stone-900">Jätä tarjouspyyntö ja saat tarkan hinnan</h3>
          <p className="mt-2 text-sm text-stone-500 max-w-md mx-auto">
            Pyydä asiantuntijamme arvioimaan kohteesi. Saat tarkemman hinnan ja selkeän ehdotuksen juuri sinun kattoremonttiisi.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form */}
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-stone-500 mb-1">Etunimi</label>
                <input
                  type="text"
                  value={contact.firstName}
                  onChange={(e) => setContactField("firstName", e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-700/20 focus:border-red-700"
                  placeholder="Matti"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-500 mb-1">Sukunimi</label>
                <input
                  type="text"
                  value={contact.lastName}
                  onChange={(e) => setContactField("lastName", e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-700/20 focus:border-red-700"
                  placeholder="Meikäläinen"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-500 mb-1">Puhelinnumero *</label>
              <input
                type="tel"
                value={contact.phone}
                onChange={(e) => setContactField("phone", e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-700/20 focus:border-red-700"
                placeholder="040 123 4567"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-500 mb-1">Sähköpostiosoite *</label>
              <input
                type="email"
                value={contact.email}
                onChange={(e) => setContactField("email", e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-700/20 focus:border-red-700"
                placeholder="matti@esimerkki.fi"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-stone-500 mb-1">Katuosoite</label>
                <input
                  type="text"
                  value={contact.address}
                  onChange={(e) => setContactField("address", e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-700/20 focus:border-red-700"
                  placeholder="Katutie 1"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-500 mb-1">Postinumero *</label>
                <input
                  type="text"
                  value={contact.postalCode}
                  onChange={(e) => setContactField("postalCode", e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-700/20 focus:border-red-700"
                  placeholder="04250"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-500 mb-1">Kaupunki / kunta</label>
              <input
                type="text"
                value={contact.city}
                onChange={(e) => setContactField("city", e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-700/20 focus:border-red-700"
                placeholder="Kerava"
              />
            </div>
            <label className="flex items-start gap-3 cursor-pointer pt-2">
              <input
                type="checkbox"
                checked={contact.consent}
                onChange={(e) => setContactField("consent", e.target.checked)}
                className="mt-0.5 w-4 h-4 rounded border-stone-300 text-red-700 focus:ring-red-700/20"
              />
              <span className="text-xs text-stone-500 leading-relaxed">
                Hyväksyn, että Uudenmaan Peltityö voi käsitellä antamiani tietoja yhteydenottoa ja tarjouspyyntöä varten. *
              </span>
            </label>

            <button
              onClick={submit}
              disabled={!contact.phone.trim() || !contact.email.includes("@") || !contact.postalCode.trim() || !contact.consent}
              className="mt-4 inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold text-white bg-red-700 rounded-md hover:bg-red-800 transition-colors shadow-sm disabled:opacity-40 disabled:cursor-not-allowed w-full sm:w-auto justify-center"
            >
              Pyydä tarjous
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Summary */}
          <div className="bg-stone-50 rounded-xl p-5 border border-stone-100">
            <p className="text-xs font-semibold uppercase tracking-wider text-stone-400 mb-3">Valintojesi yhteenveto</p>
            {(() => {
              const price = calculatePrice(answers);
              return (
                <>
                  {price && (
                    <div className="mb-4 pb-4 border-b border-stone-200">
                      <p className="text-xs text-stone-500">Hinta-arvio</p>
                      <p className="text-lg font-bold text-stone-900">
                        {formatPrice(price.min)} € — {formatPrice(price.max)} €
                      </p>
                    </div>
                  )}
                </>
              );
            })()}
            <div className="space-y-2">
              {[
                { label: "Kattomuoto", value: answers.roofShape },
                { label: "Pinta-ala", value: `${answers.area} m²` },
                { label: "Profiili", value: answers.profile },
              ].map((item) => (
                <div key={item.label} className="flex justify-between text-xs">
                  <span className="text-stone-500">{item.label}</span>
                  <span className="font-medium text-stone-800">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6">
          <button onClick={prev} className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-stone-500 hover:text-stone-800 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Takaisin
          </button>
        </div>
      </div>
    );
  }

  // Step 13: Thank you
  return (
    <div className="text-center py-8">
      <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-6">
        <CheckCircle2 className="w-8 h-8 text-red-700" />
      </div>
      <h3 className="text-2xl font-bold text-stone-900">Kiitos, pyyntösi on vastaanotettu</h3>
      <p className="mt-3 text-sm text-stone-500 max-w-md mx-auto">
        Olemme sinuun yhteydessä mahdollisimman pian. Asiantuntijamme arvioi kohteesi ja laatii sinulle selkeän ehdotuksen.
      </p>
      <button
        onClick={calc.close}
        className="mt-8 inline-flex items-center gap-2 px-8 py-3 text-sm font-semibold text-stone-700 bg-stone-100 rounded-md hover:bg-stone-200 transition-colors"
      >
        Palaa etusivulle
      </button>
    </div>
  );
}
