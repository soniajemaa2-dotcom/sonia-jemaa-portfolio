import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Project } from '../data/portfolioData';
import { TopologyDiagram } from './TopologyDiagram';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
  featured?: boolean;
}

export function ProjectCard({ project, onSelect, featured = false }: ProjectCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(project.image && !imgFailed);

  return (
    <article
      className={`group flex flex-col bg-[#111C30] border border-[#1E2B45] rounded-2xl overflow-hidden card-interactive ${
        featured ? 'md:col-span-2 lg:grid lg:grid-cols-12' : 'col-span-1'
      }`}
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        className={`text-left flex flex-col w-full h-full focus-visible:outline-2 focus-visible:outline-[#3B82F6] cursor-pointer ${
          featured ? 'lg:grid lg:grid-cols-12' : ''
        }`}
      >
        <div
          className={`relative overflow-hidden ${
            showImage && project.imageFit === 'contain' ? 'bg-white' : 'bg-[#0C1322]'
          } ${
            featured
              ? 'lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:h-full'
              : 'aspect-[4/3] w-full'
          }`}
        >
          {showImage ? (
            <img
              src={project.image}
              alt={project.imageAlt || project.title}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className={`w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                project.imageFit === 'contain' ? 'object-contain p-3 bg-white' : 'object-cover'
              }`}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-[#F8FAFC]">
              <TopologyDiagram diagramId={project.diagramId} compact />
            </div>
          )}
        </div>

        <div
          className={`flex flex-col justify-between p-6 sm:p-7 ${
            featured ? 'lg:col-span-5' : 'flex-1'
          }`}
        >
          <div>
            <div className="flex items-center flex-wrap gap-x-2 gap-y-1 text-xs text-[#94A3B8] mb-3 tabular-nums">
              <span className="font-medium text-[#60A5FA]">{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.period}</span>
              <span aria-hidden="true">·</span>
              <span>{project.contextLabel}</span>
            </div>

            <h3
              className={`font-semibold text-[#F8FAFC] tracking-tight leading-snug group-hover:text-[#60A5FA] transition-colors ${
                featured ? 'text-xl sm:text-2xl' : 'text-lg sm:text-[19px]'
              }`}
            >
              {project.shortTitle}
            </h3>

            <p className="mt-3 text-sm text-[#94A3B8] leading-relaxed line-clamp-3">
              {project.summary}
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-[#1E2B45] flex items-center justify-between gap-4">
            <span className="text-xs text-[#94A3B8] truncate font-mono">
              {project.technologies.slice(0, 3).join(' · ')}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#F8FAFC] group-hover:text-[#60A5FA] transition-colors whitespace-nowrap shrink-0">
              Voir l’étude de cas
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </div>
        </div>
      </button>
    </article>
  );
}
