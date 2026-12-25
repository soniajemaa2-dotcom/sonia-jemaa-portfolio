import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, Download, ExternalLink, Maximize2, X } from 'lucide-react';
import { Project, ProjectGalleryItem } from '../data/portfolioData';
import { TopologyDiagram } from './TopologyDiagram';

interface CaseStudyModalProps {
  project: Project;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  currentIndex: number;
  totalCount: number;
}

type ModalTab = 'overview' | 'architecture' | 'gallery' | 'configs' | 'deliverables';

export function CaseStudyModal({
  project,
  onClose,
  onPrev,
  onNext,
  currentIndex,
  totalCount,
}: CaseStudyModalProps) {
  const [activeTab, setActiveTab] = useState<ModalTab>('overview');
  const [copiedSnippet, setCopiedSnippet] = useState<number | null>(null);
  const [imgFailed, setImgFailed] = useState(false);
  const [zoomedItem, setZoomedItem] = useState<ProjectGalleryItem | null>(null);

  const hasGallery = Boolean(project.gallery && project.gallery.length > 0);
  const hasIpTable = Boolean(project.ipTable && project.ipTable.length > 0);

  useEffect(() => {
    setActiveTab('overview');
    setCopiedSnippet(null);
    setImgFailed(false);
    setZoomedItem(null);
  }, [project.id]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoomedItem) {
          setZoomedItem(null);
        } else {
          onClose();
        }
        return;
      }
      if (zoomedItem) return;
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, onNext, onPrev, zoomedItem]);

  const handleCopy = async (code: string, index: number) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedSnippet(index);
      window.setTimeout(() => setCopiedSnippet(null), 2000);
    } catch {
      setCopiedSnippet(null);
    }
  };

  const tabs: { id: ModalTab; label: string }[] = [
    { id: 'overview', label: 'Vue d’ensemble' },
    { id: 'architecture', label: hasIpTable ? 'Architecture & Plan IP' : 'Architecture & Schéma' },
    ...(hasGallery
      ? [{ id: 'gallery' as const, label: `Captures réelles (${project.gallery!.length})` }]
      : []),
    { id: 'configs', label: 'Configurations clés' },
    { id: 'deliverables', label: 'Livrables & Points clés' },
  ];

  const showImage = Boolean(project.image && !imgFailed);
  const isContain = project.imageFit === 'contain';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#060A14]/82 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !zoomedItem) onClose();
      }}
    >
      <div className="panel-fade relative w-full max-w-4xl max-h-[90vh] bg-[#111C30] rounded-2xl border border-[#1E2B45] shadow-2xl flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 px-6 sm:px-8 pt-6 pb-4 border-b border-[#1E2B45] shrink-0">
          <div className="min-w-0">
            <div className="flex items-center flex-wrap gap-x-2 gap-y-1 text-xs text-[#94A3B8] tabular-nums mb-1.5">
              <span className="font-medium text-[#60A5FA]">{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.period}</span>
              <span aria-hidden="true">·</span>
              <span>{project.contextLabel}</span>
            </div>
            <h2
              id="case-study-title"
              className="text-xl sm:text-2xl font-semibold text-[#F8FAFC] tracking-tight leading-snug text-balance"
            >
              {project.title}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {project.externalUrl && (
              <a
                href={project.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#3B82F6] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                {project.externalLabel || 'Voir le projet'}
              </a>
            )}
            {project.reportUrl && (
              <a
                href={project.reportUrl}
                download={project.reportFilename || 'Rapport-Technique-Sonia-Jemaa.pdf'}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#3B82F6] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                Télécharger PDF
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer l’étude de cas"
              className="w-10 h-10 flex items-center justify-center rounded-lg border border-[#1E2B45] text-[#CBD5E1] hover:text-white hover:border-[#3B82F6] transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="px-6 sm:px-8 pt-3 pb-3 bg-[#0E1729] border-b border-[#1E2B45] overflow-x-auto shrink-0">
          <div className="flex items-center gap-1.5 w-max" role="tablist" aria-label="Sections de l’étude de cas">
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#2563EB] text-white'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#16233B]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto px-6 sm:px-8 py-6 space-y-8 flex-1">
          {activeTab === 'overview' && (
            <div className="space-y-7 panel-fade">
              <div
                className={`aspect-[16/9] sm:aspect-[16/8] w-full rounded-xl overflow-hidden border border-[#1E2B45] ${
                  showImage && isContain ? 'bg-white' : 'bg-[#0C1322]'
                }`}
              >
                {showImage ? (
                  <img
                    src={project.image}
                    alt={project.imageAlt || project.title}
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className={`w-full h-full ${isContain ? 'object-contain p-3 bg-white' : 'object-cover'}`}
                  />
                ) : (
                  <TopologyDiagram diagramId={project.diagramId} compact />
                )}
              </div>

              {(project.reportUrl || project.externalUrl) && (
                <div className="sm:hidden flex flex-wrap items-center gap-2.5">
                  {project.externalUrl && (
                    <a
                      href={project.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#3B82F6] rounded-lg transition-colors whitespace-nowrap"
                    >
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      {project.externalLabel || 'Voir le projet'}
                    </a>
                  )}
                  {project.reportUrl && (
                    <a
                      href={project.reportUrl}
                      download={project.reportFilename || 'Rapport-Technique-Sonia-Jemaa.pdf'}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#3B82F6] rounded-lg transition-colors whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      Télécharger le rapport (PDF)
                    </a>
                  )}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pb-6 border-b border-[#1E2B45]">
                {project.metrics.map((metric) => (
                  <div key={metric.label}>
                    <div className="text-2xl font-semibold text-[#F8FAFC] tabular-nums tracking-tight">
                      {metric.value}
                    </div>
                    <div className="text-xs text-[#94A3B8] mt-1">{metric.label}</div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-sm font-semibold text-[#F8FAFC] mb-2">Problématique</h3>
                  <p className="text-sm text-[#CBD5E1] leading-relaxed">{project.problem}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#F8FAFC] mb-2">Objectif technique</h3>
                  <p className="text-sm text-[#CBD5E1] leading-relaxed">{project.objective}</p>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#F8FAFC] mb-4">Démarche de mise en œuvre</h3>
                <ol className="divide-y divide-[#1E2B45] border-y border-[#1E2B45]">
                  {project.phases.map((phase) => (
                    <li key={phase.step} className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
                      <span className="sm:col-span-4 text-sm font-semibold text-[#F8FAFC] tabular-nums">
                        {phase.step}. {phase.title}
                      </span>
                      <p className="sm:col-span-8 text-sm text-[#94A3B8] leading-relaxed">
                        {phase.detail}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#F8FAFC] mb-2">Technologies mobilisées</h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed font-mono">
                  {project.technologies.join(' · ')}
                </p>
              </div>
            </div>
          )}

          {activeTab === 'architecture' && (
            <div className="space-y-7 panel-fade">
              <div>
                <h3 className="text-base font-semibold text-[#F8FAFC] mb-1.5">
                  Schéma logique &amp; flux principaux
                </h3>
                <p className="text-sm text-[#94A3B8]">
                  Représentation synthétique de l’architecture, des zones de confiance et des liaisons réseau documentées.
                </p>
              </div>

              <TopologyDiagram diagramId={project.diagramId} />

              {hasIpTable && (
                <div>
                  <h4 className="text-sm font-semibold text-[#F8FAFC] mb-3">
                    Plan d’adressage IP réel déployé
                  </h4>
                  <div className="overflow-x-auto rounded-xl border border-[#1E2B45]">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-[#16233B] border-b border-[#1E2B45] text-[#CBD5E1]">
                          <th className="py-3 px-4 font-semibold whitespace-nowrap">Équipement</th>
                          <th className="py-3 px-4 font-semibold whitespace-nowrap">Système</th>
                          <th className="py-3 px-4 font-semibold whitespace-nowrap">Adresse IP</th>
                          <th className="py-3 px-4 font-semibold whitespace-nowrap">Protocoles &amp; rôles</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#1E2B45]">
                        {project.ipTable!.map((row) => (
                          <tr key={`${row.equipment}-${row.ip}`} className="hover:bg-[#16233B]/70">
                            <td className="py-3 px-4">
                              <div className="font-semibold text-[#F8FAFC] whitespace-nowrap">
                                {row.equipment}
                              </div>
                              <div className="text-[#94A3B8] mt-0.5">{row.role}</div>
                            </td>
                            <td className="py-3 px-4 text-[#CBD5E1] whitespace-nowrap">{row.os}</td>
                            <td className="py-3 px-4 font-mono text-[#60A5FA] tabular-nums whitespace-nowrap">
                              {row.ip}
                            </td>
                            <td className="py-3 px-4 text-[#94A3B8] min-w-[200px]">
                              {row.protocol}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              <div className="pt-1">
                <h4 className="text-sm font-semibold text-[#F8FAFC] mb-3">
                  Choix d’architecture détaillés
                </h4>
                <ul className="space-y-3">
                  {project.architectureNotes.map((note) => (
                    <li
                      key={note}
                      className="text-sm text-[#CBD5E1] leading-relaxed pl-4 border-b border-[#1E2B45] pb-3 last:border-b-0"
                    >
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'gallery' && hasGallery && (
            <div className="space-y-6 panel-fade">
              <div>
                <h3 className="text-base font-semibold text-[#F8FAFC] mb-1.5">
                  Captures et photos réelles extraites du rapport
                </h3>
                <p className="text-sm text-[#94A3B8]">
                  Cliquez sur une capture pour l’agrandir en plein écran. Aucune image générée par IA ; les mots de passe et clés de licence sensibles ont été exclus.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {project.gallery!.map((item) => (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => setZoomedItem(item)}
                    className="group text-left flex flex-col rounded-xl border border-[#1E2B45] overflow-hidden bg-[#0E1729] card-interactive cursor-pointer"
                  >
                    <div className="relative aspect-[16/10] w-full bg-white overflow-hidden border-b border-[#1E2B45]">
                      <img
                        src={item.src}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain p-2 bg-white transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <span className="absolute top-2.5 right-2.5 w-8 h-8 rounded-lg bg-[#0C1322]/85 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="p-4">
                      <div className="text-[11px] font-medium text-[#60A5FA] mb-1 tabular-nums">
                        {item.chapter}
                      </div>
                      <h4 className="text-sm font-semibold text-[#F8FAFC] leading-snug">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-xs text-[#94A3B8] leading-relaxed">
                        {item.caption}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'configs' && (
            <div className="space-y-6 panel-fade">
              <div>
                <h3 className="text-base font-semibold text-[#F8FAFC] mb-1.5">
                  Extraits de configuration &amp; calculs de référence
                </h3>
                <p className="text-sm text-[#94A3B8]">
                  Commandes types prêtes à être adaptées, relues et expliquées en entretien technique.
                </p>
              </div>

              {project.snippets.map((snippet, index) => (
                <div
                  key={snippet.title}
                  className="rounded-xl border border-[#1E2B45] overflow-hidden bg-[#090F1C]"
                >
                  <div className="flex items-center justify-between gap-4 px-4 py-3 bg-[#16233B] border-b border-[#1E2B45]">
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-white truncate">
                        {snippet.title}
                      </div>
                      <div className="text-[11px] text-[#94A3B8] mt-0.5 truncate">
                        {snippet.language}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(snippet.code, index)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#2563EB] hover:bg-[#3B82F6] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedSnippet === index ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          Copié
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          Copier
                        </>
                      )}
                    </button>
                  </div>
                  <p className="px-4 py-2.5 text-xs text-[#CBD5E1] bg-[#0C1322] border-b border-[#1E2B45]">
                    {snippet.context}
                  </p>
                  <pre className="p-4 text-xs leading-relaxed text-[#E2E8F0] font-mono overflow-x-auto">
                    <code>{snippet.code}</code>
                  </pre>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'deliverables' && (
            <div className="space-y-8 panel-fade">
              <div>
                <h3 className="text-base font-semibold text-[#F8FAFC] mb-3">
                  Livrables documentés
                </h3>
                <ul className="divide-y divide-[#1E2B45] border-y border-[#1E2B45]">
                  {project.deliverables.map((item) => (
                    <li key={item} className="py-3.5 text-sm text-[#CBD5E1]">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-base font-semibold text-[#F8FAFC] mb-2">
                  Points clés maîtrisés &amp; défense en entretien
                </h3>
                <p className="text-sm text-[#94A3B8] mb-4">
                  Concepts techniques directement illustrés par cette étude de cas et prêts à être argumentés face à un jury ou un responsable infrastructure.
                </p>
                <ul className="space-y-3">
                  {project.interviewPoints.map((point) => (
                    <li
                      key={point}
                      className="p-4 rounded-xl bg-[#0E1729] border border-[#1E2B45] text-sm text-[#CBD5E1] leading-relaxed"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Footer Navigation */}
        <div className="flex items-center justify-between gap-4 px-6 sm:px-8 py-4 border-t border-[#1E2B45] bg-[#0E1729] shrink-0">
          <button
            type="button"
            onClick={onPrev}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#F8FAFC] bg-[#111C30] border border-[#1E2B45] hover:border-[#3B82F6] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Projet précédent
          </button>

          <span className="text-xs text-[#94A3B8] tabular-nums">
            {currentIndex + 1} / {totalCount}
          </span>

          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#F8FAFC] bg-[#111C30] border border-[#1E2B45] hover:border-[#3B82F6] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Projet suivant
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Fullscreen Zoom Lightbox */}
      {zoomedItem && (
        <div
          className="fixed inset-0 z-[60] bg-[#060A14]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={zoomedItem.title}
          onClick={() => setZoomedItem(null)}
        >
          <div
            className="relative w-full max-w-5xl bg-[#111C30] rounded-2xl overflow-hidden shadow-2xl border border-[#1E2B45]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-[#1E2B45] bg-[#0E1729]">
              <div className="min-w-0">
                <div className="text-xs font-medium text-[#60A5FA] tabular-nums">
                  {zoomedItem.chapter}
                </div>
                <h3 className="text-base font-semibold text-[#F8FAFC] mt-0.5">
                  {zoomedItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setZoomedItem(null)}
                aria-label="Fermer l’aperçu plein écran"
                className="w-9 h-9 flex items-center justify-center rounded-lg border border-[#1E2B45] bg-[#111C30] text-[#CBD5E1] hover:text-white hover:border-[#3B82F6] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-white p-3 sm:p-5 max-h-[70vh] overflow-auto flex items-center justify-center">
              <img
                src={zoomedItem.src}
                alt={zoomedItem.title}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[64vh] w-auto h-auto object-contain"
              />
            </div>
            <div className="px-5 py-3.5 border-t border-[#1E2B45] bg-[#0E1729] text-xs text-[#CBD5E1]">
              {zoomedItem.caption}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
