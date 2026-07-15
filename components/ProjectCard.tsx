import { MapPin } from "lucide-react";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group bg-[#FAF8F5] rounded-xl border border-stone-300 overflow-hidden hover:border-stone-300 hover:shadow-md transition-all">
      <div className="aspect-[4/3] bg-stone-100 overflow-hidden relative">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3">
          <span className="inline-block px-3 py-1 text-xs font-medium bg-white/90 backdrop-blur-sm text-stone-800 rounded-full">
            {project.workType}
          </span>
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-center gap-1.5 text-sm text-stone-500 mb-2">
          <MapPin className="w-3.5 h-3.5" />
          {project.location}
        </div>
        <h3 className="text-lg font-semibold text-stone-900 mb-1.5 group-hover:text-stone-700 transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-stone-600 leading-relaxed mb-3 line-clamp-2">
          {project.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-stone-500">{project.year}</span>
          <span className="text-xs font-medium text-stone-500">
            {project.roofType}
          </span>
        </div>
      </div>
    </div>
  );
}
