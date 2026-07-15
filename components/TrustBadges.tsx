import { Shield, FileText, Clock, MapPin, User, CheckCircle } from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  "Maksuton arviokäynti": CheckCircle,
  "Selkeä urakkasuunnitelma": FileText,
  "Sovittu aikataulu": Clock,
  "Paikallinen palvelu": MapPin,
  "Henkilökohtainen yhteyshenkilö": User,
  "Arvio ilman sitoutumista": Shield,
};

interface TrustBadgesProps {
  badges?: string[];
  columns?: 3 | 4 | 6;
  light?: boolean;
}

export function TrustBadges({
  badges = [
    "Maksuton arviokäynti",
    "Selkeä urakkasuunnitelma",
    "Sovittu aikataulu",
    "Paikallinen palvelu",
    "Henkilökohtainen yhteyshenkilö",
    "Arvio ilman sitoutumista",
  ],
  columns = 6,
  light = false,
}: TrustBadgesProps) {
  const colClass =
    columns === 3
      ? "grid-cols-1 sm:grid-cols-3"
      : columns === 4
      ? "grid-cols-2 sm:grid-cols-4"
      : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6";

  return (
    <div className={`grid ${colClass} gap-4`}>
      {badges.map((badge) => {
        const Icon = iconMap[badge] || Shield;
        return (
          <div
            key={badge}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg ${
              light ? "bg-stone-50" : "bg-white/10 backdrop-blur-sm"
            }`}
          >
            <Icon
              className={`w-5 h-5 flex-shrink-0 ${
                light ? "text-stone-600" : "text-white/80"
              }`}
            />
            <span
              className={`text-sm font-medium ${
                light ? "text-stone-700" : "text-white/90"
              }`}
            >
              {badge}
            </span>
          </div>
        );
      })}
    </div>
  );
}
