export type ProjectCategory =
  | 'Tous'
  | 'VPN & Cybersécurité'
  | 'Réseaux & Cisco'
  | 'Systèmes & Virtualisation'
  | 'Supervision & VoIP'
  | 'Fibre & Télécoms'
  | 'Création Digitale & Web';

export type DiagramId =
  | 'cisco-vlan'
  | 'proxmox-cluster'
  | 'windows-ad'
  | 'nagios-grafana'
  | 'gpon-ftth'
  | 'voip-3cx'
  | 'firewall-dmz'
  | 'vpn-ipsec-wireguard'
  | 'linux-fail2ban'
  | 'nac-syslog-8021x'
  | 'suricata-ids-3cx'
  | 'intervlan-acl'
  | 'invitora-digital';

export interface ConfigSnippet {
  title: string;
  language: string;
  context: string;
  code: string;
}

export interface ProjectPhase {
  step: string;
  title: string;
  detail: string;
}

export interface ProjectGalleryItem {
  src: string;
  title: string;
  caption: string;
  chapter: string;
}

export interface IpTableRow {
  equipment: string;
  role: string;
  os: string;
  ip: string;
  gateway: string;
  protocol: string;
}

export interface Project {
  id: string;
  diagramId: DiagramId;
  featured?: boolean;
  title: string;
  shortTitle: string;
  category: Exclude<ProjectCategory, 'Tous'>;
  contextLabel: string;
  period: string;
  role: string;
  image?: string;
  imageAlt?: string;
  imageFit?: 'cover' | 'contain';
  gallery?: ProjectGalleryItem[];
  ipTable?: IpTableRow[];
  reportUrl?: string;
  reportFilename?: string;
  externalUrl?: string;
  externalLabel?: string;
  summary: string;
  problem: string;
  objective: string;
  technologies: string[];
  phases: ProjectPhase[];
  architectureNotes: string[];
  snippets: ConfigSnippet[];
  deliverables: string[];
  metrics: { value: string; label: string }[];
  interviewPoints: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  type: 'Emploi' | 'Freelance' | 'Stage';
  highlights: string[];
  keyTools: string[];
}

export interface EducationItem {
  degree: string;
  school: string;
  period: string;
  note: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface CertificationItem {
  title: string;
  domain: 'Réseaux & Cybersécurité' | 'Informatique & Développement' | 'Bureautique';
  issuer?: string;
}

export const PROFILE = {
  fullName: 'Sonia Jemaa',
  title: 'Technicienne Supérieure en Infrastructure et Réseaux d’Accès',
  shortRole: 'Technicienne Supérieure en Infrastructure et Réseaux d’Accès',
  location: 'Tunis, Ben Arous, Tunisie',
  mobility: 'Permis B',
  email: 'soniajemaa2@gmail.com',
  phone: '(+216) 50 919 847',
  phoneHref: 'tel:+21650919847',
  linkedinUrl: 'https://www.linkedin.com/in/sonia-jemaa-872852314',
  linkedinDisplay: 'linkedin.com/in/sonia-jemaa-872852314',
  cvUrl: '/assets/downloads/CV-Sonia-Jemaa.pdf',
  pffReportUrl: '/assets/downloads/Rapport-PFF-Sonia-Jemaa-Supervision-Proactive.pdf',
  portfolioUrl: 'https://ais-pre-p4b3fctjbxea5u6hr5zlab-873091251209.europe-west2.run.app',
  heroSummary:
    "Diplômée en Infrastructure et Réseaux d’Accès (CSFT Cité El Khadra, décembre 2025) et certifiée Cisco CCNA v7, je conçois, sécurise et supervise des infrastructures réseaux, solutions Nagios / Prometheus / Grafana, IDS Suricata, tunnels VPN et réseaux d’accès fibre GPON. Mon parcours combine dix stages terrain et des missions freelance orientées fiabilité et documentation.",
  aboutExtended:
    "Passionnée par l'ingénierie des infrastructures, des réseaux d'accès et de la cybersécurité, j'interviens sur la supervision proactive (Nagios Core 4.5.9, Suricata IDS 7.0.3, Prometheus, Grafana), la téléphonie IP 3CX, la segmentation VLAN Cisco, les tunnels VPN (IPsec, WireGuard), les pare-feux DMZ, le durcissement Linux, Active Directory / GPO, la virtualisation Proxmox VE et la fibre GPON/FTTH.",
  languages: [
    { name: 'Arabe', level: 'Langue maternelle' },
    { name: 'Français', level: 'Avancé' },
    { name: 'Anglais', level: 'Intermédiaire' },
  ],
  qualities: [
    'Esprit d’équipe',
    'Autonomie',
    'Créativité',
    'Gestion du stress',
    'Communication',
    'Adaptabilité',
  ],
  interests: ['Peinture', 'Développement personnel'],
};

export const HERO_METRICS = [
  { value: '10+', label: 'Stages & missions techniques (2021–2026)' },
  { value: '13', label: 'Études de cas & projets documentés' },
  { value: '172 p.', label: 'Rapport de PFF Supervision Proactive (CTI-NETWORK)' },
  { value: '10', label: 'Certifications Cisco, Cyber & IT' },
];

export const PFF_IP_TABLE: IpTableRow[] = [
  {
    equipment: 'Serveur Nagios & Stack',
    role: 'Supervision, IDS Suricata, Prometheus & Grafana',
    os: 'Ubuntu 24.04.3 LTS',
    ip: '192.168.0.181/24',
    gateway: '192.168.0.1',
    protocol: 'Nagios 4.5.9 · Postfix · Suricata 7.0.3 · Ports 9090/9117/3000',
  },
  {
    equipment: 'Serveur 3CX (VoIP)',
    role: 'IP-PBX Téléphonie IP & Base PostgreSQL',
    os: 'Debian 12',
    ip: '192.168.0.180/24',
    gateway: '192.168.0.1',
    protocol: 'SNMP OIDs · TCP 5060/5090/5432 · HTTPS 5001 · ICMP',
  },
  {
    equipment: 'PC_SONIA',
    role: 'Poste utilisateur supervisé',
    os: 'Windows 11',
    ip: '192.168.0.120/24',
    gateway: '192.168.0.1',
    protocol: 'NSClient++ 0.5.2.35 · NRPE TCP 5666',
  },
  {
    equipment: 'Yealink T21P E2 (#1)',
    role: 'Téléphone IP physique — Ext. 1000',
    os: 'Firmware Yealink',
    ip: '192.168.0.182/24',
    gateway: '192.168.0.1',
    protocol: 'SIP UDP 5060 · Supervision ICMP',
  },
  {
    equipment: 'Yealink T21P E2 (#2)',
    role: 'Téléphone IP physique — Ext. 1001',
    os: 'Firmware Yealink',
    ip: '192.168.0.183/24',
    gateway: '192.168.0.1',
    protocol: 'SIP UDP 5060 · Supervision ICMP',
  },
  {
    equipment: 'Routeur passerelle',
    role: 'Passerelle LAN & accès Internet',
    os: 'Firmware routeur',
    ip: '192.168.0.1/24',
    gateway: '—',
    protocol: 'ICMP (check_ping)',
  },
  {
    equipment: 'VM Kali Linux (Test)',
    role: 'Simulation contrôlée de tentatives intrusion',
    os: 'Kali Linux 2025.3',
    ip: '192.168.0.184 / .200',
    gateway: '192.168.0.1',
    protocol: 'Tests curl HTTPS 5001 & nmap UDP 5060',
  },
];

export const PFF_ARCHITECTURE_VIEWS = [
  {
    id: 'supervision',
    label: '1. Supervision Nagios Core',
    src: '/assets/pff/pff-arch-supervision.png',
    title: 'Architecture de supervision multi-protocoles (Chapitre 3)',
    description:
      'Le serveur Nagios Core 4.5.9 (192.168.0.181) centralise l’état de santé du réseau 192.168.0.0/24 : SNMP & checks TCP vers le serveur 3CX (192.168.0.180), NSClient++ / NRPE port 5666 vers PC_SONIA (192.168.0.120), et sondes ICMP vers les deux téléphones IP Yealink T21P E2 et le routeur passerelle.',
  },
  {
    id: '3cx-voip',
    label: '2. Téléphonie IP 3CX',
    src: '/assets/pff/pff-3cx-arch.png',
    title: 'Architecture du système VoIP 3CX v20 & Yealink (Chapitre 2)',
    description:
      'Serveur IP-PBX 3CX v20.0 Update 7 hébergé sur Debian 12 (192.168.0.180, FQDN ctilab.my3cx.fr). Il interconnecte les postes physiques Yealink T21P E2 (extensions 1000 sur .182 et 1001 sur .183), le client Web/Softphone HTTPS (port 5001) et les flux médias RTP (9000–10999 UDP) via les ports SIP 5060/5061 et Tunnel 5090.',
  },
  {
    id: 'suricata',
    label: '3. Sécurité Suricata IDS',
    src: '/assets/pff/pff-arch-suricata.png',
    title: 'Intégration Suricata IDS 7.0.3 & détection sur 3CX (Chapitre 4)',
    description:
      'Suricata inspecte le trafic ciblant le serveur 3CX (SIP 5060 UDP/TCP et HTTPS 5001 TLS). Toute tentative détectée depuis Kali Linux génère un événement EVE JSON / fast.log lu par le script 3CX Monitor, qui remonte immédiatement un état CRITICAL dans Nagios et envoie une alerte e-mail via Postfix.',
  },
  {
    id: 'grafana',
    label: '4. Stack Prometheus & Grafana',
    src: '/assets/pff/pff-arch-grafana-stack.png',
    title: 'Chaîne de visualisation temps réel (Chapitre 5)',
    description:
      'Node Exporter (1.6.1) collecte les métriques système et un script Python Flask personnalisé (Nagios Exporter sur le port 9117) parse status.dat. Prometheus 2.51.0 agrège l’ensemble des séries temporelles (port 9090) et alimente des tableaux de bord interactifs sous Grafana 10.2.2 (port 3000).',
  },
];

export const PFF_CHAPTERS = [
  {
    num: 'Chapitre 1',
    title: 'Nagios Core 4.5.9 & Alertes SMTP Postfix',
    detail: 'Installation sur Ubuntu 24.04.3 LTS, compilation des plugins 2.4.6, interface Apache2 et configuration du relais SMTP TLS/SASL Postfix pour les alertes automatisées.',
  },
  {
    num: 'Chapitre 2',
    title: 'Téléphonie IP 3CX v20 & Yealink T21P E2',
    detail: 'Déploiement de 3CX sur Debian 12 (192.168.0.180), création des extensions 1000 et 1001, provisioning MAC de 2 téléphones physiques Yealink et validation des appels internes.',
  },
  {
    num: 'Chapitre 3',
    title: 'Supervision Multi-Protocoles du Parc',
    detail: '9 services localhost, supervision Windows via NSClient++/NRPE (5666), 8 services 3CX (ICMP, PostgreSQL 5432, Tunnel 5090, SIP 5060, HTTPS 5001, SNMP CPU/Disk/RAM), téléphones et routeur.',
  },
  {
    num: 'Chapitre 4',
    title: 'Sécurité IDS Suricata 7.0.3 & 3CX Monitor',
    detail: 'Règles locales SID 1000101–1000103, journalisation EVE JSON, script suricata-status-monitor.sh + check_suricata.sh remontant les tentatives d’intrusion Kali Linux dans Nagios.',
  },
  {
    num: 'Chapitre 5',
    title: 'Prometheus 2.51, Nagios Exporter & Grafana 10.2',
    detail: 'Création d’un exporter Python Flask dédié (port 9117), collecte Prometheus (port 9090) et déploiement des dashboards Grafana Node Exporter (ID 1860) et Nagios Exporter.',
  },
];

export const PFF_GALLERY: ProjectGalleryItem[] = [
  {
    src: '/assets/pff/pff-grafana-node-exporter.png',
    title: 'Tableau de bord Grafana — Node Exporter Full (ID 1860)',
    caption: 'Suivi temps réel CPU (19,8 %), RAM (71,8 %), Swap, disque racine, charge système et trafic réseau.',
    chapter: 'Chapitre 5 · Fig. 5.32',
  },
  {
    src: '/assets/pff/pff-grafana-nagios-exporter.png',
    title: 'Tableau de bord Grafana — Nagios Exporter personnalisé',
    caption: 'Vue centralisée des états Nagios exposés par le script Python Flask (port 9117) : 5 hôtes UP, 1 DOWN, services OK/WARNING/CRITICAL.',
    chapter: 'Chapitre 5 · Fig. 5.33',
  },
  {
    src: '/assets/pff/pff-nagios-warning-procs.png',
    title: 'Nagios Core 4.5.9 — Détection WARNING (Total Processes)',
    caption: 'Capture réelle de l’interface web Nagios signalant 386 processus actifs (seuil warning 350, critique 400).',
    chapter: 'Chapitre 3 · Fig. 3.30',
  },
  {
    src: '/assets/pff/pff-nagios-critical-3cx.png',
    title: 'Nagios Core 4.5.9 — Détection CRITICAL (Serveur 3CX arrêté)',
    caption: 'Test réel de coupure VM 3CX (192.168.0.180) : détection ICMP Host Unreachable et alerte automatique.',
    chapter: 'Chapitre 3 · Fig. 3.73',
  },
  {
    src: '/assets/pff/pff-suricata-fastlog.png',
    title: 'Suricata IDS 7.0.3 — Détection HTTPS TLS 5001 (fast.log)',
    caption: 'Règle personnalisée SID 1000103 déclenchée en temps réel lors d’une tentative curl depuis Kali Linux (192.168.0.200 → 192.168.0.180:5001).',
    chapter: 'Chapitre 4 · Fig. 4.32',
  },
  {
    src: '/assets/pff/pff-3cx-dashboard.png',
    title: 'Console Admin 3CX v20.0 Update 7 (ctilab.my3cx.fr)',
    caption: 'Tableau de bord réel de l’IP-PBX CTI NETWORK affichant l’état du système et les ports actifs : SIP 5060/5061, Tunnel 5090, Médias 9000–10999 et HTTP/HTTPS 5000–5001.',
    chapter: 'Chapitre 2 · Fig. 2.35',
  },
  {
    src: '/assets/pff/pff-3cx-ext1000.png',
    title: 'Création de l’utilisateur 3CX — Extension 1000',
    caption: 'Configuration du profil interne sonia jemaa (extension 1000) dans la console d’administration 3CX.',
    chapter: 'Chapitre 2 · Fig. 2.36',
  },
  {
    src: '/assets/pff/pff-yealink-phone.png',
    title: 'Poste physique Yealink T21P E2 — Extension 1000',
    caption: 'Enregistrement SIP validé auprès du serveur IP-PBX 3CX (192.168.0.180:5060).',
    chapter: 'Chapitre 2 · Fig. 2.43',
  },
  {
    src: '/assets/pff/pff-yealink-1001.png',
    title: 'Poste physique Yealink T21P E2 — Extension 1001',
    caption: 'Second téléphone IP physique provisionné (192.168.0.183) et prêt pour les tests d’appels internes.',
    chapter: 'Chapitre 2 · Fig. 2.49',
  },
  {
    src: '/assets/pff/pff-yealink-call-test.png',
    title: 'Test d’appel réel — Yealink T21P E2 (1000 → 1001)',
    caption: 'Photo prise lors de la validation terrain : appel VoIP établi entre les deux postes physiques Yealink enregistrés sur 3CX.',
    chapter: 'Chapitre 2 · Fig. 2.50',
  },
  {
    src: '/assets/pff/pff-3cx-webcall.png',
    title: 'Test d’appel 3CX Web Client → IP Phone 1001',
    caption: 'Validation de la convergence web/matériel : appel initié depuis le softphone web 3CX vers le téléphone physique Yealink 1001.',
    chapter: 'Chapitre 2 · Fig. 2.51',
  },
  {
    src: '/assets/pff/pff-nagios-ui-home.png',
    title: 'Interface d’accueil Nagios Core',
    caption: 'Vue globale de disponibilité des hôtes après compilation et déploiement sous Apache2.',
    chapter: 'Chapitre 1 · Fig. 1.41',
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Tous',
  'Supervision & VoIP',
  'VPN & Cybersécurité',
  'Réseaux & Cisco',
  'Systèmes & Virtualisation',
  'Fibre & Télécoms',
  'Création Digitale & Web',
];

export const PROJECTS: Project[] = [
  {
    id: 'supervision-proactive-nagios-grafana',
    diagramId: 'nagios-grafana',
    featured: true,
    title: 'Mise en place d’une solution de supervision réseau proactive : Nagios Core, 3CX, Suricata IDS, Prometheus & Grafana',
    shortTitle: 'PFF : Supervision Nagios, Suricata & Grafana',
    category: 'Supervision & VoIP',
    contextLabel: 'Rapport PFF — CTI-NETWORK, Tunis',
    period: '2025 – 2026',
    role: 'Technicienne Supérieure — PFF (172 pages)',
    image: '/assets/pff/pff-arch-supervision.png',
    imageAlt: 'Schéma réel d’architecture de supervision Nagios, 3CX, PC_SONIA, Yealink et routeur',
    imageFit: 'contain',
    reportUrl: '/assets/downloads/Rapport-PFF-Sonia-Jemaa-Supervision-Proactive.pdf',
    reportFilename: 'Rapport-PFF-Sonia-Jemaa-Supervision-Proactive.pdf',
    ipTable: PFF_IP_TABLE,
    gallery: PFF_GALLERY,
    summary:
      'Projet de fin de formation complet réalisé dans le cadre de CTI-NETWORK (encadrante CSFT : Mme Bejaoui Hela, encadrant entreprise : M. El Oud Bilel). Déploiement d’une chaîne complète de supervision proactive combinant Nagios Core 4.5.9, alertes SMTP Postfix, téléphonie IP 3CX + Yealink T21P E2, détection d’intrusion Suricata IDS 7.0.3, exporter Python Flask, Prometheus 2.51 et Grafana 10.2.2.',
    problem:
      'L’absence de supervision centralisée obligeait à détecter les incidents après coup (supervision réactive), sans visibilité unifiée sur la santé du serveur 3CX, des postes utilisateurs ni des tentatives d’accès anormales.',
    objective:
      'Passer d’une approche réactive à une supervision préventive en unifiant les contrôles systèmes (NRPE, SNMP), la disponibilité réseau/VoIP (ICMP, TCP), la sécurité IDS (Suricata) et la visualisation graphique temps réel (Prometheus / Grafana).',
    technologies: [
      'Nagios Core 4.5.9',
      'Nagios Plugins 2.4.6',
      'SNMP v2c/v3 (OIDs)',
      'NRPE / NSClient++',
      'Postfix SMTP',
      '3CX v20 & Yealink T21P',
      'Suricata IDS 7.0.3',
      'Prometheus 2.51',
      'Python Flask Exporter',
      'Grafana 10.2.2',
    ],
    phases: [
      {
        step: '01',
        title: 'Nagios Core 4.5.9 & Alertes e-mail Postfix (Ch. 1)',
        detail:
          'Compilation de Nagios Core et des plugins sur Ubuntu 24.04.3 LTS (192.168.0.181), sécurisation de l’accès web Apache2 et configuration du relais SMTP TLS/SASL Postfix pour notifier les états PROBLEM / RECOVERY.',
      },
      {
        step: '02',
        title: 'Téléphonie IP 3CX v20 & Yealink T21P E2 (Ch. 2)',
        detail:
          'Installation de 3CX sur Debian 12 (192.168.0.180), création des extensions 1000 et 1001, provisioning MAC de 2 téléphones physiques Yealink et validation des appels internes.',
      },
      {
        step: '03',
        title: 'Supervision multi-protocoles du réseau (Ch. 3)',
        detail:
          'Supervision de 9 services sur localhost, du poste Windows 11 PC_SONIA via NSClient++/NRPE (port 5666), de 8 services 3CX (ICMP, PostgreSQL 5432, Tunnel 5090, SIP 5060, HTTPS 5001, SNMP CPU/Disk/RAM), des postes Yealink et du routeur.',
      },
      {
        step: '04',
        title: 'Sécurité IDS Suricata & script 3CX Monitor (Ch. 4)',
        detail:
          'Déploiement de Suricata 7.0.3 avec règles locales SID 1000101–1000103 ciblant le serveur 3CX, intégration passive dans Nagios via /opt/suricata-status-monitor.sh (CRITICAL puis retour OK après 30 s) et tests d’intrusion depuis Kali Linux.',
      },
      {
        step: '05',
        title: 'Visualisation Grafana via Prometheus & Python (Ch. 5)',
        detail:
          'Déploiement de Node Exporter 1.6.1, développement d’un Nagios Exporter en Python Flask (port 9117 parsant status.dat), collecte Prometheus 2.51 (port 9090) et dashboards Grafana 10.2.2.',
      },
    ],
    architectureNotes: [
      'Supervision 3CX complète : vérification des ports TCP critiques (5432 PostgreSQL, 5090 Tunnel, 5060 SIP, 5001 HTTPS) + métriques SNMP OIDs (.1.3.6.1.4.1.2021.11.9.0 CPU, .1.3.6.1.4.1.2021.9.1.9.1 Disk, .1.3.6.1.4.1.2021.4.6.0 RAM).',
      'Passerelle entre sécurité et supervision : Suricata alimente eve.json & fast.log → le script Bash 3CX Monitor envoie la commande externe Nagios et déclenche l’alerte SMTP immédiatement.',
      'Observabilité moderne : Prometheus récupère les métriques de Node Exporter et de l’exporter Python Flask (port 9117) toutes les 15 secondes pour Grafana.',
    ],
    snippets: [
      {
        title: 'Supervision SNMP CPU du serveur 3CX (Nagios Core)',
        language: 'Nagios Config',
        context: 'Extrait du chapitre 3 (p. 98–99) utilisant l’OID UCD-SNMP CPU pour anticiper la surcharge de l’IP-PBX.',
        code: `define command {
    command_name    check_snmp
    command_line    $USER1$/check_snmp -H $HOSTADDRESS$ -C $ARG1$ -o $ARG2$ -w $ARG3$ -c $ARG4$
}

define service {
    use                     generic-service
    host_name               3CX Server
    service_description     CPU Usage
    check_command           check_snmp!public!.1.3.6.1.4.1.2021.11.9.0!80!90
}`,
      },
      {
        title: 'Règles Suricata personnalisées protégeant 3CX (suricata-3cx.rules)',
        language: 'Suricata Rules',
        context: 'Extrait du chapitre 4 (p. 119) détectant les accès SIP 5060 UDP/TCP et HTTPS 5001 vers 192.168.0.180.',
        code: `alert udp any any -> 192.168.0.180 5060 (msg:"SURICATA_SIP 5060: Tentative de communication SIP vers 3CX"; content:"OPTIONS"; nocase; sid:1000101; rev:1;)
alert tcp any any -> 192.168.0.180 5060 (msg:"SURICATA_SIP 5060: Tentative de communication SIP vers 3CX"; content:"OPTIONS"; nocase; sid:1000102; rev:1;)
alert tls any any -> 192.168.0.180 5001 (msg:"SURICATA_TLS 5001: Connexion HTTPS detectee vers 3CX"; sid:1000103; rev:1;)`,
      },
      {
        title: 'Nagios Exporter personnalisé en Python Flask (port 9117)',
        language: 'Python (Flask)',
        context: 'Extrait du chapitre 5 (p. 139–140) exposant les états hôtes et services de Nagios au format Prometheus.',
        code: `STATUS_PATHS = [
    '/usr/local/nagios/var/status.dat',
    '/var/log/nagios/status.dat',
    '/var/nagios/status.dat',
    '/var/lib/nagios/status.dat'
]

# Agrégation des totaux exposés sur /metrics pour Prometheus
output.extend([
    '# HELP nagios_hosts_total Total des hotes par etat',
    '# TYPE nagios_hosts_total gauge',
    f'nagios_hosts_total{{state="up"}} {hosts_up}',
    f'nagios_hosts_total{{state="down"}} {hosts_down}',
    f'nagios_services_total{{state="ok"}} {services_ok}',
    f'nagios_services_total{{state="warning"}} {services_warning}',
    f'nagios_services_total{{state="critical"}} {services_critical}',
])`,
      },
    ],
    deliverables: [
      'Rapport complet de Projet de Fin de Formation (172 pages, 5 chapitres)',
      'Serveur Nagios Core 4.5.9 opérationnel + alertes Postfix SMTP',
      'Couplage Suricata IDS 7.0.3 ↔ Nagios (script 3CX Monitor + règles locales)',
      'Exporter Python Flask (port 9117) intégré à Prometheus & Grafana',
      'Tests complets validés sur VM & téléphones IP physiques Yealink T21P E2',
    ],
    metrics: [
      { value: '−70 %', label: 'Temps de détection estimé des incidents (PFF)' },
      { value: '5 chapitres', label: 'Nagios · 3CX · Parc · Suricata · Grafana' },
      { value: '172 p.', label: 'Documentation technique & captures réelles' },
    ],
    interviewPoints: [
      'Expliquer l’architecture complète de bout en bout : collecte (NRPE, SNMP, ICMP, TCP) → alerte (Postfix SMTP) → détection sécurité (Suricata) → visualisation (Exporter Python → Prometheus → Grafana).',
      'Décrire la différence entre le port 5666 (NRPE / NSClient++), le port 5060 (SIP), le port 5090 (Tunnel 3CX), le port 9090 (Prometheus) et le port 9117 (Nagios Exporter).',
      'Expliquer comment Suricata communique une alerte à Nagios via les commandes externes (`nagios.cmd`) et pourquoi l’état revient automatiquement à OK après 30 secondes.',
    ],
  },
  {
    id: 'suricata-ids-3cx-nagios',
    diagramId: 'suricata-ids-3cx',
    title: 'Sécurisation de la téléphonie IP 3CX avec Suricata IDS 7.0.3 & remontée temps réel dans Nagios',
    shortTitle: 'IDS Suricata 7.0.3 & protection VoIP 3CX',
    category: 'VPN & Cybersécurité',
    contextLabel: 'Chapitre 4 du Rapport PFF — CTI-NETWORK',
    period: '2025 – 2026',
    role: 'Sécurité réseau & détection d’intrusions',
    image: '/assets/pff/pff-arch-suricata.png',
    imageAlt: 'Schéma réel d’architecture sécurité Suricata IDS protégeant le serveur 3CX',
    imageFit: 'contain',
    gallery: [
      {
        src: '/assets/pff/pff-arch-suricata.png',
        title: 'Architecture de sécurité Suricata IDS + 3CX + Nagios',
        caption: 'Supervision du trafic réseau entre la machine de test Kali Linux (192.168.0.184/.200) et le serveur 3CX (192.168.0.180).',
        chapter: 'Chapitre 4 · Fig. 4.1',
      },
      {
        src: '/assets/pff/pff-suricata-fastlog.png',
        title: 'Détection temps réel dans /var/log/suricata/fast.log',
        caption: 'Alerte SID 1000103 déclenchée lors d’une connexion TLS sur le port 5001 du serveur 3CX.',
        chapter: 'Chapitre 4 · Fig. 4.32',
      },
      {
        src: '/assets/pff/pff-nagios-critical-3cx.png',
        title: 'Alerte CRITICAL remontée dans Nagios Core',
        caption: 'Corrélation directe entre les événements de sécurité / disponibilité et l’interface centrale de supervision.',
        chapter: 'Chapitre 3 · Fig. 3.73',
      },
    ],
    summary:
      'Déploiement de Suricata IDS 7.0.3 avec les règles ET Open et 3 règles personnalisées protégeant spécifiquement les ports critiques 3CX (SIP 5060 UDP/TCP et HTTPS 5001 TLS). Conception du script Bash 3CX Monitor corrélant les logs EVE JSON avec Nagios et envoyant des alertes contextuelles par e-mail.',
    problem:
      'Un serveur VoIP 3CX exposé ou accessible sur le LAN est une cible privilégiée pour les scans SIP, les tentatives d’énumération et les accès non autorisés à l’interface d’administration HTTPS.',
    objective:
      'Inspecter le trafic ciblant l’IP-PBX en temps réel, alerter instantanément l’équipe IT via Nagios et e-mail, et valider la chaîne de détection par des tests contrôlés depuis Kali Linux.',
    technologies: ['Suricata IDS 7.0.3', 'ET Open Rules', 'AF_PACKET', 'EVE JSON', 'Bash Scripting', 'Kali Linux 2025.3', 'Nmap / curl', 'Nagios External Cmd'],
    phases: [
      {
        step: '01',
        title: 'Déploiement de Suricata 7.0.3 & activation ET Open',
        detail:
          'Installation sur Ubuntu Server, activation de la source de règles Emerging Threats Open et paramétrage de la capture AF_PACKET sur l’interface ens33.',
      },
      {
        step: '02',
        title: 'Règles personnalisées SIP & TLS 3CX',
        detail:
          'Rédaction de 3 signatures locales dans suricata-3cx.rules : SID 1000101 (SIP UDP 5060), SID 1000102 (SIP TCP 5060) et SID 1000103 (TLS HTTPS 5001).',
      },
      {
        step: '03',
        title: 'Automatisation via suricata-status-monitor.sh',
        detail:
          'Lecture continue de /var/log/suricata/eve.json, envoi d’un état CRITICAL (code 2) via /usr/local/nagios/var/rw/nagios.cmd, notification e-mail immédiate puis retour automatique à OK après 30 secondes.',
      },
      {
        step: '04',
        title: 'Tests contrôlés depuis Kali Linux',
        detail:
          'Simulation d’un accès HTTPS (`curl -k https://192.168.0.180:5001`) et d’un scan SIP UDP (`nmap -sU -p 5060 192.168.0.180`) confirmant la détection en quelques secondes.',
      },
    ],
    architectureNotes: [
      'Validation systématique de la syntaxe YAML avant démarrage via `suricata -T -c /etc/suricata/suricata.yaml`.',
      'Logs structurés au format JSON (`eve.json`) prêts à être exploités par des scripts d’automatisation ou un SIEM.',
    ],
    snippets: [
      {
        title: 'Fonction d’envoi dynamique vers Nagios (suricata-status-monitor.sh)',
        language: 'Bash',
        context: 'Injecte immédiatement un changement d’état dans le fichier de commandes externes de Nagios Core.',
        code: `send_nagios_command() {
    local state=$1
    local message=$2
    local timestamp=$(date +%s)

    case $state in
        "CRITICAL") state_code=2 ;;
        "WARNING")  state_code=1 ;;
        "OK")       state_code=0 ;;
    esac

    echo "[$timestamp] PROCESS_SERVICE_CHECK_RESULT;$NAGIOS_HOST;$NAGIOS_SERVICE;$state_code;$message" >> "$NAGIOS_CMD"
}`,
      },
    ],
    deliverables: [
      'Configuration Suricata 7.0.3 (af-packet + EVE JSON)',
      'Fichier suricata-3cx.rules (3 signatures personnalisées SID 1000101–1000103)',
      'Script /opt/suricata-status-monitor.sh & plugin check_suricata.sh',
      'Preuves réelles de détection (fast.log, tests curl/nmap Kali Linux)',
    ],
    metrics: [
      { value: '3 règles', label: 'Signatures personnalisées 3CX (SIP & TLS)' },
      { value: '30 s', label: 'Retour automatique à l’état OK' },
      { value: 'EVE JSON', label: 'Journalisation structurée exploitée en continu' },
    ],
    interviewPoints: [
      'Expliquer la différence entre un IDS (détection et alerte passive, comme Suricata configuré ici) et un IPS (blocage actif en coupure).',
      'Comment un script Bash peut surveiller eve.json et piloter Nagios via les commandes externes (`PROCESS_SERVICE_CHECK_RESULT`).',
    ],
  },
  {
    id: 'telephonie-ip-3cx-voip-sip',
    diagramId: 'voip-3cx',
    title: 'Déploiement 3CX v20 sur Debian 12 & provisioning de téléphones IP Yealink T21P E2',
    shortTitle: 'Téléphonie IP 3CX & Yealink T21P E2',
    category: 'Supervision & VoIP',
    contextLabel: 'Chapitre 2 du Rapport PFF — CTI-NETWORK',
    period: '2025 – 2026',
    role: 'Administration IP-PBX 3CX & tests réels',
    image: '/assets/pff/pff-yealink-call-test.png',
    imageAlt: 'Photo réelle d’un test d’appel entre deux téléphones physiques Yealink T21P E2',
    imageFit: 'cover',
    gallery: [
      {
        src: '/assets/pff/pff-3cx-arch.png',
        title: 'Architecture globale du système VoIP 3CX',
        caption: 'Interactions entre serveur 3CX, Trunk SIP, téléphones IP physiques, softphone web et réseau LAN.',
        chapter: 'Chapitre 2 · Fig. 2.2',
      },
      {
        src: '/assets/pff/pff-3cx-dashboard.png',
        title: 'Console Admin 3CX v20.0 Update 7 (ctilab.my3cx.fr)',
        caption: 'Vue d’administration CTI NETWORK affichant les ports SIP 5060/5061, Tunnel 5090, Médias 9000–10999 et HTTP/HTTPS 5000–5001.',
        chapter: 'Chapitre 2 · Fig. 2.35',
      },
      {
        src: '/assets/pff/pff-3cx-ext1000.png',
        title: 'Création utilisateur — Extension 1000 (sonia jemaa)',
        caption: 'Paramétrage d’une extension interne dans la console de gestion 3CX v20.',
        chapter: 'Chapitre 2 · Fig. 2.36',
      },
      {
        src: '/assets/pff/pff-yealink-phone.png',
        title: 'Poste Yealink T21P E2 configuré (Ext. 1000)',
        caption: 'Téléphone IP physique opérationnel associé à l’extension 1000 (192.168.0.182).',
        chapter: 'Chapitre 2 · Fig. 2.43',
      },
      {
        src: '/assets/pff/pff-yealink-1001.png',
        title: 'Poste Yealink T21P E2 configuré (Ext. 1001)',
        caption: 'Second téléphone IP physique enregistré sur le serveur 3CX (192.168.0.183).',
        chapter: 'Chapitre 2 · Fig. 2.49',
      },
      {
        src: '/assets/pff/pff-yealink-call-test.png',
        title: 'Test d’appel réel entre postes 1000 et 1001',
        caption: 'Deux téléphones physiques Yealink T21P E2 enregistrés sur 3CX effectuant un appel VoIP interne.',
        chapter: 'Chapitre 2 · Fig. 2.50',
      },
      {
        src: '/assets/pff/pff-3cx-webcall.png',
        title: 'Test d’appel 3CX Web Client → IP Phone 1001',
        caption: 'Appel VoIP initié depuis l’interface web 3CX vers le poste physique Yealink 1001.',
        chapter: 'Chapitre 2 · Fig. 2.51',
      },
    ],
    summary:
      'Installation complète de l’IP-PBX 3CX v20.0.7 sur Debian 12 (192.168.0.180), création des comptes utilisateurs (extensions 1000 & 1001), provisioning MAC de deux téléphones physiques Yealink T21P E2 et validation par appels réels IP Phone ↔ IP Phone et 3CX Web ↔ IP Phone.',
    problem:
      'La téléphonie traditionnelle limite la mobilité, coûte cher en maintenance et reste isolée du système de supervision informatique global.',
    objective:
      'Déployer un standard IP moderne multi-supports (postes physiques, application web/mobile) entièrement intégré à la supervision Nagios.',
    technologies: ['3CX v20.0.7', 'Debian 12', 'Yealink T21P E2', 'SIP / RTP', 'PostgreSQL 5432', 'Tunnel 5090', 'HTTPS 5001', 'Supervision Nagios'],
    phases: [
      {
        step: '01',
        title: 'Installation Debian 12 & paquet 3cxpbx',
        detail:
          'Préparation de la VM Debian 12 (adresse statique 192.168.0.180/24), ajout du dépôt officiel 3CX et installation de 3cxpbx v20.0.7.',
      },
      {
        step: '02',
        title: 'Création des utilisateurs & extensions 1000 / 1001',
        detail:
          'Paramétrage des profils, attribution des extensions internes et activation des interfaces WebClient.',
      },
      {
        step: '03',
        title: 'Provisioning des 2 téléphones physiques Yealink T21P E2',
        detail:
          'Déclaration des adresses MAC dans 3CX, configuration IP statique (192.168.0.182 et 192.168.0.183) et enregistrement SIP sur le port 5060.',
      },
      {
        step: '04',
        title: 'Recette par tests d’appels réels & supervision',
        detail:
          'Validation des appels bidirectionnels IP Phone ↔ IP Phone et 3CX Web ↔ IP Phone, puis supervision continue sous Nagios.',
      },
    ],
    architectureNotes: [
      'Ports réseau 3CX vérifiés : SIP 5060, SIPS 5061, Tunnel 5090, Médias RTP 9000–10999, HTTP 5000, HTTPS 5001.',
      'Intégration directe avec le chapitre 3 (supervision TCP/ICMP/SNMP) et le chapitre 4 (détection Suricata IDS).',
    ],
    snippets: [
      {
        title: 'Checklist de ports & flux pare-feu pour 3CX',
        language: 'Firewall / NAT',
        context: 'Ouverture minimale recommandée pour le bon fonctionnement de la signalisation SIP et des flux audio RTP.',
        code: `# Signalisation SIP & Secure SIP (TLS)
ALLOW  UDP/TCP  5060       (Trunk SIP & téléphones LAN)
ALLOW  TCP      5061       (SIP TLS chiffré — recommandé)

# Flux média audio RTP
ALLOW  UDP      9000-10999 (Entrant/Sortant NAT 1:1)

# Tunnel 3CX & console admin
ALLOW  TCP/UDP  5090       (3CX Tunnel)
ALLOW  TCP      5001       (Interface Web HTTPS 3CX)`,
      },
    ],
    deliverables: [
      'Serveur 3CX v20.0.7 opérationnel sur Debian 12',
      'Deux postes physiques Yealink T21P E2 enregistrés et testés',
      'Documentation d’installation, plan d’extensions et preuves photo d’appels',
    ],
    metrics: [
      { value: '2 postes', label: 'Yealink T21P E2 physiques validés' },
      { value: 'v20.0.7', label: '3CX déployé sur Debian 12' },
      { value: 'Nagios', label: '8 services 3CX supervisés en continu' },
    ],
    interviewPoints: [
      'Différence entre la signalisation SIP (port 5060/5061) et le flux audio RTP (ports UDP 9000–10999).',
      'Expliquer comment on provisionne un téléphone IP physique (adresse MAC, IP du serveur SIP, identifiants d’extension).',
    ],
  },
  {
    id: 'vpn-ipsec-multisite-wireguard',
    diagramId: 'vpn-ipsec-wireguard',
    title: 'Interconnexion multi-sites par VPN IPsec Site-to-Site & télétravail WireGuard',
    shortTitle: 'VPN IPsec Site-à-Site & WireGuard',
    category: 'VPN & Cybersécurité',
    contextLabel: 'Mission freelance & lab sécurité',
    period: '2026',
    role: 'Conception & sécurisation VPN',
    image: '/assets/projects/vpn-ipsec.jpg',
    imageAlt: 'Baie réseau 19 pouces équipée de commutateurs et routeur Cisco 800 Series pour interconnexion VPN',
    summary:
      'Mise en place d’un tunnel VPN IPsec (IKEv2 / AES-256) reliant de manière chiffrée deux sites distants (siège & agence), complété par un serveur WireGuard pour l’accès nomade sécurisé des équipes techniques sans exposer de ports d’administration internes.',
    problem:
      'Les échanges entre agences et le télétravail via des ports RDP ou SSH exposés directement sur Internet exposent l’entreprise aux interceptions de trafic, aux attaques par force brute et aux compromissions d’identifiants.',
    objective:
      'Chiffrer l’intégralité des communications inter-sites et nomades avec une authentification forte par clés, du routage maîtrisé (split tunneling contrôlé) et une coupure stricte des flux non autorisés.',
    technologies: ['VPN IPsec (IKEv2)', 'WireGuard', 'AES-256-GCM', 'SHA-256', 'Cisco / Linux', 'Clés asymétriques', 'Split Tunneling', 'Pare-feu'],
    phases: [
      {
        step: '01',
        title: 'Plan d’adressage non chevauchant & définition des flux',
        detail:
          'Attribution de sous-réseaux distincts : Site A Siège (192.168.10.0/24), Site B Agence (192.168.20.0/24) et pool télétravail WireGuard (10.8.0.0/24).',
      },
      {
        step: '02',
        title: 'Négociation IPsec IKEv2 Site-to-Site',
        detail:
          'Configuration de la phase 1 (authentification mutuelle, groupe Diffie-Hellman fort) et phase 2 (chiffrement ESP AES-256-GCM, intégrité SHA-256, durée de vie des clés / rekeying).',
      },
      {
        step: '03',
        title: 'Déploiement WireGuard pour le télétravail',
        detail:
          'Génération des paires de clés publique/privée par collaborateur, routage sélectif uniquement vers les serveurs internes autorisés (AllowedIPs) et révocation immédiate possible en cas de perte d’appareil.',
      },
      {
        step: '04',
        title: 'Tests de résilience & vérification du chiffrement',
        detail:
          'Validation des temps de reconnexion après coupure WAN simulée, vérification des sauts de routage et contrôle des règles NAT exemption pour le trafic inter-sites.',
      },
    ],
    architectureNotes: [
      'Deux familles complémentaires : IPsec (standard universel entre routeurs/pare-feux d’entreprise) et WireGuard (protocole moderne ultra-rapide pour les postes mobiles).',
      'NAT Exemption obligatoire : le trafic destiné au site distant ne doit pas être traduit en adresse publique avant d’entrer dans le tunnel.',
      'Principe du moindre privilège : les collaborateurs nomades atteignent uniquement le VLAN Serveurs nécessaire, jamais le réseau de management.',
    ],
    snippets: [
      {
        title: 'Configuration serveur WireGuard (/etc/wireguard/wg0.conf)',
        language: 'WireGuard',
        context: 'Interface VPN d’accès distant restreinte par clés publiques individuelles.',
        code: `[Interface]
Address = 10.8.0.1/24
ListenPort = 51820
PrivateKey = <CLE_PRIVEE_SERVEUR>
PostUp = iptables -A FORWARD -i %i -d 192.168.30.0/26 -j ACCEPT
PostDown = iptables -D FORWARD -i %i -d 192.168.30.0/26 -j ACCEPT

[Peer]
# Collaborateur Technique 01 (accès restreint)
PublicKey = <CLE_PUBLIQUE_CLIENT_01>
AllowedIPs = 10.8.0.2/32`,
      },
      {
        title: 'Extrait politique VPN IPsec IKEv2 (Cisco IOS)',
        language: 'Cisco IOS',
        context: 'Paramètres de chiffrement fort pour relier de façon permanente le siège et l’agence.',
        code: `crypto ikev2 proposal PROP-AES256
 encryption aes-cbc-256
 integrity sha256
 group 14

crypto ipsec transform-set TS-SITE-A-B esp-aes 256 esp-sha256-hmac
 mode tunnel

ip access-list extended ACL-VPN-INTERSITE
 permit ip 192.168.10.0 0.0.0.255 192.168.20.0 0.0.0.255`,
      },
    ],
    deliverables: [
      'Matrice d’adressage inter-sites et registre des pairs WireGuard',
      'Schéma complet des flux chiffrés ESP / UDP 51820',
      'Guide utilisateur de connexion et de révocation rapide d’un accès',
      'Procédure de test de bascule et de reconnexion automatique du tunnel',
    ],
    metrics: [
      { value: 'AES-256', label: 'Chiffrement fort des tunnels IPsec' },
      { value: '2 sites', label: 'Siège & agence interconnectés + nomades' },
      { value: '0', label: 'Port interne exposé sans VPN' },
    ],
    interviewPoints: [
      'Expliquer la différence entre le mode Tunnel (encapsulation IP-dans-IP entre deux passerelles) et le mode Transport dans IPsec.',
      'Pourquoi WireGuard est plus léger et plus simple à auditer qu’OpenVPN (surface de code réduite, cryptographie moderne, reconnexion instantanée en mobilité).',
    ],
  },
  {
    id: 'securite-perimetrique-pare-feu-dmz',
    diagramId: 'firewall-dmz',
    title: 'Pare-feu périmétrique Stateful, segmentation DMZ & politiques de moindre privilège',
    shortTitle: 'Pare-feu, zone DMZ & politiques sécurité',
    category: 'VPN & Cybersécurité',
    contextLabel: 'Stage BTS Tunis & lab cybersécurité',
    period: '2024 – 2026',
    role: 'Sécurité réseau & filtrage',
    image: '/assets/projects/firewall-dmz.jpg',
    imageAlt: 'Appliance pare-feu Cisco ASA 5510 Series et routeur Cisco 1841 en baie',
    summary:
      'Conception et application de politiques de sécurité périmétrique sur un parc de 10 à 30 équipements : filtrage Stateful « Default Deny », isolation des services publics dans une zone démilitarisée (DMZ) et protection stricte du LAN interne.',
    problem:
      'Des règles pare-feu trop permissives (« any-any ») ou l’hébergement d’un serveur web public directement dans le réseau local permettent à un attaquant de pivoter vers les données critiques.',
    objective:
      'Réduire la surface d’attaque par la mise en œuvre d’une architecture à trois zones (WAN, DMZ, LAN) gouvernée par une matrice de flux documentée et justifiée.',
    technologies: ['Pare-feu Stateful', 'DMZ (VLAN 60)', 'ACL étendues', 'Default Deny', 'pfSense / Netfilter', 'Matrice de flux', 'Politiques sécurité'],
    phases: [
      {
        step: '01',
        title: 'Audit des règles existantes & suppression des accès excessifs',
        detail:
          'Recensement des flux légitimes métier (HTTP/HTTPS, DNS, SMTP, AD) et élimination de toute règle trop large ou obsolète sur les 10 à 30 équipements.',
      },
      {
        step: '02',
        title: 'Architecture trois zones : WAN / DMZ / LAN',
        detail:
          'Placement du serveur web/vitrine dans la DMZ (VLAN 60) avec interdiction stricte d’initier des connexions depuis la DMZ vers le LAN interne.',
      },
      {
        step: '03',
        title: 'Application du principe Default Deny & journalisation',
        detail:
          'Déploiement de règles explicites par port et adresse IP source/destination, accompagnées d’une journalisation des tentatives bloquées.',
      },
    ],
    architectureNotes: [
      'Un pare-feu Stateful suit la table des états de connexion : seules les réponses aux sessions initiées légitimement depuis le LAN sont autorisées en retour.',
      'Règle d’or DMZ : WAN → DMZ autorisé uniquement sur 80/443 ; DMZ → LAN bloqué intégralement.',
      'Alignement direct avec la mission de stage chez BTS Tunis (politiques de sécurité sur 10 à 30 équipements).',
    ],
    snippets: [
      {
        title: 'Extrait de matrice & règles de filtrage (pfSense / Netfilter)',
        language: 'Firewall Policy',
        context: 'Ordre de priorité des règles garantissant l’isolation totale entre la DMZ exposée et le réseau interne.',
        code: `# 1. Autoriser HTTPS public uniquement vers le serveur Web en DMZ
PASS   WAN  →  DMZ (192.168.60.10)   TCP/443   [Web public]

# 2. Autoriser l'admin interne vers la DMZ en SSH depuis Mgmt uniquement
PASS   MGMT (10.99.99.0/24)  →  DMZ  TCP/22    [Administration]

# 3. Bloquer explicitement toute tentative DMZ vers LAN (journalisée)
BLOCK  DMZ  →  LAN (192.168.0.0/16)  ANY       [LOG]

# 4. Règle finale implicite
BLOCK  ANY  →  ANY                   ANY       [Default Deny]`,
      },
    ],
    deliverables: [
      'Matrice complète des flux autorisés (Source / Destination / Port / Justification)',
      'Schéma de zonage WAN / DMZ / LAN / Management',
      'Revue de conformité des règles pare-feu et politique de sécurité',
    ],
    metrics: [
      { value: '10–30', label: 'Équipements couverts (stage BTS)' },
      { value: '3 zones', label: 'Séparation stricte WAN · DMZ · LAN' },
      { value: 'Deny All', label: 'Politique par défaut appliquée' },
    ],
    interviewPoints: [
      'Différence entre un filtrage sans état (ACL stateless) et un pare-feu Stateful (suivi des sessions TCP/UDP).',
      'Expliquer pourquoi une DMZ empêche la propagation latérale en cas de compromission d’un site web public.',
    ],
  },
  {
    id: 'durcissement-linux-fail2ban-menaces',
    diagramId: 'linux-fail2ban',
    title: 'Durcissement serveur Linux, protection anti-bruteforce Fail2ban & gestion des menaces',
    shortTitle: 'Durcissement Linux, Fail2ban & Cyber',
    category: 'VPN & Cybersécurité',
    contextLabel: 'Lab cybersécurité & certs Cisco Cyber Threat',
    period: '2025 – 2026',
    role: 'Sécurité systèmes & durcissement',
    image: '/assets/projects/blade-servers.jpg',
    imageAlt: 'Châssis serveurs lames Cisco UCS 5108 en baie datacenter',
    summary:
      'Sécurisation complète d’un serveur Debian Linux exposé aux services critiques : désactivation des services superflus, authentification SSH par clé uniquement, pare-feu local UFW, blocage automatique des tentatives d’intrusion avec Fail2ban et mise à jour de sécurité automatisée.',
    problem:
      'Un serveur Linux fraîchement installé subit rapidement des scans automatisés et des attaques par force brute SSH s’il conserve des mots de passe faibles, l’accès root distant ou des paquets non corrigés.',
    objective:
      'Mettre en place un socle défensif reproductible réduisant drastiquement le risque d’intrusion et répondant aux bonnes pratiques du parcours Cisco Cyber Threat Management.',
    technologies: ['Linux Debian / Kali', 'SSH Hardening', 'Fail2ban', 'UFW / iptables', 'unattended-upgrades', 'Lynis (audit)', 'Gestion des menaces'],
    phases: [
      {
        step: '01',
        title: 'Audit initial de surface d’attaque',
        detail:
          'Identification des ports ouverts, utilisateurs à privilèges et paquets obsolètes à l’aide de commandes système (`ss -tulpn`, `apt list --upgradable`) et audit défensif Lynis.',
      },
      {
        step: '02',
        title: 'Durcissement SSH & principe du moindre privilège',
        detail:
          'Création d’un compte administrateur nominatif sudo, désactivation de `PermitRootLogin` et de l’authentification par mot de passe au profit des clés Ed25519.',
      },
      {
        step: '03',
        title: 'Protection active Fail2ban & pare-feu UFW',
        detail:
          'Bannissement automatique d’une IP source après 3 échecs SSH en 10 minutes, limitation des ports entrants autorisés et activation des correctifs de sécurité automatiques.',
      },
      {
        step: '04',
        title: 'Validation & documentation de la baseline',
        detail:
          'Test contrôlé de bannissement/débannissement d’une IP de lab et rédaction d’une checklist de déploiement réutilisable pour chaque nouveau serveur.',
      },
    ],
    architectureNotes: [
      'Défense en profondeur : même si un mot de passe est deviné, il est refusé (clés SSH), bloqué par Fail2ban et filtré par UFW au niveau du réseau de management.',
      'Les mises à jour automatiques (`unattended-upgrades`) corrigent rapidement les vulnérabilités critiques CVE sans intervention manuelle.',
      'Projet aligné avec les certifications Cisco Cybersecurity Fundamentals et Cyber Threat Management.',
    ],
    snippets: [
      {
        title: 'Jail Fail2ban SSH (/etc/fail2ban/jail.local)',
        language: 'INI / Fail2ban',
        context: 'Bannit automatiquement toute adresse IP effectuant plus de 3 échecs d’authentification SSH.',
        code: `[DEFAULT]
bantime  = 1h
findtime = 10m
maxretry = 3
ignoreip = 127.0.0.1/8 10.99.99.0/24

[sshd]
enabled  = true
port     = ssh
backend  = systemd`,
      },
      {
        title: 'Durcissement UFW & SSH (/etc/ssh/sshd_config)',
        language: 'Bash / Linux',
        context: 'Politique restrictive combinée à l’authentification par clé publique uniquement.',
        code: `sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow from 10.99.99.0/24 to any port 22 proto tcp
sudo ufw enable

# Extraits recommandés dans /etc/ssh/sshd_config
PermitRootLogin no
PasswordAuthentication no
PubkeyAuthentication yes
MaxAuthTries 3`,
      },
    ],
    deliverables: [
      'Script et checklist de durcissement Linux réutilisable',
      'Configuration Fail2ban testée et documentée',
      'Rapport d’audit avant/après durcissement (surface de ports réduite)',
      'Procédure de gestion des mises à jour de sécurité et des clés SSH',
    ],
    metrics: [
      { value: '3 essais', label: 'Seuil de bannissement automatique Fail2ban' },
      { value: 'Ed25519', label: 'Authentification SSH par clé asymétrique' },
      { value: '4 certs', label: 'Socle Cybersécurité Cisco validé' },
    ],
    interviewPoints: [
      'Pourquoi désactiver `PermitRootLogin` et utiliser un compte nominatif avec `sudo` (traçabilité et réduction d’impact).',
      'Expliquer le fonctionnement de Fail2ban : surveillance des journaux d’authentification puis ajout dynamique d’une règle de blocage pare-feu.',
    ],
  },
  {
    id: 'securite-acces-syslog-8021x',
    diagramId: 'nac-syslog-8021x',
    title: 'Contrôle d’accès réseau (802.1X / WPA3-Enterprise) & journalisation centralisée Syslog',
    shortTitle: 'Contrôle 802.1X & Syslog centralisé',
    category: 'VPN & Cybersécurité',
    contextLabel: 'Maquette architecture & sécurité réseau',
    period: '2026',
    role: 'Conception sécurité LAN / Wi-Fi',
    image: '/assets/projects/nac-8021x.jpg',
    imageAlt: 'Gros plan sur les ports RJ45 d’un commutateur réseau administrable 48 ports',
    summary:
      'Architecture de sécurisation de l’accès filaire et Wi-Fi d’entreprise empêchant la connexion d’équipements inconnus grâce à l’authentification individuelle (RADIUS / 802.1X), associée à la collecte centralisée des journaux (Syslog) pour faciliter les investigations en cas d’incident.',
    problem:
      'Un mot de passe Wi-Fi partagé (PSK) se diffuse vite et ne permet pas d’identifier quel utilisateur est connecté. De plus, des journaux conservés uniquement sur chaque équipement disparaissent en cas de redémarrage ou d’altération.',
    objective:
      'Authentifier chaque utilisateur/poste avant l’ouverture du port réseau ou du Wi-Fi interne et centraliser les événements de sécurité (connexions, échecs, alertes firewall) sur un serveur dédié.',
    technologies: ['802.1X', 'WPA3-Enterprise', 'RADIUS / FreeRADIUS', 'Syslog / Rsyslog', 'NTP', 'VLAN dynamique', 'Port-Security'],
    phases: [
      {
        step: '01',
        title: 'Remplacement du mot de passe partagé par RADIUS / 802.1X',
        detail:
          'Mise en place d’une authentification nominative liée aux comptes utilisateurs : un collaborateur qui quitte l’entreprise perd immédiatement son accès réseau lors de la désactivation de son compte.',
      },
      {
        step: '02',
        title: 'Attribution de VLAN dynamique par profil',
        detail:
          'Selon l’identité validée, l’équipement rejoint automatiquement le VLAN métier approprié (Admin, Commercial, Invités restreint).',
      },
      {
        step: '03',
        title: 'Synchronisation NTP & centralisation Syslog',
        detail:
          'Synchronisation horaire exacte de tous les commutateurs, routeurs et serveurs (NTP), puis envoi temps réel des journaux vers un serveur Rsyslog dédié en lecture protégée.',
      },
    ],
    architectureNotes: [
      'Trois rôles clés dans 802.1X : Supplicant (poste client), Authenticator (switch/borne Wi-Fi) et Authentication Server (RADIUS).',
      'Sans synchronisation NTP cohérente, corréler un incident entre un switch, un pare-feu et un serveur Active Directory devient très difficile.',
      'Conservation structurée des journaux par date et par équipement (`/var/log/remote/%HOSTNAME%/`).',
    ],
    snippets: [
      {
        title: 'Envoi des journaux Cisco vers serveur Syslog & horodatage NTP',
        language: 'Cisco IOS',
        context: 'Centralise les événements critiques (connexions SSH, changements d’état de ports, blocages ACL) avec heure exacte.',
        code: `ntp server 192.168.30.10
service timestamps log datetime msec localtime show-timezone

logging buffered 16384 informational
logging trap warnings
logging host 192.168.30.25`,
      },
      {
        title: 'Réception centralisée classée par hôte (Rsyslog Debian)',
        language: 'Rsyslog Config',
        context: 'Stocke automatiquement les logs reçus dans des répertoires distincts par équipement.',
        code: `module(load="imudp")
input(type="imudp" port="514")

template(name="RemoteLogs" type="string"
         string="/var/log/remote/%HOSTNAME%/%PROGRAMNAME%.log")

*.* ?RemoteLogs
& stop`,
      },
    ],
    deliverables: [
      'Schéma des échanges Supplicant / Authenticator / RADIUS (802.1X)',
      'Architecture de collecte centralisée Syslog avec arborescence de rétention',
      'Guide de corrélation rapide d’incidents via journaux synchronisés NTP',
    ],
    metrics: [
      { value: '802.1X', label: 'Authentification individuelle par compte' },
      { value: 'NTP + Log', label: 'Horodatage unifié des événements' },
      { value: 'Centralisé', label: 'Conservation hors des équipements réseau' },
    ],
    interviewPoints: [
      'Expliquer pourquoi NTP est critique en cybersécurité lors d’une analyse de journaux après un incident.',
      'Avantage majeur de WPA2/WPA3-Enterprise (RADIUS) par rapport à un simple mot de passe Wi-Fi partagé (WPA2-PSK).',
    ],
  },
  {
    id: 'architecture-vlan-routage-cisco',
    diagramId: 'cisco-vlan',
    title: 'Architecture réseau multi-VLAN segmentée & routage inter-VLAN sur Cisco / GNS3',
    shortTitle: 'Réseau multi-VLAN & routage Cisco',
    category: 'Réseaux & Cisco',
    contextLabel: 'Mission freelance & maquette GNS3',
    period: '2026',
    role: 'Conception & configuration réseau',
    image: '/assets/projects/cisco-vlan.jpg',
    imageAlt: 'Pile réelle de commutateurs Cisco Catalyst et routeurs câblés en laboratoire réseau',
    summary:
      'Conception de bout en bout d’une topologie PME multi-départements (Administration, Commercial, Serveurs, VoIP, Invités, Management) isolant les flux critiques avec routage inter-VLAN, DHCP centralisé, NAT/PAT et durcissement niveau 2.',
    problem:
      'Dans un réseau plat (un seul domaine de diffusion), le trafic broadcast dégrade les performances, les postes invités peuvent atteindre les serveurs internes et toute boucle ou erreur d’adressage impacte l’ensemble du site.',
    objective:
      'Segmenter le réseau en 6 VLAN dédiés avec un plan d’adressage IP évolutif, sécuriser les ports d’accès contre les équipements non autorisés et garantir la disponibilité de la passerelle et des services IP.',
    technologies: ['Cisco IOS', 'GNS3', 'Packet Tracer', 'VLAN / 802.1Q', 'Router-on-a-Stick / L3', 'ACL', 'NAT/PAT', 'SSHv2', 'DHCP'],
    phases: [
      {
        step: '01',
        title: 'Audit des besoins & plan d’adressage VLSM',
        detail:
          'Dimensionnement des sous-réseaux /24 et /26 par métier avec réserve d’évolution de 30 % et attribution statique de la passerelle (.1) et des plages d’exclusion DHCP.',
      },
      {
        step: '02',
        title: 'Segmentation L2 & liens trunk 802.1Q',
        detail:
          'Création des VLAN (10 Admin, 20 Commercial, 30 Serveurs, 40 VoIP, 50 Invités, 99 Management), restriction des VLAN autorisés sur les trunks et désactivation des ports inutilisés.',
      },
      {
        step: '03',
        title: 'Routage inter-VLAN, DHCP & filtrage ACL',
        detail:
          'Configuration des interfaces SVI / sous-interfaces dot1Q, relais DHCP (ip helper-address), NAT overload vers le FAI et ACL étendues isolant strictement le VLAN Invités.',
      },
      {
        step: '04',
        title: 'Durcissement & validation sous GNS3',
        detail:
          'Activation de Port-Security, DHCP Snooping, SSHv2 uniquement (désactivation de Telnet) et batterie de tests de connectivité et d’isolation sous GNS3.',
      },
    ],
    architectureNotes: [
      'VLAN 10 (Admin) : 192.168.10.0/24 — accès complet vers Serveurs (VLAN 30) et Management en SSH.',
      'VLAN 20 (Commercial) : 192.168.20.0/24 — accès applicatif métier et Internet uniquement.',
      'VLAN 30 (Serveurs) : 192.168.30.0/26 — AD/DNS/DHCP, Nagios, serveur fichiers.',
      'VLAN 40 (VoIP) : 192.168.40.0/24 — flux SIP/RTP isolés pour préparer la QoS.',
      'VLAN 50 (Invités) : 192.168.50.0/24 — sortie Internet seule via ACL bloquant les plages RFC 1918.',
      'VLAN 99 (Management) : 10.99.99.0/28 — administration SSHv2 dédiée des équipements.',
    ],
    snippets: [
      {
        title: 'Switch d’accès — VLAN, Trunk & Port-Security',
        language: 'Cisco IOS',
        context: 'Configuration appliquée sur les commutateurs d’accès pour isoler les flux et bloquer les adresses MAC inconnues.',
        code: `vlan 10
 name ADMIN
vlan 20
 name COMMERCIAL
vlan 30
 name SERVEURS
vlan 40
 name VOIP
vlan 50
 name INVITES
vlan 99
 name MANAGEMENT

interface GigabitEthernet0/1
 description TRUNK_VERS_ROUTEUR_COEUR
 switchport trunk encapsulation dot1q
 switchport mode trunk
 switchport trunk allowed vlan 10,20,30,40,50,99
 switchport nonegotiate

interface range FastEthernet0/1 - 12
 switchport mode access
 switchport access vlan 20
 switchport port-security
 switchport port-security maximum 2
 switchport port-security violation restrict
 switchport port-security mac-address sticky
 spanning-tree portfast`,
      },
      {
        title: 'Routeur cœur — Sous-interface VLAN Invités & ACL RFC 1918',
        language: 'Cisco IOS',
        context: 'Empêche tout poste invité d’initier une connexion vers le réseau interne tout en autorisant DNS et Internet.',
        code: `ip access-list extended ACL_ISOLATION_INVITES
 permit udp 192.168.50.0 0.0.0.255 host 192.168.30.10 eq domain
 deny   ip 192.168.50.0 0.0.0.255 192.168.0.0 0.0.255.255 log
 deny   ip 192.168.50.0 0.0.0.255 10.0.0.0 0.255.255.255 log
 permit ip 192.168.50.0 0.0.0.255 any

interface GigabitEthernet0/0.50
 description PASSERELLE_VLAN_INVITES
 encapsulation dot1Q 50
 ip address 192.168.50.1 255.255.255.0
 ip access-group ACL_ISOLATION_INVITES in
 ip nat inside`,
      },
    ],
    deliverables: [
      'Plan d’adressage IP VLSM complet (tableur documenté)',
      'Schéma logique et physique de topologie GNS3',
      'Fichiers de configuration startup-config commentés et sauvegardés',
      'Cahier de recette (tests de connectivité, isolation ACL, failover)',
    ],
    metrics: [
      { value: '6', label: 'VLAN métier segmentés' },
      { value: '100 %', label: 'Isolation des flux Invités testée' },
      { value: 'SSHv2', label: 'Administration chiffrée exclusive' },
    ],
    interviewPoints: [
      'Savoir expliquer pourquoi on ne laisse jamais le VLAN 1 par défaut pour le trafic utilisateur ni pour le management.',
      'Décrire la différence entre le mode trunk dot1Q, le VLAN natif et le rôle du paramètre ip helper-address pour le DHCP.',
    ],
  },
  {
    id: 'plateforme-virtualisation-proxmox-ve',
    diagramId: 'proxmox-cluster',
    title: 'Déploiement d’une infrastructure virtualisée Proxmox VE (test & production)',
    shortTitle: 'Virtualisation Proxmox VE & sauvegardes',
    category: 'Systèmes & Virtualisation',
    contextLabel: 'Mission freelance & lab serveur',
    period: '2026',
    role: 'Administration & virtualisation',
    image: '/assets/projects/proxmox-ve.png',
    imageAlt: 'Interface web réelle d’administration Proxmox Virtual Environment (nœuds, VM et sauvegardes)',
    imageFit: 'contain',
    summary:
      'Consolidation de plusieurs serveurs physiques en une plateforme Proxmox VE structurée hébergeant des machines virtuelles de production et des conteneurs LXC isolés, avec réseaux virtuels bridge VLAN-aware, snapshots et sauvegardes automatisées.',
    problem:
      'Multiplier les serveurs dédiés entraîne des coûts matériels élevés, une maintenance complexe et un risque de perte prolongée en cas de panne système lors d’une mise à jour.',
    objective:
      'Virtualiser les services critiques (AD/DNS, supervision Nagios/Grafana, serveur web/WordPress, lab réseau) sur une architecture claire, sauvegardée et rapidement restaurable.',
    technologies: ['Proxmox VE', 'KVM / QEMU', 'Conteneurs LXC', 'Linux Debian', 'Bridge VLAN-aware', 'ZFS / LVM-Thin', 'Backup vzdump', 'Snapshots'],
    phases: [
      {
        step: '01',
        title: 'Installation & structuration du stockage',
        detail:
          'Déploiement de Proxmox VE sur socle Debian, séparation du stockage système, des images ISO et des disques VM en LVM-Thin / ZFS pour le thin provisioning et les snapshots rapides.',
      },
      {
        step: '02',
        title: 'Réseau virtuel VLAN-aware',
        detail:
          'Création du bridge Linux vmbr0 compatible 802.1Q permettant de rattacher chaque VM ou conteneur LXC à son VLAN cible (Serveurs, DMZ, Lab) sans ajout de carte physique.',
      },
      {
        step: '03',
        title: 'Templates VM & déploiement rapide',
        detail:
          'Préparation d’images modèles durcies (Debian Server, Windows Server) avec QEMU Guest Agent pour l’arrêt propre et la remontée d’adresses IP.',
      },
      {
        step: '04',
        title: 'Politique de sauvegarde & tests de restauration',
        detail:
          'Planification de tâches vzdump (mode snapshot, compression zstd) avec rétention glissante et vérification périodique de restauration sur VM de test.',
      },
    ],
    architectureNotes: [
      'VM 101 (Windows Server) : Contrôleur de domaine Active Directory, DNS, DHCP (VLAN 30).',
      'VM 102 (Debian 12) : Stack supervision Nagios Core + Grafana (VLAN 30).',
      'CT 201 (LXC Debian) : Serveur web Nginx / WordPress vitrine isolé en DMZ (VLAN 60).',
      'VM 103 (Ubuntu / Lab) : Environnement de test avant mise en production et scripts Python.',
      'Règle de sauvegarde 3-2-1 documentée : copie locale rapide + export externe chiffré.',
    ],
    snippets: [
      {
        title: 'Configuration réseau bridge VLAN-aware (/etc/network/interfaces)',
        language: 'Debian Linux',
        context: 'Permet de taguer les interfaces virtuelles de chaque VM directement depuis Proxmox VE.',
        code: `auto lo
iface lo inet loopback

iface eno1 inet manual

auto vmbr0
iface vmbr0 inet static
    address 10.99.99.10/24
    gateway 10.99.99.1
    bridge-ports eno1
    bridge-stp off
    bridge-fd 0
    bridge-vlan-aware yes
    bridge-vids 2-4094`,
      },
      {
        title: 'Tâche de sauvegarde automatisée vzdump (cron)',
        language: 'Bash',
        context: 'Sauvegarde à chaud des VM critiques en compression Zstandard avec rétention maîtrisée.',
        code: `# Sauvegarde quotidienne à 02h00 des VM 101, 102 et CT 201
0 2 * * * root vzdump 101 102 201 \\
  --storage backup-ext \\
  --mode snapshot \\
  --compress zstd \\
  --prune-backups keep-daily=7,keep-weekly=4 \\
  --quiet 1`,
      },
    ],
    deliverables: [
      'Matrice d’allocation vCPU / RAM / Stockage par VM',
      'Procédure illustrée de déploiement à partir de templates',
      'Plan de sauvegarde et fiche de test de restauration (PRA)',
      'Documentation des règles firewall intégrées Proxmox (Datacenter / VM)',
    ],
    metrics: [
      { value: '4+', label: 'Services isolés sur un seul hôte' },
      { value: 'zstd', label: 'Compression rapide des sauvegardes' },
      { value: 'LXC + KVM', label: 'Approche hybride faible empreinte' },
    ],
    interviewPoints: [
      'Différence concrète entre une VM KVM (noyau dédié, idéal pour Windows Server) et un conteneur LXC (noyau partagé, très léger pour Linux).',
      'Expliquer l’intérêt d’un snapshot (retour arrière avant mise à jour) vs une vraie sauvegarde externe (protection contre la panne disque).',
    ],
  },
  {
    id: 'administration-windows-server-ad-gpo',
    diagramId: 'windows-ad',
    title: 'Administration Windows Server : Active Directory, DHCP, DNS & politiques GPO',
    shortTitle: 'Windows Server AD, DNS, DHCP & GPO',
    category: 'Systèmes & Virtualisation',
    contextLabel: 'Mission freelance & stage STEG (40 comptes AD)',
    period: '2025 – 2026',
    role: 'Administration systèmes & support postes',
    image: '/assets/projects/windows-ad-room.jpg',
    imageAlt: 'Salle serveurs d’entreprise avec chemins de câbles réseau et fibres optiques',
    summary:
      'Mise en place et exploitation d’un domaine Active Directory multi-postes structuré par Unités d’Organisation (OU), automatisation de la gestion de 40+ comptes utilisateurs, résolution DNS intégrée, baux DHCP et déploiement de GPO de sécurité.',
    problem:
      'Gérer les comptes, mots de passe, lecteurs partagés et imprimantes poste par poste génère des incohérences de droits, une perte de temps pour l’équipe IT et des failles de sécurité.',
    objective:
      'Centraliser l’identité, l’accès aux ressources partagées et la configuration des postes Windows 10/11 grâce au principe du moindre privilège (AGDLP) et aux stratégies de groupe.',
    technologies: ['Windows Server', 'Active Directory (AD DS)', 'GPO', 'DNS', 'DHCP', 'Windows 10/11', 'PowerShell', 'RBAC / NTFS'],
    phases: [
      {
        step: '01',
        title: 'Structuration OU & groupes de sécurité (AGDLP)',
        detail:
          'Organisation hiérarchique par service (Direction, Technique, Commercial, RH, Informatique) séparant les comptes utilisateurs, ordinateurs et serveurs pour cibler proprement les GPO.',
      },
      {
        step: '02',
        title: 'Gestion des services DNS & DHCP',
        detail:
          'Création des zones de recherche directe et inversée intégrées à AD, étendues DHCP avec réservations pour imprimantes réseau et scanners (expérience STEG).',
      },
      {
        step: '03',
        title: 'Déploiement des stratégies de groupe (GPO)',
        detail:
          'Politique de mots de passe complexes, verrouillage d’écran automatique après inactivité, mappage automatique des lecteurs réseau et déploiement d’imprimantes par service.',
      },
      {
        step: '04',
        title: 'Cycle de vie utilisateur & automatisation PowerShell',
        detail:
          'Création standardisée des nouveaux arrivants (modèle CSV), désactivation immédiate des comptes sortants et intégration des postes au domaine.',
      },
    ],
    architectureNotes: [
      'Principe AGDLP : Utilisateurs → Groupes Globaux (métier) → Groupes Locaux de Domaine (droits) → Permissions NTFS.',
      'Séparation stricte entre comptes utilisateurs standards et comptes administrateurs du domaine.',
      'Sauvegarde de l’état du système (System State Backup) pour protéger la base NTDS.dit.',
    ],
    snippets: [
      {
        title: 'Création automatisée de comptes AD depuis un CSV',
        language: 'PowerShell',
        context: 'Gain de temps et suppression des erreurs de saisie lors de l’intégration de nouveaux collaborateurs.',
        code: `Import-Csv "C:\\Admin\\nouveaux_utilisateurs.csv" -Delimiter ";" | ForEach-Object {
  $pass = ConvertTo-SecureString $_.MotDePasseTemp -AsPlainText -Force
  New-ADUser -Name "$($_.Prenom) $($_.Nom)" \`
    -SamAccountName $_.Login \`
    -UserPrincipalName "$($_.Login)@entreprise.local" \`
    -Path "OU=$($_.Service),OU=Utilisateurs,DC=entreprise,DC=local" \`
    -AccountPassword $pass \`
    -ChangePasswordAtLogon $true \`
    -Enabled $true
  Add-ADGroupMember -Identity "GG_$($_.Service)" -Members $_.Login
}`,
      },
    ],
    deliverables: [
      'Arborescence OU documentée et convention de nommage',
      'Matrice des droits NTFS / partages par service',
      'Recueil des GPO appliquées et guide d’onboarding utilisateur',
      'Procédure d’installation et de partage d’imprimantes/scanners réseau',
    ],
    metrics: [
      { value: '40+', label: 'Comptes AD gérés (stage STEG)' },
      { value: '100 %', label: 'Droits basés sur les groupes métier' },
      { value: '10 min', label: 'Temps de verrouillage session GPO' },
    ],
    interviewPoints: [
      'Expliquer l’ordre d’application des GPO (LSDOU : Local, Site, Domaine, Unité d’Organisation) et la priorité de la dernière appliquée.',
      'Pourquoi privilégier les réservations DHCP + imprimantes déployées par GPO plutôt qu’une saisie manuelle sur chaque PC.',
    ],
  },
  {
    id: 'deploiement-fibre-optique-gpon-ftth',
    diagramId: 'gpon-ftth',
    title: 'Déploiement, raccordement & recette qualité d’un réseau d’accès Fibre GPON / FTTH',
    shortTitle: 'Déploiement fibre optique GPON / FTTH',
    category: 'Fibre & Télécoms',
    contextLabel: 'Stage Sotetel, Tunis & PFE BTP Réseaux',
    period: 'Déc. 2021 – Mars 2022',
    role: 'Technicienne déploiement fibre & contrôle qualité',
    image: '/assets/projects/gpon-odf.jpg',
    imageAlt: 'Répartiteur et tiroir optique réel (ODF) avec jarretières fibre monomode et cassette d’épissurage',
    summary:
      'Participation au déploiement terrain et au contrôle qualité d’un réseau d’accès optique passif GPON (OLT → ODN → Splitter 1:32/1:64 → ONT) incluant le tirage, la continuité optique, la vérification du bilan d’atténuation et la conformité des liaisons.',
    problem:
      'Une courbure excessive, une connectique SC/APC poussiéreuse ou une soudure imparfaite provoque des pertes optiques (dB) dégradant le débit client ou rendant la liaison ONT impossible à synchroniser.',
    objective:
      'Assurer la mise en service conforme de chaque branche optique en respectant le budget optique (classe B+ : 28 dB max) et la traçabilité des points de raccordement.',
    technologies: ['GPON (ITU-T G.984)', 'FTTH', 'OLT / ONT', 'Splitters 1:32 / 1:64', 'Connecteurs SC/APC', 'Photométrie & OTDR', 'ADSL / Fibre Tunisie Telecom'],
    phases: [
      {
        step: '01',
        title: 'Lecture de plan & architecture ODN',
        detail:
          'Identification des tronçons transport, distribution et branchement depuis le NRO/OLT jusqu’aux points de branchement optique (PBO) et prises abonnées (PTO).',
      },
      {
        step: '02',
        title: 'Raccordement & gestion des rayons de courbure',
        detail:
          'Organisation propre des cassettes d’épissure, repérage couleur normalisé des fibres et protection des connecteurs verts SC/APC (polissage incliné 8° limitant les réflexions).',
      },
      {
        step: '03',
        title: 'Calcul du bilan optique & tests de conformité',
        detail:
          'Mesure des niveaux de puissance reçus côté ONT (plage nominale entre -8 dBm et -27 dBm) et validation de la continuité avant mise en service.',
      },
      {
        step: '04',
        title: 'Diagnostic terrain & maintenance (complément Tunisie Telecom)',
        detail:
          'Consolidation des compétences lors des stages Tunisie Telecom (2024) : installation et maintenance ADSL/fibre, et intervention sur sites radio GSM/3G/4G.',
      },
    ],
    architectureNotes: [
      'Longueurs d’onde GPON : 1490 nm en voie descendante (Downstream), 1310 nm en voie montante (Upstream), 1550 nm optionnel vidéo.',
      'Débits partagés par port PON : 2,488 Gbit/s descendant et 1,244 Gbit/s montant.',
      'Bilan de liaison indicatif (Classe B+, splitter 1:32 ≈ 17 dB) : atténuation fibre 0,35 dB/km (1310 nm) + soudures (~0,05 dB) + connecteurs (~0,3 à 0,5 dB).',
    ],
    snippets: [
      {
        title: 'Exemple de calcul de bilan optique GPON (liaison 5 km)',
        language: 'Fiche technique',
        context: 'Vérification rapide avant mise en service pour garantir la marge de sécurité par rapport aux 28 dB max (Classe B+).',
        code: `Paramètres de la liaison (1310 nm — voie montante) :
- Fibre monomode G.652D : 5 km x 0,35 dB/km =  1,75 dB
- Splitter passif 1:32                    = 17,00 dB
- 4 connecteurs SC/APC x 0,35 dB          =  1,40 dB
- 6 épissures par fusion x 0,05 dB        =  0,30 dB
- Marge de maintenance / vieillissement   =  3,00 dB
----------------------------------------------------
Atténuation totale estimée                = 23,45 dB
Budget maximal GPON Classe B+             = 28,00 dB
Marge disponible                          =  4,55 dB (CONFORME)`,
      },
    ],
    deliverables: [
      'Grille de contrôle qualité optique par site / PBO',
      'Calcul de budget optique vérifié (Classe B+)',
      'Dossier technique PFE BTP : Déploiement d’un réseau GPON',
      'Fiches d’intervention et suivi de conformité terrain',
    ],
    metrics: [
      { value: '1:32', label: 'Facteur de couplage passif typique' },
      { value: '28 dB', label: 'Budget optique max GPON Classe B+' },
      { value: '2 stages', label: 'Terrain Sotetel & Tunisie Telecom' },
    ],
    interviewPoints: [
      'Expliquer pourquoi les connecteurs FTTH sont verts (SC/APC, angle 8°) pour réduire l’affaiblissement de réflexion (Return Loss).',
      'Connaître la différence entre un réseau point-à-multipoint passif (GPON) et une liaison point-à-point dédiée.',
    ],
  },
  {
    id: 'routage-intervlan-acl-packet-tracer',
    diagramId: 'intervlan-acl',
    title: 'Routage inter-VLAN sur switch multicouche L3, filtrage MAC & ACL (Cisco Packet Tracer)',
    shortTitle: 'Routage inter-VLAN, filtrage MAC & ACL',
    category: 'Réseaux & Cisco',
    contextLabel: 'Étude de cas réseau — Limitation des accès (Tunisie Telecom, 45 p.)',
    period: '2023 – 2025',
    role: 'Segmentation VLAN, DHCP, Port-Security & ACL',
    image: '/assets/vlan/vlan-topo.png',
    imageAlt: 'Topologie réelle Cisco Packet Tracer : Multilayer Switch L3, Server0 et VLAN 10, 20, 30, 40',
    imageFit: 'contain',
    reportUrl: '/assets/downloads/Rapport-Routage-InterVLAN-ACL.pdf',
    reportFilename: 'Rapport-Routage-InterVLAN-ACL.pdf',
    ipTable: [
      {
        equipment: 'VLAN 10 — RH',
        role: 'Postes PC0 à PC3 (Fa0/2 – Fa0/5)',
        os: 'Client DHCP',
        ip: '192.168.10.0/24',
        gateway: '192.168.10.1',
        protocol: 'SVI Vlan10 · Pool DHCP RH · Port-Security MAC',
      },
      {
        equipment: 'VLAN 20 — Technicien',
        role: 'Postes PC4 à PC6 (Fa0/6 – Fa0/8)',
        os: 'Client DHCP',
        ip: '192.168.20.0/24',
        gateway: '192.168.20.1',
        protocol: 'SVI Vlan20 · Pool DHCP Technicien · ACL étendue 110',
      },
      {
        equipment: 'VLAN 30 — Client',
        role: 'Postes PC7 à PC9 (Fa0/9 – Fa0/11)',
        os: 'Client DHCP',
        ip: '192.168.30.0/24',
        gateway: '192.168.30.1',
        protocol: 'SVI Vlan30 · Bloqué vers VLAN 10 (ACL standard 10)',
      },
      {
        equipment: 'VLAN 40 — Admin',
        role: 'Poste PC10 (Fa0/12)',
        os: 'Client DHCP',
        ip: '192.168.40.0/24',
        gateway: '192.168.40.1',
        protocol: 'SVI Vlan40 · Pool DHCP Admin · Port-Security MAC',
      },
      {
        equipment: 'Server0 (Serveur central)',
        role: 'Serveur HTTP / partages internes (Fa0/1 Trunk)',
        os: 'Server-PT (statique)',
        ip: '192.168.10.10/24',
        gateway: '192.168.10.1',
        protocol: 'Trunk 802.1Q · TCP 80 autorisé depuis VLAN 20',
      },
    ],
    gallery: [
      {
        src: '/assets/vlan/vlan-topo.png',
        title: 'Architecture réseau Cisco Packet Tracer',
        caption: 'Topologie en étoile autour d’un switch multicouche L3 (Multilayer Switch1) interconnectant Server0 et 11 postes répartis dans 4 VLANs.',
        chapter: 'Chapitre 4 · Fig. 4',
      },
      {
        src: '/assets/vlan/vlan-brief.png',
        title: 'Vérification des VLANs (show vlan brief)',
        caption: 'Création et activation des VLAN 10 (RH), 20 (Technicien), 30 (Client) et 40 (Admin).',
        chapter: 'Chapitre 4 · Fig. 6',
      },
      {
        src: '/assets/vlan/vlan-svi.png',
        title: 'Adressage des interfaces SVI (VLAN 10 à 40)',
        caption: 'Configuration des passerelles virtuelles 192.168.10.1, .20.1, .30.1 et .40.1 sur le switch L3.',
        chapter: 'Chapitre 4 · Fig. 10',
      },
      {
        src: '/assets/vlan/vlan-dhcp.png',
        title: 'Activation ip routing & pools DHCP',
        caption: 'Exclusion des plages .1–.10 et création des 4 pools DHCP dynamiques (RH, Technicien, Client, Admin).',
        chapter: 'Chapitre 4 · Fig. 11–13',
      },
      {
        src: '/assets/vlan/vlan-ping.png',
        title: 'Tests de routage inter-VLAN réussis',
        caption: 'Ping validé entre le VLAN 10 (192.168.10.11) et les VLAN 20 et 30 (0% packet loss, TTL 127).',
        chapter: 'Chapitre 4 · Fig. 27–28',
      },
      {
        src: '/assets/vlan/vlan-acl.png',
        title: 'Déploiement ACL standard 10 & étendue 110',
        caption: 'Restriction du VLAN 30 vers VLAN 10 et autorisation sélective du port TCP 80 vers Server0 (192.168.10.10).',
        chapter: 'Chapitre 4 · Fig. 47–48',
      },
      {
        src: '/assets/vlan/vlan-block.png',
        title: 'Validation du blocage VLAN 30 → VLAN 10',
        caption: 'Test ping bloqué après application de l’ACL standard 10 : Request timed out (100% loss).',
        chapter: 'Chapitre 4 · Fig. 49',
      },
    ],
    summary:
      'Étude de cas complète issue du rapport « Limitation des accès aux réseaux » (cadre Tunisie Telecom, 45 pages, auteurs : Cheikh Mariem & Moussaoui Samar) : segmentation d’un LAN en 4 VLANs sur switch multicouche L3, routage inter-VLAN (ip routing + SVI), serveur DHCP intégré, filtrage MAC Port-Security et listes de contrôle d’accès (ACL standard 10 et étendue 110).',
    problem:
      'Un réseau local plat sans séparation logique expose les données sensibles à des accès non autorisés, à la saturation broadcast et aux déplacements latéraux en cas d’intrusion.',
    objective:
      'Segmenter les départements (RH, Technicien, Client, Admin), automatiser l’adressage IP via DHCP, verrouiller les ports physiques par adresse MAC et filtrer finement les flux inter-VLAN avec des ACL.',
    technologies: [
      'Cisco Packet Tracer',
      'Multilayer Switch L3',
      'VLAN 802.1Q & Trunk',
      'Routage inter-VLAN (SVI)',
      'DHCP Server',
      'Port-Security (MAC)',
      'ACL standard & étendue',
    ],
    phases: [
      {
        step: '1',
        title: 'Conception & plan d’adressage',
        detail: 'Découpage en 4 VLANs dédiés (10 RH, 20 Technicien, 30 Client, 40 Admin) et attribution statique pour Server0 (192.168.10.10).',
      },
      {
        step: '2',
        title: 'Configuration VLANs & Trunk',
        detail: 'Création des VLANs, affectation des plages de ports (Fa0/2–Fa0/12) et passage de Fa0/1 en mode trunk dot1q.',
      },
      {
        step: '3',
        title: 'Routage inter-VLAN & DHCP',
        detail: 'Création des SVI (.10.1 à .40.1), activation de ip routing, exclusion des adresses .1 à .10 et configuration des 4 pools DHCP.',
      },
      {
        step: '4',
        title: 'Filtrage MAC & ACL de sécurité',
        detail: 'Port-Security avec violation shutdown sur chaque VLAN, ACL standard 10 bloquant VLAN 30 → VLAN 10 et ACL étendue 110 autorisant HTTP (80) vers Server0.',
      },
    ],
    architectureNotes: [
      'Un switch multicouche L3 assure à la fois la commutation de niveau 2 et le routage inter-VLAN via les interfaces virtuelles SVI (plus performant qu’un routeur-on-a-stick classique).',
      'Le filtrage Port-Security (violation shutdown) empêche le branchement d’un poste inconnu en verrouillant les adresses MAC autorisées par interface.',
      'L’ACL étendue 110 illustre le principe de moindre privilège en n’autorisant que le port TCP 80 vers 192.168.10.10 depuis le VLAN Technicien.',
      'Captures réelles extraites directement du rapport PDF (45 pages), téléchargeable ci-dessus.',
    ],
    snippets: [
      {
        title: 'Interfaces SVI & routage inter-VLAN',
        language: 'Cisco IOS (Switch L3)',
        context: 'Passerelles par défaut et activation du routage entre les 4 VLANs.',
        code: `interface vlan 10
 ip address 192.168.10.1 255.255.255.0
 no shutdown
!
interface vlan 20
 ip address 192.168.20.1 255.255.255.0
 no shutdown
!
interface vlan 30
 ip address 192.168.30.1 255.255.255.0
 no shutdown
!
interface vlan 40
 ip address 192.168.40.1 255.255.255.0
 no shutdown
!
ip routing`,
      },
      {
        title: 'Port-Security MAC & ACL de filtrage',
        language: 'Cisco IOS',
        context: 'Blocage du VLAN 30 vers VLAN 10 et contrôle d’accès TCP 80 vers Server0.',
        code: `! Filtrage MAC sur VLAN 10
interface range fa0/2-5
 switchport mode access
 switchport access vlan 10
 switchport port-security
 switchport port-security violation shutdown

! ACL standard : bloquer VLAN 30 vers VLAN 10
access-list 10 deny 192.168.30.0 0.0.0.255
access-list 10 permit any
interface vlan 10
 ip access-group 10 in

! ACL étendue : autoriser TCP 80 vers Server0 depuis VLAN 20
access-list 110 permit tcp 192.168.20.0 0.0.0.255 192.168.10.10 0.0.0.0 eq 80
access-list 110 deny tcp 192.168.20.0 0.0.0.255 192.168.10.10 0.0.0.0
access-list 110 permit ip any any
interface vlan 20
 ip access-group 110 out`,
      },
    ],
    deliverables: [
      'Topologie opérationnelle Cisco Packet Tracer (4 VLANs + Switch L3 + Server0)',
      'Plan de segmentation VLAN & adressage DHCP automatisé',
      'Configuration Port-Security MAC & règles ACL standard / étendue',
      'Rapport complet illustré téléchargeable (PDF · 45 pages, 50 figures)',
    ],
    metrics: [
      { value: '4 VLANs', label: 'RH, Technicien, Client & Admin' },
      { value: '7 captures', label: 'Extraites du rapport Packet Tracer' },
      { value: '100% loss', label: 'Blocage ACL VLAN 30 → 10 vérifié' },
    ],
    interviewPoints: [
      'Expliquer la différence entre le routage inter-VLAN via SVI (switch multicouche L3) et router-on-a-stick (sous-interfaces dot1q).',
      'Savoir justifier le sens d’application d’une ACL (`in` vs `out`) et la règle implicite `deny any` en fin de liste.',
      'Comprendre les 3 modes de violation Port-Security : `protect`, `restrict` et `shutdown`.',
    ],
  },
  {
    id: 'invitora-cartes-digitales',
    diagramId: 'invitora-digital',
    title: 'Invitora — Création de cartes de mariage & anniversaires digitales interactives',
    shortTitle: 'Invitora : Cartes digitales (@invit_ora)',
    category: 'Création Digitale & Web',
    contextLabel: 'Projet créatif & entrepreneurial · Instagram',
    period: '2025 – Aujourd’hui',
    role: 'Conception créative, design digital & communication Instagram',
    image: '/src/assets/images/invitora_digital_cards_1798200791519.jpg',
    imageAlt: 'Carte d’invitation digitale de mariage sur smartphone et aperçu d’invitation d’anniversaire sur tablette',
    imageFit: 'cover',
    externalUrl: 'https://www.instagram.com/invit_ora',
    externalLabel: 'Voir @invit_ora sur Instagram',
    summary:
      'Projet créatif dédié à la conception d’invitations numériques élégantes pour mariages, fiançailles et anniversaires. Déclinées en format mobile-first et partagées facilement via WhatsApp, Instagram ou lien direct, chaque création combine esthétique soignée, personnalisation complète et informations pratiques.',
    problem:
      'Les faire-part papier traditionnels impliquent des coûts d’impression élevés, des délais logistiques et aucune interactivité pour suivre les confirmations ou partager la localisation.',
    objective:
      'Offrir une alternative moderne, écologique et immédiatement partageable sur smartphone avec un rendu visuel raffiné adapté à chaque événement (mariage, anniversaire, fête privée).',
    technologies: [
      'Design mobile-first',
      'HTML / CSS & Web',
      'Création visuelle digitale',
      'Réseaux sociaux (Instagram)',
      'Partage WhatsApp & liens RSVP',
    ],
    phases: [
      {
        step: '1',
        title: 'Recueil du brief & identité visuelle',
        detail: 'Définition du thème, de la palette de couleurs, des typographies et des langues (français, arabe, anglais) selon l’événement.',
      },
      {
        step: '2',
        title: 'Conception de la carte digitale',
        detail: 'Mise en page pensée pour la lecture sur smartphone : couverture élégante, prénoms, date, lieu, programme et détails pratiques.',
      },
      {
        step: '3',
        title: 'Intégration interactive',
        detail: 'Ajout des accès rapides utiles aux invités (localisation du lieu, confirmation de présence RSVP, partage facile en un clic).',
      },
      {
        step: '4',
        title: 'Vitrine & acquisition Instagram',
        detail: 'Présentation des modèles, reels de démonstration et échange direct avec les clients sur @invit_ora.',
      },
    ],
    architectureNotes: [
      'Approche centrée mobile-first : plus de 90 % des invités ouvrent leur invitation depuis un smartphone via WhatsApp ou Instagram.',
      'Déclinaisons modulaires pour différents types d’événements : mariages, fiançailles, anniversaires enfants et adultes.',
      'Valorise la double compétence de Sonia : rigueur technique (web / HTML / CSS / digital) et sens artistique (peinture, composition, marketing digital).',
    ],
    snippets: [
      {
        title: 'Structure type d’une carte digitale mobile-first',
        language: 'HTML / Metadata',
        context: 'Aperçu optimisé lors du partage du lien d’invitation sur WhatsApp ou Instagram.',
        code: `<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta property="og:title" content="Invitation digitale — Invitora" />
<meta property="og:description" content="Cartes de mariage et d'anniversaire personnalisées." />

<!-- Sections clés de l'expérience invité -->
1. Couverture animée (prénoms / thème / date)
2. Message d'accueil & programme de l'événement
3. Localisation directe & accès invité
4. Confirmation de présence (RSVP)`,
      },
    ],
    deliverables: [
      'Page Instagram officielle : instagram.com/invit_ora',
      'Modèles personnalisables pour mariages & anniversaires',
      'Supports visuels adaptés au partage mobile et aux réseaux sociaux',
    ],
    metrics: [
      { value: '@invit_ora', label: 'Vitrine active sur Instagram' },
      { value: '100% digital', label: 'Zéro impression papier, partage instantané' },
      { value: 'Mobile-first', label: 'Optimisé smartphone, WhatsApp & réseaux' },
    ],
    interviewPoints: [
      'Illustre l’autonomie entrepreneuriale, le sens du service client et la créativité visuelle en complément du profil technique réseaux.',
      'Démontre la capacité à gérer un projet de bout en bout : écoute du besoin, design, réalisation web/digitale et communication.',
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'ims-consulting',
    role: 'Conseillère en vente télécommunications – Centre d’appel',
    organization: 'IMS Consulting, Suisse',
    location: 'Opérations vente télécom',
    period: 'Sept. – Nov. 2026',
    type: 'Emploi',
    highlights: [
      'Identification et vérification des besoins clients en offres télécoms : internet illimité, SIM, e-SIM, fibre optique, ADSL et 5G.',
      'Conseil et vente d’offres des opérateurs Sunrise, Yallo et Lebara auprès de la clientèle suisse.',
      'Ouverture de nouveaux contrats et traitement rigoureux des demandes de résiliation.',
    ],
    keyTools: ['Fibre optique', '5G', 'e-SIM', 'Relation client Suisse'],
  },
  {
    id: 'freelance-reseaux',
    role: 'Technicienne freelance – Réseaux & Télécoms (et Marketing Digital)',
    organization: 'Indépendante',
    location: 'Tunis / À distance',
    period: 'Janv. 2026 – Aujourd’hui',
    type: 'Freelance',
    highlights: [
      'Conception et configuration de réseaux (VLAN, routage, sécurité) sur Cisco et GNS3 en autonomie.',
      'Administration et sécurisation d’infrastructures Windows Server (AD, DHCP, DNS, GPO) pour environnements multi-postes.',
      'Virtualisation et gestion d’environnements IT avec Proxmox VE (machines virtuelles de test et de production).',
      'Activité complémentaire en marketing digital : gestion de pages Facebook, Instagram, LinkedIn, visuels et campagnes Meta/Google Ads.',
    ],
    keyTools: ['Cisco', 'GNS3', 'Windows Server AD', 'Proxmox VE', 'Meta & Google Ads'],
  },
  {
    id: 'cti-network-pfe',
    role: 'Stagiaire – Projet de fin de formation (Technicien Supérieur)',
    organization: 'CTI-NETWORK',
    location: 'Ariana – Tunis',
    period: 'Sept. – Nov. 2025',
    type: 'Stage',
    highlights: [
      'Déploiement d’une solution de supervision réseau proactive avec Nagios Core 4.5.9, Postfix SMTP et Grafana 10.2.2 via Prometheus & Exporter Python.',
      'Déploiement et intégration de la téléphonie IP 3CX v20 (Debian 12) et de 2 téléphones physiques Yealink T21P E2.',
      'Intégration de Suricata IDS 7.0.3 (règles SIP/TLS + script 3CX Monitor) avec remontée d’alertes dans Nagios.',
    ],
    keyTools: ['Nagios Core', 'Suricata IDS', '3CX & Yealink', 'Prometheus', 'Grafana'],
  },
  {
    id: 'steg',
    role: 'Stagiaire – Service IT',
    organization: 'STEG',
    location: 'Tunis',
    period: 'Avr. – Juin 2025',
    type: 'Stage',
    highlights: [
      'Gestion de 40 comptes utilisateurs via Active Directory.',
      'Installation et configuration d’équipements bureautiques en réseau (imprimantes, scanners).',
    ],
    keyTools: ['Active Directory', 'Windows', 'Support IT'],
  },
  {
    id: 'tt-ugs',
    role: 'Stagiaire – Unité de gestion de service',
    organization: 'Tunisie Telecom',
    location: 'Tunis',
    period: 'Oct. – Déc. 2024',
    type: 'Stage',
    highlights: [
      'Diagnostic quotidien d’incidents liés aux infrastructures réseau (5 à 15 incidents traités par semaine).',
      'Supervision des équipements réseau et serveurs du site.',
    ],
    keyTools: ['Diagnostic incidents', 'Supervision', 'Télécoms'],
  },
  {
    id: 'tt-uls',
    role: 'Stagiaire – Unités locales de service',
    organization: 'Tunisie Telecom',
    location: 'Tunis',
    period: 'Sept. – Oct. 2024',
    type: 'Stage',
    highlights: [
      'Installation et maintenance de lignes ADSL et fibre pour clientèle résidentielle et professionnelle.',
      'Résolution d’incidents réseaux et téléphoniques récurrents.',
    ],
    keyTools: ['ADSL', 'Fibre FTTH', 'Maintenance'],
  },
  {
    id: 'bts-tunis',
    role: 'Stagiaire – Sécurité réseau',
    organization: 'BTS',
    location: 'Tunis',
    period: 'Fév. – Mars 2024',
    type: 'Stage',
    highlights: [
      'Application de politiques de sécurité réseau sur 10 à 30 équipements du site.',
      'Maintenance des équipements réseau critiques.',
    ],
    keyTools: ['Politiques sécurité', 'Maintenance réseau'],
  },
  {
    id: 'tt-radio',
    role: 'Stagiaire – Transmission radio',
    organization: 'Tunisie Telecom',
    location: 'Tunis',
    period: 'Janv. 2024',
    type: 'Stage',
    highlights: [
      'Intervention sur plusieurs sites réseaux GSM, 3G et 4G.',
      'Installation et mise en service de nouvelles stations BTS.',
    ],
    keyTools: ['GSM', '3G / 4G', 'Stations BTS'],
  },
  {
    id: 'topnet',
    role: 'Stagiaire back-office',
    organization: 'Topnet',
    location: 'Tunis',
    period: 'Août – Sept. 2023',
    type: 'Stage',
    highlights: [
      'Traitement de 100 tickets clients par jour avec un suivi rigoureux des demandes.',
      'Suivi des services ADSL et fibre pour la clientèle.',
    ],
    keyTools: ['Ticketing', 'ADSL / Fibre', 'HPSM / Siraj'],
  },
  {
    id: 'bna',
    role: 'Stagiaire – Agence bancaire',
    organization: 'BNA',
    location: 'Tunis',
    period: 'Sept. – Oct. 2022',
    type: 'Stage',
    highlights: [
      'Opérations de guichet bancaire au service de plus de 50 clients par jour.',
      'Gestion de transferts MoneyGram, traitement de chèques et ouverture de comptes.',
    ],
    keyTools: ['Relation client', 'Rigueur opérationnelle'],
  },
  {
    id: 'sotetel',
    role: 'Stagiaire – Projet fibre optique',
    organization: 'Sotetel',
    location: 'Tunis',
    period: 'Déc. 2021 – Mars 2022',
    type: 'Stage',
    highlights: [
      'Installation et raccordement GPON sur plusieurs sites.',
      'Tests, mise en service et contrôle qualité des liaisons fibre conformes aux normes du site.',
    ],
    keyTools: ['GPON', 'Tests optiques', 'FTTH'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'BTS Infrastructure et Réseaux d’Accès (Réseaux Informatiques)',
    school: 'Centre Sectoriel de Formation Professionnelle en Télécommunication, Cité El Khadra',
    period: '2023 – 2025',
    note: 'Diplômée le 9 décembre 2025 · PFF (CTI-NETWORK) : Mise en place d’une solution de supervision réseau proactive (Nagios Core, 3CX, Suricata IDS, Prometheus & Grafana).',
  },
  {
    degree: 'BTP Réseaux Informatiques',
    school: 'Centre Sectoriel de Formation en Télécommunication, Cité El Khadra',
    period: '2019 – 2022',
    note: 'PFE : déploiement d’un réseau GPON.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Supervision & observabilité',
    items: ['Nagios Core 4.5.9', 'Nagios Plugins', 'NRPE', 'NSClient++', 'SNMP v2c/v3', 'Prometheus 2.51', 'Node Exporter', 'Python Flask Exporter', 'Grafana 10.2', 'Postfix SMTP'],
  },
  {
    category: 'Cybersécurité & VPN',
    items: ['Suricata IDS 7.0.3', 'VPN IPsec', 'WireGuard', 'Pare-feu Stateful', 'DMZ', 'Fail2ban', 'Durcissement SSH', '802.1X', 'Syslog', 'Kali Linux', 'Wireshark'],
  },
  {
    category: 'Réseaux & protocoles',
    items: ['TCP/IP', 'VLAN', 'DHCP', 'DNS', 'NAT', 'VoIP / SIP', '3CX v20 & Yealink', 'GNS3', 'Cisco Packet Tracer', 'Active Directory', 'GPO'],
  },
  {
    category: 'Virtualisation & systèmes',
    items: ['Proxmox VE', 'VMware', 'Hyper-V', 'Linux (Ubuntu, Debian, Kali)', 'Windows Server', 'Windows 10/11'],
  },
  {
    category: 'Infrastructures d’accès',
    items: ['FTTH', 'GPON', 'ADSL', 'Déploiement de réseaux d’accès', 'GSM / 3G / 4G (BTS)'],
  },
  {
    category: 'Développement & outils métier',
    items: ['Python', 'Bash', 'HTML / CSS', 'C#', 'WordPress', 'GIS', 'HPSM', 'Workflow', 'Siraj'],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Cisco CCNA v7 — Introduction to Networks (ITN)',
    domain: 'Réseaux & Cybersécurité',
    issuer: 'Cisco Networking Academy',
  },
  {
    title: 'Cisco CCNA v7 — Switching, Routing and Wireless Essentials (SRWE)',
    domain: 'Réseaux & Cybersécurité',
    issuer: 'Cisco Networking Academy',
  },
  {
    title: 'Cisco CCNA v7 — Enterprise Networking, Security and Automation (ENSA)',
    domain: 'Réseaux & Cybersécurité',
    issuer: 'Cisco Networking Academy',
  },
  {
    title: 'Cybersecurity Fundamentals',
    domain: 'Réseaux & Cybersécurité',
  },
  {
    title: 'Introduction to Cyber Security',
    domain: 'Réseaux & Cybersécurité',
  },
  {
    title: 'Cyber Threat Management',
    domain: 'Réseaux & Cybersécurité',
  },
  {
    title: 'IP Networks for AI Cybersecurity',
    domain: 'Réseaux & Cybersécurité',
  },
  {
    title: 'Web Development Fundamentals',
    domain: 'Informatique & Développement',
  },
  {
    title: 'Get Into Tech',
    domain: 'Informatique & Développement',
    issuer: 'ANNETI',
  },
  {
    title: 'Microsoft Office 2019',
    domain: 'Bureautique',
    issuer: 'Microsoft',
  },
];

export const LINKEDIN_POST_TEMPLATE = `Bonjour à tous 👋

Technicienne Supérieure en Infrastructure et Réseaux d’Accès (diplômée CSFT Cité El Khadra — décembre 2025) et certifiée Cisco CCNA v7 (ITN, SRWE, ENSA), je suis ravie de partager mon portfolio technique !

À la une : mon Rapport de Projet de Fin de Formation (172 pages, CTI-NETWORK) avec captures réelles et architectures complètes :
• Supervision proactive avec Nagios Core 4.5.9, NRPE / NSClient++, SNMP & alertes SMTP Postfix
• Téléphonie IP 3CX v20 (Debian 12) & provisioning de 2 postes physiques Yealink T21P E2
• Détection d'intrusions Suricata IDS 7.0.3 (règles SIP/TLS + script 3CX Monitor intégré à Nagios)
• Visualisation temps réel : Node Exporter, Exporter Python Flask (port 9117), Prometheus 2.51 & Grafana 10.2.2

Et 12 autres projets & études de cas détaillées :
• Routage inter-VLAN, filtrage MAC & ACL sur switch multicouche Cisco Packet Tracer
• VPN IPsec Site-à-Site & WireGuard, pare-feu DMZ, durcissement Linux/Fail2ban, 802.1X & Syslog
• Réseaux Cisco multi-VLAN / GNS3, Proxmox VE, Windows Server AD/GPO et fibre optique GPON/FTTH
• Projet créatif digital : Invitora (@invit_ora) — cartes de mariage et d’anniversaire interactives

Je suis ouverte aux opportunités en Infrastructure, Réseaux, Supervision, Sécurité ou Télécoms (Tunis / Ben Arous ou hybride / remote).

Découvrir le portfolio complet & télécharger le rapport PFF :
https://ais-pre-p4b3fctjbxea5u6hr5zlab-873091251209.europe-west2.run.app

Merci d'avance pour vos retours, partages ou mises en relation !

#Reseaux #Infrastructure #Supervision #Nagios #Suricata #Grafana #3CX #Cybersecurite #VLAN #VPN #CiscoCCNA #Tunisie #OpenToWork`;
