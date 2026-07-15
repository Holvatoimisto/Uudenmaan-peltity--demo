import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Home, Wrench, ClipboardCheck, Shield, Layers } from "lucide-react";
import type { Service } from "@/data/services";

const iconMap: Record<string, React.ElementType> = {
  Home,
  Wrench,
  ClipboardCheck,
  Shield,
  Layers,
};

interface ServiceCardProps {
  service: Service;
  variant?: "default" | "compact";
}

export function ServiceCard({ service, variant = "default" }: ServiceCardProps) {
  const navigate = useNavigate();
  const Icon = iconMap[service.icon] || Home;

  if (variant === "compact") {
    return (
      <div
        onClick={() => navigate(service.href)}
        className="group cursor-pointer bg-white rounded-xl border border-stone-200 p-6 hover:border-stone-300 hover:shadow-md transition-all"
      >
        <div className="w-12 h-12 rounded-lg bg-stone-100 flex items-center justify-center mb-4 group-hover:bg-stone-200 transition-colors">
          <Icon className="w-6 h-6 text-stone-700" />
        </div>
        <h3 className="text-lg font-semibold text-stone-900 mb-2">
          {service.title}
        </h3>
        <p className="text-sm text-stone-600 leading-relaxed mb-4">
          {service.shortDescription}
        </p>
        <span className="inline-flex items-center gap-1 text-sm font-medium text-stone-700 group-hover:text-stone-900">
          Lue lisää
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    );
  }

  return (
    <div
      onClick={() => navigate(service.href)}
      className="group cursor-pointer bg-white rounded-xl border border-stone-200 overflow-hidden hover:border-stone-300 hover:shadow-md transition-all"
    >
      <div className="aspect-[16/10] bg-stone-100 overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-6">
        <div className="w-10 h-10 rounded-lg bg-stone-100 flex items-center justify-center mb-3">
          <Icon className="w-5 h-5 text-stone-700" />
        </div>
        <h3 className="text-xl font-semibold text-stone-900 mb-2">
          {service.title}
        </h3>
        <p className="text-sm text-stone-600 leading-relaxed mb-4">
          {service.shortDescription}
        </p>
        <span className="inline-flex items-center gap-1 text-sm font-medium text-stone-700 group-hover:text-stone-900">
          Lue lisää
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </div>
  );
}
