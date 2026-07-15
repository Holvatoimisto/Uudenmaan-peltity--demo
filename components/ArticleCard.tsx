import { Clock, ArrowRight } from "lucide-react";
import type { Article } from "@/data/articles";

interface ArticleCardProps {
  article: Article;
}

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <div className="group bg-white rounded-xl border border-stone-200 overflow-hidden hover:border-stone-300 hover:shadow-md transition-all">
      <div className="aspect-[16/10] bg-stone-100 overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-5">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-xs font-medium text-stone-500 bg-stone-100 px-2.5 py-1 rounded-full">
            {article.category}
          </span>
          <span className="flex items-center gap-1 text-xs text-stone-400">
            <Clock className="w-3 h-3" />
            {article.readTime}
          </span>
        </div>
        <h3 className="text-lg font-semibold text-stone-900 mb-2 group-hover:text-stone-700 transition-colors line-clamp-2">
          {article.title}
        </h3>
        <p className="text-sm text-stone-600 leading-relaxed line-clamp-3 mb-4">
          {article.excerpt}
        </p>
        <span className="inline-flex items-center gap-1 text-sm font-medium text-stone-700 group-hover:text-stone-900">
          Lue lisää
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </div>
  );
}
