import { useMemo, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  HERO_METRICS,
  PROFILE,
  PROJECT_CATEGORIES,
  PROJECTS,
  Project,
  ProjectCategory,
  SKILL_GROUPS,
} from './data/portfolioData';
import { ProjectCard } from './components/ProjectCard';
import { CaseStudyModal } from './components/CaseStudyModal';
import { LinkedInShareBox } from './components/LinkedInShareBox';
import { HeroBlueprint } from './components/HeroBlueprint';
import { PffShowcase } from './components/PffShowcase';
import { ScrollProgress } from './components/ScrollProgress';
import { Reveal } from './components/Reveal';
import { AnimatedCounter } from './components/AnimatedCounter';

const MARQUEE_ITEMS = [
  'Nagios Core 4.5.9',
  'Suricata IDS 7.0.3',
  'Prometheus & Grafana',
  '3CX & Yealink T21P',
  'Routage Inter-VLAN & ACL',
  'VPN IPsec & WireGuard',
  'Pare-feu & Zone DMZ',
  'Durcissement Linux & Fail2ban',
  'Cisco CCNA v7 & VLAN',
  'Proxmox VE',
  'Windows Server AD & GPO',
  'Fibre Optique GPON / FTTH',
  'Invitora (@invit_ora)',
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('Tous');
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [showAllExperiences, setShowAllExperiences] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'Tous') return PROJECTS;
    return PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const visibleExperiences = useMemo(() => {
    return showAllExperiences ? EXPERIENCES : EXPERIENCES.slice(0, 6);
  }, [showAllExperiences]);

  const activeIndex = useMemo(() => {
    if (!activeProject) return -1;
    return PROJECTS.findIndex((p) => p.id === activeProject.id);
  }, [activeProject]);

  const handlePrevProject = () => {
    if (activeIndex === -1) return;
    const prevIdx = (activeIndex - 1 + PROJECTS.length) % PROJECTS.length;
    setActiveProject(PROJECTS[prevIdx]);
  };

  const handleNextProject = () => {
    if (activeIndex === -1) return;
    const nextIdx = (activeIndex + 1) % PROJECTS.length;
    setActiveProject(PROJECTS[nextIdx]);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const navLinks = [
    { label: 'Projets', href: '#projets' },
    { label: 'Parcours', href: '#parcours' },
    { label: 'Compétences', href: '#competences' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Contact', href: '#contact' },
  ];

  const groupedCerts = useMemo(() => {
    const groups: Record<string, typeof CERTIFICATIONS> = {};
    for (const cert of CERTIFICATIONS) {
      if (!groups[cert.domain]) groups[cert.domain] = [];
      groups[cert.domain].push(cert);
    }
    return Object.entries(groups);
  }, []);

  return (
    <div className="min-h-screen text-[#F8FAFC] relative overflow-x-clip">
      {/* Subtle royal blue ambient hero glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-[-140px] right-[-120px] w-[520px] h-[520px] rounded-full bg-[#2563EB]/14 blur-[120px] -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-[-160px] left-[-140px] w-[460px] h-[460px] rounded-full bg-[#1D4ED8]/10 blur-[120px] -z-10"
      />

      {/* Top Bar Contract: exactly 3 zones */}
      <header className="sticky top-0 z-40 bg-[#0C1322]/90 backdrop-blur-md border-b border-[#1E2B45]">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#accueil"
            className="font-display text-lg font-bold tracking-tight text-[#F8FAFC] whitespace-nowrap shrink-0 flex items-center gap-2.5"
          >
            <img
              src="/assets/sonia-profile.png"
              alt={PROFILE.fullName}
              className="w-8 h-8 rounded-full object-cover ring-2 ring-[#2563EB]"
            />
            <span>{PROFILE.fullName}</span>
          </a>

          <nav
            aria-label="Navigation principale"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#94A3B8]"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={PROFILE.cvUrl}
              download="CV-Sonia-Jemaa.pdf"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#3B82F6] rounded-lg transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Télécharger CV
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg border border-[#1E2B45] bg-[#111C30] text-[#F8FAFC] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#1E2B45] bg-[#0E1729] px-6 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-1.5 text-sm font-medium text-[#CBD5E1] hover:text-[#60A5FA]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={PROFILE.cvUrl}
              download="CV-Sonia-Jemaa.pdf"
              className="inline-flex items-center gap-2 px-4 py-2.5 mt-2 text-xs font-semibold text-white bg-[#2563EB] rounded-lg whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Télécharger CV (PDF)
            </a>
          </div>
        )}
        <ScrollProgress />
      </header>

      <main id="accueil">
        {/* Hero with Circular Royal-Blue Portrait & Dark Blueprint Grid */}
        <section className="max-w-[1200px] mx-auto px-6 pt-12 pb-10 lg:pt-16 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 flex flex-col justify-between py-2 order-2 lg:order-1">
              <div>
                <p
                  className="hero-enter text-sm sm:text-base font-semibold text-[#60A5FA] mb-2"
                  style={{ animationDelay: '60ms' }}
                >
                  Technicienne Supérieure en Infrastructure et Réseaux d’Accès
                </p>
                <p
                  className="hero-enter text-xs font-medium text-[#94A3B8] mb-5"
                  style={{ animationDelay: '120ms' }}
                >
                  {PROFILE.fullName} · {PROFILE.location}
                </p>
                <h1
                  className="hero-enter font-semibold tracking-tight text-[#F8FAFC] leading-[1.08] text-balance"
                  style={{
                    fontSize: 'clamp(2.2rem, 4.2vw, 3.45rem)',
                    animationDelay: '190ms',
                  }}
                >
                  Architectures réseaux fiables, supervision proactive et infrastructures d’accès.
                </h1>
                <p
                  className="hero-enter mt-6 text-[15.5px] leading-[1.7] text-[#94A3B8] max-w-[60ch]"
                  style={{ animationDelay: '280ms' }}
                >
                  {PROFILE.heroSummary}
                </p>
              </div>

              <div
                className="hero-enter mt-9 flex flex-wrap items-center gap-3.5"
                style={{ animationDelay: '360ms' }}
              >
                <a
                  href="#pff-architecture"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#3B82F6] rounded-lg transition-all duration-200 hover:-translate-y-0.5 shadow-[0_12px_30px_-10px_rgba(37,99,235,0.65)] whitespace-nowrap shrink-0"
                >
                  Architecture PFF
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.pffReportUrl}
                  download="Rapport-PFF-Sonia-Jemaa-Supervision-Proactive.pdf"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0C1322] bg-[#F8FAFC] hover:bg-white rounded-lg transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  Rapport PFF (PDF)
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-[#F8FAFC] bg-[#111C30] border border-[#1E2B45] hover:border-[#3B82F6] rounded-lg transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                >
                  LinkedIn
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Circular Portrait Showcase with Animated Royal Blue Ring */}
            <div
              className="lg:col-span-5 flex flex-col items-center justify-center order-1 lg:order-2 hero-enter"
              style={{ animationDelay: '160ms' }}
            >
              <div className="relative float-portrait flex items-center justify-center p-5">
                {/* Soft radial glow */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-[#2563EB]/25 blur-3xl scale-90"
                />
                {/* Slow rotating orbital dashed arc */}
                <div
                  aria-hidden="true"
                  className="orbit-ring absolute inset-0 rounded-full border border-dashed border-[#3B82F6]/45"
                />
                {/* Exact royal blue ring around Sonia's clean circular portrait */}
                <div className="relative w-56 h-56 sm:w-64 sm:h-64 lg:w-[296px] lg:h-[296px] rounded-full p-[6px] bg-gradient-to-tr from-[#1D4ED8] via-[#2563EB] to-[#60A5FA] shadow-[0_0_50px_-10px_rgba(37,99,235,0.6)]">
                  <div className="w-full h-full rounded-full overflow-hidden bg-[#111C30]">
                    <img
                      src="/assets/sonia-profile.png"
                      alt="Portrait de Sonia Jemaa — Technicienne Supérieure en Infrastructure et Réseaux d’Accès"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
              <p className="mt-4 text-xs font-mono text-[#94A3B8] tracking-wide">
                Cisco CCNA v7 · Nagios · 3CX v20 · Suricata
              </p>
            </div>
          </div>

          {/* Interactive Dark Blueprint Overview */}
          <div className="mt-14 hero-enter" style={{ animationDelay: '400ms' }}>
            <HeroBlueprint />
          </div>

          {/* Full-width 4-column Proof Strip */}
          <div className="mt-12 pt-8 border-t border-[#1E2B45] grid grid-cols-2 lg:grid-cols-4 gap-8">
            {HERO_METRICS.map((item, idx) => (
              <Reveal key={item.label} delay={idx * 80}>
                <div className="font-display text-3xl sm:text-4xl font-semibold text-[#F8FAFC] tabular-nums tracking-tight">
                  <AnimatedCounter value={item.value} />
                </div>
                <div className="mt-1.5 text-sm text-[#94A3B8] leading-snug max-w-[24ch]">
                  {item.label}
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Subtle Domain Marquee Divider */}
        <div
          aria-hidden="true"
          className="border-y border-[#1E2B45] bg-[#0E1628]/80 overflow-hidden py-3.5"
        >
          <div className="animate-marquee flex items-center gap-8 text-xs font-medium text-[#94A3B8] tracking-wide">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span key={`${item}-${idx}`} className="inline-flex items-center gap-8 whitespace-nowrap">
                <span>{item}</span>
                <span className="text-[#2563EB]">·</span>
              </span>
            ))}
          </div>
        </div>

        {/* Complete PFF Architecture & Real Screenshots Showcase */}
        <PffShowcase onOpenPff={() => setActiveProject(PROJECTS[0])} />

        {/* Detailed Projects Section */}
        <section id="projets" className="max-w-[1200px] mx-auto px-6 py-20 lg:py-24 scroll-mt-16">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-[#60A5FA] mb-2">
                  Études de cas &amp; architectures
                </p>
                <h2 className="text-3xl sm:text-4xl font-semibold text-[#F8FAFC] tracking-tight text-balance">
                  Projets techniques détaillés
                </h2>
                <p className="mt-3 text-[15px] text-[#94A3B8] leading-relaxed">
                  Sélection de réalisations issues de mes missions freelance, de mes projets de fin d’études, de mes stages terrain et de mes maquettes d’architecture. Cliquez sur un projet pour consulter le schéma logique, la démarche et les configurations clés.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Interactive Category Filter Bar */}
          <Reveal delay={80}>
            <div
              className="mb-10 overflow-x-auto pb-1"
              role="group"
              aria-label="Filtrer les projets par domaine"
            >
              <div className="inline-flex items-center gap-1 p-1 bg-[#111C30] border border-[#1E2B45] rounded-xl w-max">
                {PROJECT_CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#2563EB] text-white'
                          : 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#16233B]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Asymmetric Bento Grid with smooth filter transition */}
          <div
            key={selectedCategory}
            className="panel-fade grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                featured={selectedCategory === 'Tous' && idx === 0}
                onSelect={setActiveProject}
              />
            ))}
          </div>
        </section>

        {/* Experience & Education Section */}
        <section
          id="parcours"
          className="bg-[#0E1628]/85 border-y border-[#1E2B45] py-20 lg:py-24 scroll-mt-16"
        >
          <div className="max-w-[1200px] mx-auto px-6">
            <Reveal>
              <div className="max-w-2xl mb-14">
                <p className="text-sm font-medium text-[#60A5FA] mb-2">
                  Expériences terrain &amp; formation
                </p>
                <h2 className="text-3xl sm:text-4xl font-semibold text-[#F8FAFC] tracking-tight text-balance">
                  Un parcours construit entre entreprise, opérateurs et autonomie freelance.
                </h2>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
              {/* Experience Timeline */}
              <div className="lg:col-span-8">
                <ol className="divide-y divide-[#1E2B45] border-t border-[#1E2B45]">
                  {visibleExperiences.map((exp) => (
                    <li
                      key={exp.id}
                      className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6"
                    >
                      <div className="sm:col-span-3 text-sm text-[#94A3B8] tabular-nums">
                        <div className="font-medium text-[#CBD5E1]">{exp.period}</div>
                        <div className="text-xs mt-1 text-[#64748B]">{exp.type}</div>
                      </div>

                      <div className="sm:col-span-9">
                        <h3 className="text-lg font-semibold text-[#F8FAFC] leading-snug">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-medium text-[#60A5FA] mt-1">
                          {exp.organization} · {exp.location}
                        </p>
                        <ul className="mt-3 space-y-1.5 text-sm text-[#94A3B8] leading-relaxed">
                          {exp.highlights.map((bullet) => (
                            <li key={bullet} className="flex gap-2.5">
                              <span className="text-[#2563EB] select-none" aria-hidden="true">
                                —
                              </span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                        <p className="mt-3 text-xs text-[#64748B] font-mono">
                          {exp.keyTools.join(' · ')}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>

                {EXPERIENCES.length > 6 && (
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => setShowAllExperiences((prev) => !prev)}
                      className="px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] bg-[#111C30] border border-[#1E2B45] hover:border-[#3B82F6] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {showAllExperiences
                        ? 'Réduire l’historique des stages'
                        : `Afficher les ${EXPERIENCES.length - 6} expériences précédentes (2021–2024)`}
                    </button>
                  </div>
                )}
              </div>

              {/* Education & Profile Sidebar */}
              <div className="lg:col-span-4 space-y-10">
                <div>
                  <h3 className="text-sm font-semibold text-[#F8FAFC] pb-3 border-b border-[#1E2B45]">
                    Formation académique
                  </h3>
                  <div className="divide-y divide-[#1E2B45]">
                    {EDUCATION.map((edu) => (
                      <div key={edu.degree} className="py-5">
                        <div className="text-xs font-medium text-[#60A5FA] tabular-nums">
                          {edu.period}
                        </div>
                        <h4 className="text-base font-semibold text-[#F8FAFC] mt-1">
                          {edu.degree}
                        </h4>
                        <p className="text-sm text-[#CBD5E1] mt-1 leading-snug">
                          {edu.school}
                        </p>
                        <p className="text-xs text-[#94A3B8] mt-2 leading-relaxed">
                          {edu.note}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-[#F8FAFC] pb-3 border-b border-[#1E2B45]">
                    Langues
                  </h3>
                  <dl className="divide-y divide-[#1E2B45]">
                    {PROFILE.languages.map((lang) => (
                      <div
                        key={lang.name}
                        className="py-3 flex items-center justify-between text-sm"
                      >
                        <dt className="font-medium text-[#F8FAFC]">{lang.name}</dt>
                        <dd className="text-[#94A3B8]">{lang.level}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-[#F8FAFC] pb-3 border-b border-[#1E2B45]">
                    Qualités &amp; centres d’intérêt
                  </h3>
                  <p className="mt-3 text-sm text-[#CBD5E1] leading-relaxed">
                    {PROFILE.qualities.join(' · ')}
                  </p>
                  <p className="mt-2 text-xs text-[#94A3B8]">
                    Centres d’intérêt : {PROFILE.interests.join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills & Certifications Section */}
        <section id="competences" className="max-w-[1200px] mx-auto px-6 py-20 lg:py-24 scroll-mt-16">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <p className="text-sm font-medium text-[#60A5FA] mb-2">
                Socle technique
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#F8FAFC] tracking-tight text-balance">
                Compétences &amp; outils maîtrisés
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10 pb-16 border-b border-[#1E2B45]">
            {SKILL_GROUPS.map((group, idx) => (
              <Reveal key={group.category} delay={idx * 60}>
                <div className="pt-4 border-t border-[#2563EB]/60">
                  <h3 className="text-base font-semibold text-[#F8FAFC] mb-2.5">
                    {group.category}
                  </h3>
                  <p className="text-sm text-[#94A3B8] leading-[1.7]">
                    {group.items.join(' · ')}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div id="certifications" className="pt-16 scroll-mt-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-sm font-medium text-[#60A5FA] mb-2">
                  Reconnaissance professionnelle
                </p>
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#F8FAFC] tracking-tight">
                  Certifications ({CERTIFICATIONS.length})
                </h2>
              </div>
              <p className="text-sm text-[#94A3B8]">
                Parcours Cisco Networking Academy, Cybersécurité &amp; ANNETI
              </p>
            </div>

            <div className="space-y-10">
              {groupedCerts.map(([domain, certs]) => (
                <div key={domain}>
                  <h3 className="text-xs font-semibold text-[#60A5FA] mb-3">
                    {domain}
                  </h3>
                  <ul className="divide-y divide-[#1E2B45] border border-[#1E2B45] bg-[#111C30] rounded-xl px-5">
                    {certs.map((cert) => (
                      <li
                        key={cert.title}
                        className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-6"
                      >
                        <span className="text-sm font-medium text-[#F8FAFC]">
                          {cert.title}
                        </span>
                        {cert.issuer && (
                          <span className="text-xs text-[#94A3B8] whitespace-nowrap shrink-0">
                            {cert.issuer}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact & LinkedIn Share Section */}
        <section
          id="contact"
          className="bg-[#0E1628]/85 border-t border-[#1E2B45] py-20 lg:py-24 scroll-mt-16"
        >
          <div className="max-w-[1200px] mx-auto px-6 space-y-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-6">
                <p className="text-sm font-medium text-[#60A5FA] mb-2">
                  Contact &amp; opportunités
                </p>
                <h2 className="text-3xl sm:text-4xl font-semibold text-[#F8FAFC] tracking-tight text-balance">
                  Disponible pour un poste en Réseaux, Systèmes ou Télécoms.
                </h2>
                <p className="mt-4 text-[15px] text-[#94A3B8] leading-relaxed max-w-[54ch]">
                  {PROFILE.aboutExtended}
                </p>
              </div>

              <div className="lg:col-span-6 bg-[#111C30] border border-[#1E2B45] rounded-2xl p-6 sm:p-8 space-y-5">
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#1E2B45]">
                  <div className="flex items-start gap-3 min-w-0">
                    <Mail className="w-4 h-4 text-[#60A5FA] mt-1 shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <div className="text-xs text-[#94A3B8]">E-mail</div>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="text-sm font-semibold text-[#F8FAFC] hover:text-[#60A5FA] transition-colors break-all"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#F8FAFC] bg-[#0C1322] border border-[#1E2B45] hover:border-[#3B82F6] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#34D399]" aria-hidden="true" />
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

                <div className="flex items-start gap-3 pb-4 border-b border-[#1E2B45]">
                  <Phone className="w-4 h-4 text-[#60A5FA] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="text-xs text-[#94A3B8]">Téléphone</div>
                    <a
                      href={PROFILE.phoneHref}
                      className="text-sm font-semibold text-[#F8FAFC] hover:text-[#60A5FA] transition-colors tabular-nums"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 pb-4 border-b border-[#1E2B45]">
                  <MapPin className="w-4 h-4 text-[#60A5FA] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="text-xs text-[#94A3B8]">Localisation &amp; mobilité</div>
                    <div className="text-sm font-semibold text-[#F8FAFC]">
                      {PROFILE.location} · {PROFILE.mobility}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#3B82F6] rounded-lg transition-colors whitespace-nowrap"
                  >
                    Voir mon LinkedIn
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={PROFILE.cvUrl}
                    download="CV-Sonia-Jemaa.pdf"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] bg-[#0C1322] border border-[#1E2B45] hover:border-[#3B82F6] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    Télécharger le CV (PDF)
                  </a>
                </div>
              </div>
            </div>

            <Reveal delay={100}>
              <LinkedInShareBox />
            </Reveal>
          </div>
        </section>
      </main>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-[#1E2B45] bg-[#090F1C]">
        <div className="max-w-[1200px] mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <span>© 2026 {PROFILE.fullName} · {PROFILE.location}</span>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <a href="#projets" className="hover:text-[#F8FAFC] transition-colors">
              Projets
            </a>
            <a href="#parcours" className="hover:text-[#F8FAFC] transition-colors">
              Parcours
            </a>
            <a
              href="/assets/downloads/Portfolio-Sonia-Jemaa.html"
              download="Portfolio-Sonia-Jemaa.html"
              className="hover:text-[#F8FAFC] transition-colors"
            >
              Portfolio HTML
            </a>
            <a
              href={PROFILE.pffReportUrl}
              download="Rapport-PFF-Sonia-Jemaa-Supervision-Proactive.pdf"
              className="hover:text-[#F8FAFC] transition-colors"
            >
              Télécharger PFF
            </a>
            <a
              href={PROFILE.cvUrl}
              download="CV-Sonia-Jemaa.pdf"
              className="hover:text-[#F8FAFC] transition-colors"
            >
              CV PDF
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F8FAFC] transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>

      {/* Case Study Lightbox Modal */}
      {activeProject && (
        <CaseStudyModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
          onPrev={handlePrevProject}
          onNext={handleNextProject}
          currentIndex={activeIndex}
          totalCount={PROJECTS.length}
        />
      )}
    </div>
  );
}
