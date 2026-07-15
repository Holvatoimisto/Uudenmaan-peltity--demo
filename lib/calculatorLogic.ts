export interface CalculatorAnswers {
  roofShape: string | null;
  area: number | null;
  slope: string | null;
  floors: string | null;
  priority: string | null;
  profile: string | null;
  longevity: string | null;
  maintenance: string | null;
  ecoFriendly: string | null;
}

export interface ContactInfo {
  phone: string;
  email: string;
  postalCode: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  consent: boolean;
}

export const STEP_TITLES = [
  "Aloitus",
  "Katon muoto",
  "Pinta-ala",
  "Kaltevuus",
  "Kerrosluku",
  "Tärkein tavoite",
  "Kattoprofiili",
  "Pitkäikäisyys",
  "Helppohoitoisuus",
  "Ympäristöystävällisyys",
  "Yhteystiedot",
  "Tulos",
  "Tarjouspyyntö",
  "Kiitos",
];

export const TOTAL_WIZARD_STEPS = 10;

const BASE_PRICE: Record<string, number> = {
  "Profiilipeltikatto": 90,
  "Tiilikuvioinen peltikatto": 100,
  "Lukkosaumapelti": 120,
  "Konesaumakatto": 145,
};

const SHAPE_FACTOR: Record<string, number> = {
  "Harjakatto": 1.00,
  "Pulpettikatto": 0.95,
  "Aumakatto": 1.15,
};

const SLOPE_FACTOR: Record<string, number> = {
  "Loiva": 0.95,
  "Normaali": 1.00,
  "Jyrkkä": 1.10,
};

const FLOOR_FACTOR: Record<string, number> = {
  "1": 1.00,
  "1,5": 1.05,
  "2": 1.10,
};

const PRIORITY_FACTOR: Record<string, number> = {
  "Toimiva perusratkaisu edullisesti": 0.95,
  "Tasapainoinen ratkaisu": 1.00,
  "Pitkäikäinen ja huoleton ratkaisu": 1.10,
};

const LONGEVITY_FACTOR: Record<string, number> = {
  "Erittäin tärkeää": 1.05,
  "Tärkeää": 1.00,
  "Ei erityisen tärkeää": 0.98,
};

const MAINTENANCE_FACTOR: Record<string, number> = {
  "Erittäin tärkeää": 1.03,
  "Tärkeää": 1.00,
  "Ei erityisen tärkeää": 0.99,
};

const ECO_FACTOR: Record<string, number> = {
  "Erittäin tärkeitä": 1.02,
  "Tärkeitä": 1.00,
  "Ei erityisen tärkeitä": 0.99,
};

export function calculatePrice(answers: CalculatorAnswers): { min: number; max: number } | null {
  if (!answers.area || !answers.roofShape || !answers.slope || !answers.floors || !answers.priority || !answers.profile || !answers.longevity || !answers.maintenance || !answers.ecoFriendly) {
    return null;
  }

  const base = BASE_PRICE[answers.profile] ?? 100;
  const shape = SHAPE_FACTOR[answers.roofShape] ?? 1;
  const slope = SLOPE_FACTOR[answers.slope] ?? 1;
  const floor = FLOOR_FACTOR[answers.floors] ?? 1;
  const priority = PRIORITY_FACTOR[answers.priority] ?? 1;
  const longevity = LONGEVITY_FACTOR[answers.longevity] ?? 1;
  const maintenance = MAINTENANCE_FACTOR[answers.maintenance] ?? 1;
  const eco = ECO_FACTOR[answers.ecoFriendly] ?? 1;

  const total = answers.area * base * shape * slope * floor * priority * longevity * maintenance * eco;

  const min = Math.round((total * 0.92) / 100) * 100;
  const max = Math.round((total * 1.12) / 100) * 100;

  return { min, max };
}

export function formatPrice(value: number): string {
  return value.toLocaleString("fi-FI");
}
