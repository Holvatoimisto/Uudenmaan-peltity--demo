import { Phone, Mail } from "lucide-react";
import type { TeamMember } from "@/data/team";

interface TeamMemberCardProps {
  member: TeamMember;
}

export function TeamMemberCard({ member }: TeamMemberCardProps) {
  return (
    <div className="bg-white rounded-xl border border-stone-200 overflow-hidden hover:border-stone-300 transition-all">
      <div className="aspect-[3/4] bg-stone-100 overflow-hidden">
        <img
          src={member.image}
          alt={member.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold text-stone-900">{member.name}</h3>
        <p className="text-sm font-medium text-stone-500 mb-3">{member.role}</p>
        <p className="text-sm text-stone-600 leading-relaxed mb-4">
          {member.description}
        </p>
        <div className="space-y-2">
          {member.phone && (
            <a
              href={`tel:${member.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-2 text-sm text-stone-600 hover:text-stone-900 transition-colors"
            >
              <Phone className="w-4 h-4 text-stone-400" />
              {member.phone}
            </a>
          )}
          {member.email && (
            <a
              href={`mailto:${member.email}`}
              className="flex items-center gap-2 text-sm text-stone-600 hover:text-stone-900 transition-colors"
            >
              <Mail className="w-4 h-4 text-stone-400" />
              {member.email}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
