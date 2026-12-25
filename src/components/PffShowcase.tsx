import { useEffect, useState } from 'react';
import { ArrowUpRight, Download, Maximize2, X } from 'lucide-react';
import {
  PFF_ARCHITECTURE_VIEWS,
  PFF_CHAPTERS,
  PFF_GALLERY,
  PFF_IP_TABLE,
  PROFILE,
  ProjectGalleryItem,
} from '../data/portfolioData';
import { Reveal } from './Reveal';

interface PffShowcaseProps {
  onOpenPff: () => void;
}

export function PffShowcase({ onOpenPff }: PffShowcaseProps) {
  const [activeViewId, setActiveViewId] = useState(PFF_ARCHITECTURE_VIEWS[0].id);
  const [zoomedItem, setZoomedItem] = useState<ProjectGalleryItem | null>(null);

  const activeView =
    PFF_ARCHITECTURE_VIEWS.find((v) => v.id === activeViewId) || PFF_ARCHITECTURE_VIEWS[0];

  useEffect(() => {
    if (!zoomedItem) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [zoomedItem]);

  return (
    <section
      id="pff-architecture"
      className="bg-[#0E1628]/85 border-y border-[#1E2B45] py-20 lg:py-24 scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-6 space-y-14">
        {/* Section Heading */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="text-sm font-medium text-[#60A5FA] mb-2">
                Projet de fin de formation · CTI-NETWORK &amp; CSFT Cité El Khadra · 2025–2026
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#F8FAFC] tracking-tight text-balance">
                Architecture complète : Supervision réseau proactive
              </h2>
              <p className="mt-3 text-[15px] text-[#94A3B8] leading-relaxed max-w-[66ch]">
                Synthèse illustrée du rapport PFF de 172 pages : déploiement bout en bout de Nagios Core 4.5.9, téléphonie IP 3CX v20 &amp; Yealink T21P E2, détection d’intrusion Suricata IDS 7.0.3, exporter Python Flask, Prometheus 2.51 et Grafana 10.2.2. Toutes les captures proviennent directement du rapport réel.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onOpenPff}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0C1322] bg-[#F8FAFC] hover:bg-white rounded-lg transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
              >
                Ouvrir le dossier PFF complet
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <a
                href={PROFILE.pffReportUrl}
                download="Rapport-PFF-Sonia-Jemaa-Supervision-Proactive.pdf"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#3B82F6] rounded-lg transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                Télécharger PFF (PDF · 172 p.)
              </a>
              <a
                href={PROFILE.pffReportUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-medium text-[#F8FAFC] bg-[#111C30] border border-[#1E2B45] hover:border-[#3B82F6] rounded-lg transition-colors whitespace-nowrap"
              >
                Consulter PDF
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>

        {/* Clean 4-Stage End-to-End Architecture Flow */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              step: '01',
              title: 'Collecte multi-protocoles',
              detail: 'SNMP (CPU/RAM/Disque), NRPE / NSClient++ (5666), ICMP & contrôles TCP (5060, 5090, 5432, 5001).',
            },
            {
              step: '02',
              title: 'Détection intrusion IDS',
              detail: 'Suricata 7.0.3 analyse le trafic 3CX (SID 1000101–1000103) et écrit EVE JSON / fast.log.',
            },
            {
              step: '03',
              title: 'Centralisation & alertes',
              detail: 'Nagios Core 4.5.9 corrèle l’état du parc et déclenche des alertes SMTP TLS via Postfix.',
            },
            {
              step: '04',
              title: 'Observabilité temps réel',
              detail: 'Node Exporter + Exporter Python Flask (9117) → Prometheus 2.51 → Grafana 10.2.2.',
            },
          ].map((stage) => (
            <div
              key={stage.step}
              className="p-5 rounded-xl bg-[#111C30] border border-[#1E2B45] card-interactive"
            >
              <span className="text-xs font-mono font-semibold text-[#60A5FA] tabular-nums">
                {stage.step}
              </span>
              <h3 className="mt-1.5 text-sm font-semibold text-[#F8FAFC]">{stage.title}</h3>
              <p className="mt-1.5 text-xs text-[#94A3B8] leading-relaxed">{stage.detail}</p>
            </div>
          ))}
        </div>

        {/* Dedicated 3CX v20 VoIP Highlight (Chapter 2) */}
        <Reveal>
          <div className="rounded-2xl border border-[#2563EB]/35 bg-[#111C30] p-6 sm:p-7">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#1E2B45]">
              <div>
                <p className="text-xs font-medium text-[#60A5FA] tabular-nums">
                  Chapitre 2 · Téléphonie IP d’entreprise intégrée
                </p>
                <h3 className="mt-1 text-lg sm:text-xl font-semibold text-[#F8FAFC] tracking-tight">
                  Déploiement 3CX v20.0 Update 7 &amp; Yealink T21P E2
                </h3>
                <p className="mt-1.5 text-sm text-[#94A3B8] leading-relaxed max-w-[68ch]">
                  Standard IP-PBX déployé sur Debian 12 (<span className="font-mono text-[#F8FAFC]">192.168.0.180</span> · <span className="font-mono text-[#F8FAFC]">ctilab.my3cx.fr</span>), provisioning MAC des postes physiques Yealink et validation bout en bout par appels internes IP Phone ↔ IP Phone et Web Client ↔ IP Phone.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveViewId('3cx-voip')}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#3B82F6] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Voir l’architecture 3CX
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 pt-5">
              <div>
                <div className="text-[11px] font-medium text-[#94A3B8] uppercase tracking-wider">
                  Serveur IP-PBX
                </div>
                <div className="mt-1 text-sm font-semibold text-[#F8FAFC] tabular-nums font-mono">
                  192.168.0.180
                </div>
                <div className="mt-0.5 text-xs text-[#94A3B8]">
                  Debian 12 · PostgreSQL 5432
                </div>
              </div>
              <div>
                <div className="text-[11px] font-medium text-[#94A3B8] uppercase tracking-wider">
                  Ports &amp; Flux VoIP
                </div>
                <div className="mt-1 text-sm font-semibold text-[#F8FAFC] tabular-nums font-mono">
                  5060 / 5061 / 5090
                </div>
                <div className="mt-0.5 text-xs text-[#94A3B8]">
                  RTP 9000–10999 · Web 5001
                </div>
              </div>
              <div>
                <div className="text-[11px] font-medium text-[#94A3B8] uppercase tracking-wider">
                  Postes Yealink T21P E2
                </div>
                <div className="mt-1 text-sm font-semibold text-[#F8FAFC] tabular-nums font-mono">
                  Ext. 1000 &amp; 1001
                </div>
                <div className="mt-0.5 text-xs text-[#94A3B8]">
                  IP .182 &amp; .183 · Appels validés
                </div>
              </div>
              <div>
                <div className="text-[11px] font-medium text-[#94A3B8] uppercase tracking-wider">
                  Supervision &amp; IDS
                </div>
                <div className="mt-1 text-sm font-semibold text-[#F8FAFC]">
                  Nagios + Suricata
                </div>
                <div className="mt-0.5 text-xs text-[#94A3B8]">
                  SNMP CPU/RAM/Disque &amp; SID
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Interactive 4-View Real Architecture Switcher */}
        <div className="space-y-5">
          <div className="overflow-x-auto pb-1">
            <div
              className="inline-flex items-center gap-1 p-1 bg-[#111C30] border border-[#1E2B45] rounded-xl w-max"
              role="tablist"
              aria-label="Vues d’architecture du PFF"
            >
              {PFF_ARCHITECTURE_VIEWS.map((view) => {
                const isActive = view.id === activeView.id;
                return (
                  <button
                    key={view.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveViewId(view.id)}
                    className={`px-4 py-2 text-xs font-medium rounded-lg transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#2563EB] text-white'
                        : 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#16233B]'
                    }`}
                  >
                    {view.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            key={activeView.id}
            className="panel-fade rounded-2xl border border-[#1E2B45] bg-[#111C30] overflow-hidden"
          >
            <button
              type="button"
              onClick={() =>
                setZoomedItem({
                  src: activeView.src,
                  title: activeView.title,
                  caption: activeView.description,
                  chapter: activeView.label,
                })
              }
              className="group relative block w-full bg-white border-b border-[#1E2B45] cursor-pointer"
              aria-label={`Agrandir ${activeView.title}`}
            >
              <img
                src={activeView.src}
                alt={activeView.title}
                referrerPolicy="no-referrer"
                className="w-full max-h-[460px] object-contain mx-auto p-4 sm:p-6 bg-white transition-transform duration-500 ease-out group-hover:scale-[1.015]"
              />
              <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#0C1322]/90 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                Agrandir
              </span>
            </button>

            <div className="p-6 sm:p-7 flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="max-w-3xl">
                <h3 className="text-base sm:text-lg font-semibold text-[#F8FAFC]">
                  {activeView.title}
                </h3>
                <p className="mt-2 text-sm text-[#94A3B8] leading-relaxed">
                  {activeView.description}
                </p>
              </div>
              <span className="text-xs text-[#64748B] whitespace-nowrap shrink-0 tabular-nums">
                Schéma réel extrait du PFF
              </span>
            </div>
          </div>
        </div>

        {/* 5 Chapters Breakdown */}
        <div>
          <h3 className="text-sm font-semibold text-[#F8FAFC] mb-5">
            Déroulement technique en 5 chapitres
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {PFF_CHAPTERS.map((chapter) => (
              <div
                key={chapter.num}
                className="p-5 rounded-xl bg-[#111C30] border border-[#1E2B45] flex flex-col card-interactive"
              >
                <span className="text-xs font-medium text-[#60A5FA] tabular-nums">
                  {chapter.num}
                </span>
                <h4 className="mt-2 text-sm font-semibold text-[#F8FAFC] leading-snug">
                  {chapter.title}
                </h4>
                <p className="mt-2 text-xs text-[#94A3B8] leading-relaxed flex-1">
                  {chapter.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Real IP Addressing Plan */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-4">
            <h3 className="text-sm font-semibold text-[#F8FAFC]">
              Plan d’adressage IP déployé (LAN 192.168.0.0/24)
            </h3>
            <span className="text-xs text-[#94A3B8]">
              Inventaire issu du rapport PFF · Aucun identifiant sensible affiché
            </span>
          </div>
          <div className="overflow-x-auto rounded-xl border border-[#1E2B45]">
            <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
              <thead>
                <tr className="bg-[#16233B] border-b border-[#1E2B45] text-[#CBD5E1]">
                  <th className="py-3.5 px-4 font-semibold whitespace-nowrap">Équipement</th>
                  <th className="py-3.5 px-4 font-semibold whitespace-nowrap">Rôle</th>
                  <th className="py-3.5 px-4 font-semibold whitespace-nowrap">Système</th>
                  <th className="py-3.5 px-4 font-semibold whitespace-nowrap">Adresse IP</th>
                  <th className="py-3.5 px-4 font-semibold whitespace-nowrap">Passerelle</th>
                  <th className="py-3.5 px-4 font-semibold whitespace-nowrap">Protocoles &amp; sondes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1E2B45] bg-[#111C30]">
                {PFF_IP_TABLE.map((row) => (
                  <tr key={`${row.equipment}-${row.ip}`} className="hover:bg-[#16233B]/70 transition-colors">
                    <td className="py-3 px-4 font-semibold text-[#F8FAFC] whitespace-nowrap">
                      {row.equipment}
                    </td>
                    <td className="py-3 px-4 text-[#94A3B8] min-w-[180px]">{row.role}</td>
                    <td className="py-3 px-4 text-[#CBD5E1] whitespace-nowrap">{row.os}</td>
                    <td className="py-3 px-4 font-mono text-[#60A5FA] tabular-nums whitespace-nowrap">
                      {row.ip}
                    </td>
                    <td className="py-3 px-4 font-mono text-[#94A3B8] tabular-nums whitespace-nowrap">
                      {row.gateway}
                    </td>
                    <td className="py-3 px-4 text-[#94A3B8] min-w-[220px]">{row.protocol}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Real Screenshots Gallery */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-5">
            <h3 className="text-sm font-semibold text-[#F8FAFC]">
              Captures et photos réelles extraites du rapport ({PFF_GALLERY.length})
            </h3>
            <span className="text-xs text-[#94A3B8]">
              Cliquez sur une image pour l’inspecter en grand format
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PFF_GALLERY.map((item) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setZoomedItem(item)}
                className="group text-left flex flex-col rounded-xl border border-[#1E2B45] overflow-hidden bg-[#111C30] card-interactive cursor-pointer"
              >
                <div className="relative aspect-[4/3] w-full bg-white border-b border-[#1E2B45] overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain p-2 bg-white transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-2 right-2 w-7 h-7 rounded-md bg-[#0C1322]/85 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3 h-3" aria-hidden="true" />
                  </span>
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <span className="text-[11px] font-medium text-[#60A5FA] tabular-nums">
                    {item.chapter}
                  </span>
                  <h4 className="mt-1 text-xs sm:text-[13px] font-semibold text-[#F8FAFC] leading-snug">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-xs text-[#94A3B8] leading-relaxed line-clamp-2">
                    {item.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Overlay */}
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
            <div className="bg-white p-3 sm:p-5 max-h-[72vh] overflow-auto flex items-center justify-center">
              <img
                src={zoomedItem.src}
                alt={zoomedItem.title}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[65vh] w-auto h-auto object-contain"
              />
            </div>
            <div className="px-5 py-3.5 border-t border-[#1E2B45] bg-[#0E1729] text-xs text-[#CBD5E1]">
              {zoomedItem.caption}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
