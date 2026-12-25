import { DiagramId } from '../data/portfolioData';

interface TopologyDiagramProps {
  diagramId: DiagramId;
  compact?: boolean;
}

export function TopologyDiagram({ diagramId, compact = false }: TopologyDiagramProps) {
  const wrapperClass = compact
    ? 'w-full h-full bg-[#F8FAFC] flex items-center justify-center p-4'
    : 'w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-6 overflow-x-auto';

  const svgClass = compact ? 'w-full h-full max-h-[260px]' : 'w-full min-w-[540px] h-auto';

  const renderDiagram = () => {
    switch (diagramId) {
      case 'vpn-ipsec-wireguard':
        return (
          <svg viewBox="0 0 680 300" className={svgClass} role="img" aria-label="Architecture VPN IPsec Site-to-Site et télétravail WireGuard">
            <defs>
              <pattern id="grid-vpn" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E2E8F0" strokeWidth="0.6" />
              </pattern>
            </defs>
            <rect width="680" height="300" fill="url(#grid-vpn)" rx="8" />

            {/* Site A */}
            <rect x="24" y="42" width="164" height="122" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
            <text x="106" y="70" textAnchor="middle" fill="#0F172A" fontSize="12.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Site A — Siège</text>
            <text x="106" y="92" textAnchor="middle" fill="#1D4ED8" fontSize="10" fontFamily="JetBrains Mono, monospace">192.168.10.0/24</text>
            <text x="106" y="116" textAnchor="middle" fill="#475569" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">AD · Nagios · Serveurs</text>
            <rect x="44" y="130" width="124" height="22" rx="4" fill="#EFF6FF" />
            <text x="106" y="145" textAnchor="middle" fill="#1E3A8A" fontSize="9" fontFamily="JetBrains Mono, monospace">GW IPsec / NAT Exempt</text>

            {/* Site B */}
            <rect x="492" y="42" width="164" height="122" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
            <text x="574" y="70" textAnchor="middle" fill="#0F172A" fontSize="12.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Site B — Agence</text>
            <text x="574" y="92" textAnchor="middle" fill="#1D4ED8" fontSize="10" fontFamily="JetBrains Mono, monospace">192.168.20.0/24</text>
            <text x="574" y="116" textAnchor="middle" fill="#475569" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">Postes métier · VoIP</text>
            <rect x="512" y="130" width="124" height="22" rx="4" fill="#EFF6FF" />
            <text x="574" y="145" textAnchor="middle" fill="#1E3A8A" fontSize="9" fontFamily="JetBrains Mono, monospace">GW IPsec / NAT Exempt</text>

            {/* IPsec Tunnel */}
            <rect x="218" y="68" width="244" height="70" rx="8" fill="#0F172A" />
            <line x1="188" y1="103" x2="218" y2="103" stroke="#1D4ED8" strokeWidth="3" strokeDasharray="5 3" />
            <line x1="462" y1="103" x2="492" y2="103" stroke="#1D4ED8" strokeWidth="3" strokeDasharray="5 3" />
            <text x="340" y="94" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Tunnel VPN IPsec IKEv2</text>
            <text x="340" y="113" textAnchor="middle" fill="#93C5FD" fontSize="9.5" fontFamily="JetBrains Mono, monospace">ESP · AES-256 · SHA-256 · DH14</text>
            <text x="340" y="128" textAnchor="middle" fill="#CBD5E1" fontSize="8.5" fontFamily="Plus Jakarta Sans, sans-serif">Chiffrement permanent inter-sites</text>

            {/* WireGuard Remote Workers */}
            <line x1="340" y1="138" x2="340" y2="188" stroke="#1D4ED8" strokeWidth="2" strokeDasharray="5 3" />
            <rect x="190" y="188" width="300" height="86" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.4" />
            <text x="340" y="214" textAnchor="middle" fill="#1E3A8A" fontSize="12.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Accès Télétravail WireGuard (UDP 51820)</text>
            <text x="340" y="234" textAnchor="middle" fill="#0F172A" fontSize="10" fontFamily="JetBrains Mono, monospace">Pool: 10.8.0.0/24 · Clés publiques</text>
            <text x="340" y="254" textAnchor="middle" fill="#334155" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">AllowedIPs restreint au VLAN Serveurs (moindre privilège)</text>

            {/* Remote device badges */}
            <rect x="24" y="204" width="132" height="54" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <text x="90" y="227" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">PC Nomade 01</text>
            <text x="90" y="244" textAnchor="middle" fill="#1D4ED8" fontSize="9" fontFamily="JetBrains Mono, monospace">10.8.0.2/32</text>
            <line x1="156" y1="231" x2="190" y2="231" stroke="#1D4ED8" strokeWidth="2" strokeDasharray="4 3" />

            <rect x="524" y="204" width="132" height="54" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <text x="590" y="227" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">PC Nomade 02</text>
            <text x="590" y="244" textAnchor="middle" fill="#1D4ED8" fontSize="9" fontFamily="JetBrains Mono, monospace">10.8.0.3/32</text>
            <line x1="490" y1="231" x2="524" y2="231" stroke="#1D4ED8" strokeWidth="2" strokeDasharray="4 3" />
          </svg>
        );

      case 'linux-fail2ban':
        return (
          <svg viewBox="0 0 680 300" className={svgClass} role="img" aria-label="Architecture de durcissement serveur Linux avec UFW, Fail2ban et SSH">
            <rect x="24" y="28" width="144" height="244" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
            <text x="96" y="56" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Sources externes</text>
            <rect x="38" y="76" width="116" height="56" rx="6" fill="#FEF2F2" stroke="#FCA5A5" />
            <text x="96" y="99" textAnchor="middle" fill="#991B1B" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Scans / Bruteforce</text>
            <text x="96" y="116" textAnchor="middle" fill="#B91C1C" fontSize="9" fontFamily="JetBrains Mono, monospace">3 échecs → BAN 1h</text>

            <rect x="38" y="156" width="116" height="56" rx="6" fill="#EFF6FF" stroke="#93C5FD" />
            <text x="96" y="179" textAnchor="middle" fill="#1E3A8A" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Admin Management</text>
            <text x="96" y="196" textAnchor="middle" fill="#1D4ED8" fontSize="9" fontFamily="JetBrains Mono, monospace">10.99.99.0/24</text>

            <text x="96" y="246" textAnchor="middle" fill="#475569" fontSize="9" fontFamily="JetBrains Mono, monospace">Clé Ed25519 seule</text>

            {/* Arrow block */}
            <line x1="168" y1="104" x2="218" y2="104" stroke="#B91C1C" strokeWidth="2" strokeDasharray="4 3" />
            <line x1="168" y1="184" x2="218" y2="184" stroke="#1D4ED8" strokeWidth="2.5" />

            {/* Defense Layers */}
            <rect x="218" y="28" width="438" height="244" rx="10" fill="#0F172A" />
            <text x="437" y="56" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Serveur Debian Durci — Défense en profondeur</text>

            {[
              { y: 74, t: 'Couche 1 · Pare-feu local UFW', d: 'Default deny incoming · Port 22 restreint à Mgmt', c: '#1E293B', b: '#475569' },
              { y: 128, t: 'Couche 2 · Fail2ban (IPS actif)', d: 'Analyse systemd/auth · Bannissement auto iptables', c: '#1E3A8A', b: '#3B82F6' },
              { y: 182, t: 'Couche 3 · SSH Hardening + sudo', d: 'PermitRootLogin no · PasswordAuthentication no', c: '#1E293B', b: '#475569' },
            ].map((layer) => (
              <g key={layer.t}>
                <rect x="242" y={layer.y} width="390" height="44" rx="6" fill={layer.c} stroke={layer.b} strokeWidth="1" />
                <text x="258" y={layer.y + 19} fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">{layer.t}</text>
                <text x="258" y={layer.y + 34} fill="#CBD5E1" fontSize="9.5" fontFamily="JetBrains Mono, monospace">{layer.d}</text>
              </g>
            ))}

            <rect x="242" y="236" width="390" height="24" rx="4" fill="#334155" />
            <text x="437" y="252" textAnchor="middle" fill="#93C5FD" fontSize="9" fontFamily="JetBrains Mono, monospace">unattended-upgrades (CVE) · Audit périodique Lynis</text>
          </svg>
        );

      case 'nac-syslog-8021x':
        return (
          <svg viewBox="0 0 680 300" className={svgClass} role="img" aria-label="Architecture 802.1X RADIUS et centralisation Syslog">
            <defs>
              <pattern id="grid-nac" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E2E8F0" strokeWidth="0.6" />
              </pattern>
            </defs>
            <rect width="680" height="300" fill="url(#grid-nac)" rx="8" />

            {/* Supplicant */}
            <rect x="26" y="46" width="152" height="90" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
            <text x="102" y="76" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Supplicant</text>
            <text x="102" y="96" textAnchor="middle" fill="#475569" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">Poste PC / Wi-Fi WPA3</text>
            <text x="102" y="116" textAnchor="middle" fill="#1D4ED8" fontSize="9" fontFamily="JetBrains Mono, monospace">Compte nominatif</text>

            <line x1="178" y1="91" x2="246" y2="91" stroke="#1D4ED8" strokeWidth="2.2" />
            <text x="212" y="80" textAnchor="middle" fill="#1D4ED8" fontSize="9" fontFamily="JetBrains Mono, monospace">802.1X</text>

            {/* Authenticator */}
            <rect x="246" y="40" width="188" height="102" rx="8" fill="#0F172A" />
            <text x="340" y="70" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Authenticator</text>
            <text x="340" y="90" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">Switch / Borne Wi-Fi</text>
            <text x="340" y="112" textAnchor="middle" fill="#93C5FD" fontSize="9.5" fontFamily="JetBrains Mono, monospace">VLAN dynamique par rôle</text>
            <text x="340" y="128" textAnchor="middle" fill="#CBD5E1" fontSize="8.5" fontFamily="Plus Jakarta Sans, sans-serif">Bloque tout port non validé</text>

            <line x1="434" y1="91" x2="496" y2="91" stroke="#1D4ED8" strokeWidth="2.2" />
            <text x="465" y="80" textAnchor="middle" fill="#1D4ED8" fontSize="9" fontFamily="JetBrains Mono, monospace">RADIUS</text>

            {/* RADIUS Server */}
            <rect x="496" y="46" width="158" height="90" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.4" />
            <text x="575" y="76" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Serveur RADIUS</text>
            <text x="575" y="96" textAnchor="middle" fill="#334155" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">FreeRADIUS / AD</text>
            <text x="575" y="116" textAnchor="middle" fill="#1D4ED8" fontSize="9" fontFamily="JetBrains Mono, monospace">Accept / Reject</text>

            {/* Syslog + NTP */}
            <line x1="340" y1="142" x2="340" y2="188" stroke="#475569" strokeWidth="2" />
            <text x="394" y="170" fill="#334155" fontSize="9" fontFamily="JetBrains Mono, monospace">Syslog UDP/TCP 514</text>

            <rect x="116" y="188" width="212" height="80" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
            <text x="222" y="218" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Serveur NTP interne</text>
            <text x="222" y="238" textAnchor="middle" fill="#475569" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">Horodatage exact unifié</text>
            <text x="222" y="255" textAnchor="middle" fill="#1D4ED8" fontSize="9" fontFamily="JetBrains Mono, monospace">192.168.30.10</text>

            <rect x="352" y="188" width="212" height="80" rx="8" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.4" />
            <text x="458" y="218" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Collecteur Rsyslog</text>
            <text x="458" y="238" textAnchor="middle" fill="#334155" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">Journaux centralisés / hôte</text>
            <text x="458" y="255" textAnchor="middle" fill="#1D4ED8" fontSize="9" fontFamily="JetBrains Mono, monospace">192.168.30.25</text>

            <line x1="328" y1="228" x2="352" y2="228" stroke="#475569" strokeWidth="1.8" />
          </svg>
        );

      case 'cisco-vlan':
        return (
          <svg viewBox="0 0 680 300" className={svgClass} role="img" aria-label="Schéma réseau multi-VLAN Cisco">
            <defs>
              <pattern id="grid-cisco" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E2E8F0" strokeWidth="0.6" />
              </pattern>
            </defs>
            <rect width="680" height="300" fill="url(#grid-cisco)" rx="8" />
            <line x1="340" y1="62" x2="340" y2="112" stroke="#1D4ED8" strokeWidth="2.5" />
            <line x1="340" y1="154" x2="340" y2="188" stroke="#0F172A" strokeWidth="2" />
            <line x1="90" y1="188" x2="590" y2="188" stroke="#0F172A" strokeWidth="2" />
            {[90, 215, 340, 465, 590].map((x) => (
              <line key={x} x1={x} y1="188" x2={x} y2="218" stroke="#475569" strokeWidth="1.5" />
            ))}
            <rect x="270" y="20" width="140" height="42" rx="6" fill="#0F172A" />
            <text x="340" y="38" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">FAI / Internet</text>
            <text x="340" y="53" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono, monospace">NAT / PAT Overload</text>

            <rect x="235" y="112" width="210" height="44" rx="6" fill="#1D4ED8" />
            <text x="340" y="131" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Routeur / Switch L3 Cœur</text>
            <text x="340" y="147" textAnchor="middle" fill="#DBEAFE" fontSize="10" fontFamily="JetBrains Mono, monospace">Trunk 802.1Q · ACL · SSHv2</text>

            <text x="352" y="92" fill="#1D4ED8" fontSize="10" fontFamily="JetBrains Mono, monospace">WAN Gi0/0</text>
            <text x="352" y="176" fill="#334155" fontSize="10" fontFamily="JetBrains Mono, monospace">VLAN 10,20,30,40,50,99</text>

            {[
              { x: 30, title: 'VLAN 10 Admin', ip: '192.168.10.0/24', note: 'Accès interne', color: '#FFFFFF', border: '#CBD5E1' },
              { x: 155, title: 'VLAN 20 Comm.', ip: '192.168.20.0/24', note: 'Apps métier', color: '#FFFFFF', border: '#CBD5E1' },
              { x: 280, title: 'VLAN 30 Serveurs', ip: '192.168.30.0/26', note: 'AD · DNS · Nagios', color: '#EFF6FF', border: '#93C5FD' },
              { x: 405, title: 'VLAN 40 VoIP', ip: '192.168.40.0/24', note: '3CX SIP / RTP', color: '#FFFFFF', border: '#CBD5E1' },
              { x: 530, title: 'VLAN 50 Invités', ip: '192.168.50.0/24', note: 'ACL Internet seul', color: '#F1F5F9', border: '#94A3B8' },
            ].map((node) => (
              <g key={node.title}>
                <rect x={node.x} y="218" width="120" height="62" rx="6" fill={node.color} stroke={node.border} strokeWidth="1.2" />
                <text x={node.x + 60} y="238" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">{node.title}</text>
                <text x={node.x + 60} y="254" textAnchor="middle" fill="#1D4ED8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">{node.ip}</text>
                <text x={node.x + 60} y="269" textAnchor="middle" fill="#475569" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">{node.note}</text>
              </g>
            ))}
          </svg>
        );

      case 'proxmox-cluster':
        return (
          <svg viewBox="0 0 680 300" className={svgClass} role="img" aria-label="Schéma de virtualisation Proxmox VE">
            <rect x="24" y="20" width="632" height="260" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <text x="44" y="46" fill="#0F172A" fontSize="13" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Hôte Proxmox VE — Debian Linux / KVM &amp; LXC</text>
            <text x="636" y="46" textAnchor="end" fill="#1D4ED8" fontSize="10.5" fontFamily="JetBrains Mono, monospace">mgmt: 10.99.99.10/24</text>

            {[
              { x: 44, title: 'VM 101 · Win Server', sub: 'AD DS · DNS · DHCP', tag: 'KVM · VLAN 30', fill: '#EFF6FF', stroke: '#93C5FD' },
              { x: 196, title: 'VM 102 · Debian 12', sub: 'Nagios · Grafana', tag: 'KVM · VLAN 30', fill: '#EFF6FF', stroke: '#93C5FD' },
              { x: 348, title: 'CT 201 · Nginx', sub: 'Web / WordPress', tag: 'LXC · DMZ 60', fill: '#F8FAFC', stroke: '#CBD5E1' },
              { x: 500, title: 'VM 103 · Lab Linux', sub: 'Ubuntu · Python', tag: 'KVM · Test', fill: '#F8FAFC', stroke: '#CBD5E1' },
            ].map((vm) => (
              <g key={vm.title}>
                <rect x={vm.x} y="68" width="136" height="84" rx="6" fill={vm.fill} stroke={vm.stroke} strokeWidth="1.2" />
                <text x={vm.x + 68} y="92" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">{vm.title}</text>
                <text x={vm.x + 68} y="112" textAnchor="middle" fill="#334155" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">{vm.sub}</text>
                <text x={vm.x + 68} y="136" textAnchor="middle" fill="#1D4ED8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">{vm.tag}</text>
                <line x1={vm.x + 68} y1="152" x2={vm.x + 68} y2="176" stroke="#475569" strokeWidth="1.5" />
              </g>
            ))}

            <rect x="44" y="176" width="592" height="36" rx="6" fill="#0F172A" />
            <text x="340" y="198" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="500" fontFamily="JetBrains Mono, monospace">vmbr0 · Bridge Linux VLAN-Aware (802.1Q · 2-4094)</text>

            <rect x="44" y="226" width="286" height="36" rx="6" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1" />
            <text x="187" y="248" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">Stockage LVM-Thin / ZFS · Snapshots à chaud</text>

            <rect x="350" y="226" width="286" height="36" rx="6" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1" />
            <text x="493" y="248" textAnchor="middle" fill="#1E3A8A" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">vzdump quotidien (zstd) · Rétention 7j / 4s</text>
          </svg>
        );

      case 'windows-ad':
        return (
          <svg viewBox="0 0 680 300" className={svgClass} role="img" aria-label="Schéma hiérarchique Active Directory et GPO">
            <rect x="220" y="20" width="240" height="52" rx="6" fill="#0F172A" />
            <text x="340" y="42" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">DC=entreprise,DC=local</text>
            <text x="340" y="59" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono, monospace">AD DS · DNS · DHCP · Sysvol</text>

            <line x1="340" y1="72" x2="340" y2="104" stroke="#1D4ED8" strokeWidth="2" />
            <line x1="120" y1="104" x2="560" y2="104" stroke="#0F172A" strokeWidth="1.5" />
            {[120, 340, 560].map((x) => (
              <line key={x} x1={x} y1="104" x2={x} y2="128" stroke="#475569" strokeWidth="1.5" />
            ))}

            {[
              { x: 35, title: 'OU Utilisateurs', sub: 'Direction · Technique · RH', detail: '40+ comptes · Groupes AGDLP' },
              { x: 255, title: 'OU Ordinateurs', sub: 'Postes Windows 10 / 11', detail: 'Verrouillage 10 min · Updates' },
              { x: 475, title: 'OU Serveurs & Impr.', sub: 'Partages · Scanners', detail: 'Réservations DHCP · GPO Impr.' },
            ].map((ou) => (
              <g key={ou.title}>
                <rect x={ou.x} y="128" width="170" height="72" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
                <text x={ou.x + 85} y="150" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">{ou.title}</text>
                <text x={ou.x + 85} y="168" textAnchor="middle" fill="#334155" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">{ou.sub}</text>
                <text x={ou.x + 85} y="186" textAnchor="middle" fill="#1D4ED8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">{ou.detail}</text>
              </g>
            ))}

            <rect x="35" y="226" width="610" height="48" rx="6" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.2" />
            <text x="340" y="246" textAnchor="middle" fill="#1E3A8A" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Stratégies de groupe (GPO) · Ordre LSDOU</text>
            <text x="340" y="263" textAnchor="middle" fill="#334155" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">Complexité mots de passe · Mappage lecteurs réseau · Déploiement imprimantes · Restriction USB</text>
          </svg>
        );

      case 'nagios-grafana':
        return (
          <svg viewBox="0 0 680 300" className={svgClass} role="img" aria-label="Architecture de supervision proactive Nagios Core et Grafana">
            <defs>
              <marker id="arrow-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#1D4ED8" />
              </marker>
            </defs>
            <rect x="30" y="34" width="180" height="232" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <text x="120" y="58" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Parc supervisé (30 éq.)</text>
            {['Routeurs & Firewall', 'Commutateurs L2 / L3', 'Serveurs Linux / Win', 'IPBX 3CX (VoIP)', 'Liens WAN / Internet'].map((item, i) => (
              <g key={item}>
                <rect x="46" y={74 + i * 36} width="148" height="28" rx="4" fill="#F8FAFC" stroke="#E2E8F0" />
                <text x="120" y={92 + i * 36} textAnchor="middle" fill="#334155" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">{item}</text>
              </g>
            ))}

            <line x1="210" y1="150" x2="262" y2="150" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#arrow-blue)" />
            <text x="236" y="138" textAnchor="middle" fill="#1D4ED8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">SNMP</text>
            <text x="236" y="166" textAnchor="middle" fill="#1D4ED8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">NRPE</text>

            <rect x="264" y="84" width="166" height="132" rx="8" fill="#0F172A" />
            <text x="347" y="114" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Nagios Core</text>
            <text x="347" y="136" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono, monospace">Plugins &amp; NSClient++</text>
            <text x="347" y="156" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono, monospace">CPU · RAM · Disque</text>
            <text x="347" y="176" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono, monospace">Dépendances parents</text>
            <text x="347" y="198" textAnchor="middle" fill="#93C5FD" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Warning / Critical</text>

            <line x1="430" y1="122" x2="480" y2="96" stroke="#1D4ED8" strokeWidth="2" />
            <line x1="430" y1="178" x2="480" y2="204" stroke="#475569" strokeWidth="2" />

            <rect x="482" y="48" width="168" height="92" rx="8" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.2" />
            <text x="566" y="76" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Grafana Dashboards</text>
            <text x="566" y="96" textAnchor="middle" fill="#334155" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">Tendances disponibilité</text>
            <text x="566" y="116" textAnchor="middle" fill="#1D4ED8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Latence · Bande passante</text>

            <rect x="482" y="160" width="168" height="92" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <text x="566" y="188" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Alertes proactives</text>
            <text x="566" y="208" textAnchor="middle" fill="#334155" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">Notifications SMTP IT</text>
            <text x="566" y="228" textAnchor="middle" fill="#475569" fontSize="9.5" fontFamily="JetBrains Mono, monospace">2 min · Réduction MTTR</text>
          </svg>
        );

      case 'gpon-ftth':
        return (
          <svg viewBox="0 0 680 300" className={svgClass} role="img" aria-label="Architecture réseau d'accès optique GPON FTTH">
            <rect x="24" y="102" width="128" height="92" rx="8" fill="#0F172A" />
            <text x="88" y="132" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">OLT (NRO)</text>
            <text x="88" y="152" textAnchor="middle" fill="#CBD5E1" fontSize="9.5" fontFamily="JetBrains Mono, monospace">↓ 1490 nm (2,48 G)</text>
            <text x="88" y="169" textAnchor="middle" fill="#93C5FD" fontSize="9.5" fontFamily="JetBrains Mono, monospace">↑ 1310 nm (1,24 G)</text>

            <line x1="152" y1="148" x2="262" y2="148" stroke="#1D4ED8" strokeWidth="3" />
            <text x="207" y="136" textAnchor="middle" fill="#1D4ED8" fontSize="10" fontFamily="JetBrains Mono, monospace">Fibre G.652D</text>
            <text x="207" y="166" textAnchor="middle" fill="#475569" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">Transport monomode</text>

            <rect x="262" y="102" width="144" height="92" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.5" />
            <text x="334" y="132" textAnchor="middle" fill="#1E3A8A" fontSize="12.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Splitter Passif</text>
            <text x="334" y="152" textAnchor="middle" fill="#0F172A" fontSize="11" fontFamily="JetBrains Mono, monospace">1 : 32 / 1 : 64</text>
            <text x="334" y="172" textAnchor="middle" fill="#475569" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">SC/APC · ~17 dB perte</text>

            {[72, 148, 224].map((y, idx) => (
              <g key={y}>
                <path d={`M 406 148 C 446 148, 446 ${y}, 492 ${y}`} fill="none" stroke="#1D4ED8" strokeWidth="1.8" />
                <rect x="492" y={y - 26} width="160" height="52" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
                <text x="572" y={y - 6} textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">ONT Client #{idx + 1}</text>
                <text x="572" y={y + 12} textAnchor="middle" fill="#1D4ED8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">PBO → PTO · -8 à -27 dBm</text>
              </g>
            ))}

            <rect x="24" y="236" width="382" height="36" rx="6" fill="#F1F5F9" stroke="#CBD5E1" />
            <text x="215" y="258" textAnchor="middle" fill="#334155" fontSize="10" fontFamily="JetBrains Mono, monospace">Norme ITU-T G.984 · Budget Classe B+ : 28 dB max</text>
          </svg>
        );

      case 'voip-3cx':
        return (
          <svg viewBox="0 0 680 300" className={svgClass} role="img" aria-label="Architecture de téléphonie IP 3CX VoIP SIP">
            <defs>
              <pattern id="grid-voip" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E2E8F0" strokeWidth="0.6" />
              </pattern>
            </defs>
            <rect width="680" height="300" fill="url(#grid-voip)" rx="8" />

            <rect x="30" y="106" width="144" height="88" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
            <text x="102" y="138" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Trunk SIP Opérateur</text>
            <text x="102" y="157" textAnchor="middle" fill="#1D4ED8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">SIP 5060 / TLS 5061</text>
            <text x="102" y="174" textAnchor="middle" fill="#475569" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">Appels entrants / sortants</text>

            <line x1="174" y1="150" x2="254" y2="150" stroke="#1D4ED8" strokeWidth="2.5" />
            <text x="214" y="138" textAnchor="middle" fill="#1D4ED8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">NAT 1:1</text>

            <rect x="254" y="84" width="172" height="132" rx="8" fill="#0F172A" />
            <text x="340" y="118" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">IPBX 3CX</text>
            <text x="340" y="140" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono, monospace">VLAN 40 VoIP</text>
            <text x="340" y="160" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">Groupes &amp; files d’attente</text>
            <text x="340" y="180" textAnchor="middle" fill="#93C5FD" fontSize="9.5" fontFamily="JetBrains Mono, monospace">RTP UDP 9000–10999</text>
            <text x="340" y="198" textAnchor="middle" fill="#93C5FD" fontSize="9.5" fontFamily="JetBrains Mono, monospace">QoS DSCP EF (46)</text>

            {[68, 150, 232].map((y, idx) => {
              const labels = [
                { t: 'Postes IP Bureau', s: 'Ext. 100 – 199 · Admin' },
                { t: 'Softphones PC', s: 'Ext. 200 – 299 · Tech' },
                { t: 'App Mobile 3CX', s: 'Tunnel TCP/UDP 5090' },
              ][idx];
              return (
                <g key={labels.t}>
                  <path d={`M 426 150 L 460 150 L 460 ${y} L 492 ${y}`} fill="none" stroke="#1D4ED8" strokeWidth="1.8" />
                  <rect x="492" y={y - 26} width="158" height="52" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
                  <text x="571" y={y - 5} textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">{labels.t}</text>
                  <text x="571" y={y + 13} textAnchor="middle" fill="#475569" fontSize="9.5" fontFamily="JetBrains Mono, monospace">{labels.s}</text>
                </g>
              );
            })}

            <rect x="30" y="232" width="396" height="36" rx="6" fill="#EFF6FF" stroke="#93C5FD" />
            <text x="228" y="254" textAnchor="middle" fill="#1E3A8A" fontSize="10" fontFamily="JetBrains Mono, monospace">Supervision Nagios · Latence &lt; 150 ms · Gigue &lt; 30 ms</text>
          </svg>
        );

      case 'firewall-dmz':
        return (
          <svg viewBox="0 0 680 300" className={svgClass} role="img" aria-label="Architecture sécurité périmétrique pare-feu Stateful et DMZ">
            <defs>
              <pattern id="grid-fw" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E2E8F0" strokeWidth="0.6" />
              </pattern>
            </defs>
            <rect width="680" height="300" fill="url(#grid-fw)" rx="8" />

            <rect x="28" y="106" width="144" height="88" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
            <text x="100" y="142" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Internet / WAN</text>
            <text x="100" y="162" textAnchor="middle" fill="#475569" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">Zone non fiable</text>

            <line x1="172" y1="150" x2="254" y2="150" stroke="#475569" strokeWidth="2.2" />
            <text x="213" y="138" textAnchor="middle" fill="#334155" fontSize="9" fontFamily="JetBrains Mono, monospace">80 / 443</text>

            <rect x="254" y="86" width="168" height="128" rx="8" fill="#0F172A" />
            <text x="338" y="122" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Pare-feu Stateful</text>
            <text x="338" y="144" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono, monospace">Default Deny All</text>
            <text x="338" y="164" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">Moindre privilège</text>
            <text x="338" y="186" textAnchor="middle" fill="#93C5FD" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Logs &amp; règles explicites</text>

            <line x1="422" y1="120" x2="492" y2="94" stroke="#475569" strokeWidth="2" />
            <line x1="422" y1="180" x2="492" y2="212" stroke="#1D4ED8" strokeWidth="2" />

            <rect x="492" y="52" width="160" height="84" rx="6" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.4" />
            <text x="572" y="82" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Zone DMZ (VLAN 60)</text>
            <text x="572" y="100" textAnchor="middle" fill="#334155" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">Serveur Web public</text>
            <text x="572" y="118" textAnchor="middle" fill="#475569" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Ports 80 / 443 seuls</text>

            <rect x="492" y="172" width="160" height="84" rx="6" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.4" />
            <text x="572" y="202" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Zone LAN Interne</text>
            <text x="572" y="220" textAnchor="middle" fill="#334155" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">AD · Serveurs · Postes</text>
            <text x="572" y="238" textAnchor="middle" fill="#1D4ED8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">SSH restreint Mgmt</text>

            <text x="572" y="156" textAnchor="middle" fill="#B91C1C" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">✕ DMZ → LAN bloqué</text>
          </svg>
        );

      case 'suricata-ids-3cx':
        return (
          <svg viewBox="0 0 680 300" className={svgClass} role="img" aria-label="Architecture de détection d’intrusion Suricata IDS 7.0.3 sur 3CX avec remontée Nagios et Postfix">
            <defs>
              <pattern id="grid-suricata" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E2E8F0" strokeWidth="0.6" />
              </pattern>
              <marker id="arrow-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#B91C1C" />
              </marker>
              <marker id="arrow-cobalt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#1D4ED8" />
              </marker>
            </defs>
            <rect width="680" height="300" fill="url(#grid-suricata)" rx="8" />

            {/* Kali Linux source */}
            <rect x="24" y="42" width="152" height="90" rx="8" fill="#FEF2F2" stroke="#FCA5A5" strokeWidth="1.4" />
            <text x="100" y="70" textAnchor="middle" fill="#991B1B" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Kali Linux 2025.3</text>
            <text x="100" y="90" textAnchor="middle" fill="#B91C1C" fontSize="9.5" fontFamily="JetBrains Mono, monospace">192.168.0.184 / .200</text>
            <text x="100" y="110" textAnchor="middle" fill="#7F1D1D" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">Tests nmap &amp; curl TLS</text>

            {/* Arrow Kali -> 3CX */}
            <line x1="176" y1="87" x2="250" y2="87" stroke="#B91C1C" strokeWidth="2.2" strokeDasharray="5 3" markerEnd="url(#arrow-red)" />
            <text x="213" y="74" textAnchor="middle" fill="#B91C1C" fontSize="8.5" fontFamily="JetBrains Mono, monospace">SIP 5060</text>
            <text x="213" y="103" textAnchor="middle" fill="#B91C1C" fontSize="8.5" fontFamily="JetBrains Mono, monospace">TLS 5001</text>

            {/* 3CX Server */}
            <rect x="252" y="34" width="176" height="106" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <text x="340" y="64" textAnchor="middle" fill="#0F172A" fontSize="12.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Serveur IP-PBX 3CX</text>
            <text x="340" y="84" textAnchor="middle" fill="#1D4ED8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">192.168.0.180 (Debian 12)</text>
            <text x="340" y="104" textAnchor="middle" fill="#475569" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">Cible supervisée &amp; protégée</text>
            <text x="340" y="122" textAnchor="middle" fill="#64748B" fontSize="8.5" fontFamily="JetBrains Mono, monospace">SID 1000101 · 1000102 · 1000103</text>

            {/* Passive capture tap to Suricata */}
            <line x1="340" y1="140" x2="340" y2="176" stroke="#1D4ED8" strokeWidth="2.2" markerEnd="url(#arrow-cobalt)" />
            <text x="400" y="162" textAnchor="middle" fill="#1D4ED8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">Inspection trafic</text>

            {/* Suricata IDS */}
            <rect x="220" y="178" width="240" height="92" rx="8" fill="#0F172A" />
            <text x="340" y="206" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Suricata IDS 7.0.3</text>
            <text x="340" y="226" textAnchor="middle" fill="#93C5FD" fontSize="9.5" fontFamily="JetBrains Mono, monospace">EVE JSON · fast.log</text>
            <text x="340" y="246" textAnchor="middle" fill="#CBD5E1" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif">suricata-status-monitor.sh</text>
            <text x="340" y="261" textAnchor="middle" fill="#93C5FD" fontSize="8.5" fontFamily="JetBrains Mono, monospace">check_suricata.sh (3CX Monitor)</text>

            {/* Alert arrow to Nagios */}
            <line x1="460" y1="224" x2="496" y2="224" stroke="#1D4ED8" strokeWidth="2.2" markerEnd="url(#arrow-cobalt)" />

            {/* Nagios Core & Postfix */}
            <rect x="498" y="42" width="158" height="228" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.4" />
            <text x="577" y="72" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Nagios Core 4.5.9</text>
            <text x="577" y="92" textAnchor="middle" fill="#1D4ED8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">192.168.0.181</text>

            <rect x="514" y="110" width="126" height="46" rx="6" fill="#FFFFFF" stroke="#FCA5A5" />
            <text x="577" y="130" textAnchor="middle" fill="#991B1B" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">État CRITICAL</text>
            <text x="577" y="146" textAnchor="middle" fill="#B91C1C" fontSize="8.5" fontFamily="JetBrains Mono, monospace">Alerte intrusion</text>

            <rect x="514" y="168" width="126" height="46" rx="6" fill="#FFFFFF" stroke="#93C5FD" />
            <text x="577" y="188" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Postfix SMTP</text>
            <text x="577" y="204" textAnchor="middle" fill="#475569" fontSize="8.5" fontFamily="JetBrains Mono, monospace">Relais TLS / SASL</text>

            <text x="577" y="242" textAnchor="middle" fill="#1E3A8A" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif">Notification IT</text>
            <text x="577" y="256" textAnchor="middle" fill="#475569" fontSize="8.5" fontFamily="JetBrains Mono, monospace">temps réel</text>

            {/* Left legend */}
            <rect x="24" y="188" width="152" height="82" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <text x="100" y="212" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Règles locales actives</text>
            <text x="100" y="232" textAnchor="middle" fill="#475569" fontSize="9" fontFamily="JetBrains Mono, monospace">1000101 · SIP UDP 5060</text>
            <text x="100" y="247" textAnchor="middle" fill="#475569" fontSize="9" fontFamily="JetBrains Mono, monospace">1000102 · SIP TCP 5060</text>
            <text x="100" y="262" textAnchor="middle" fill="#1D4ED8" fontSize="9" fontFamily="JetBrains Mono, monospace">1000103 · TLS 5001</text>
          </svg>
        );

      case 'intervlan-acl':
        return (
          <svg viewBox="0 0 680 300" className={svgClass} role="img" aria-label="Architecture Routage inter-VLAN sur Switch L3 multicouche avec DHCP, Port-Security et ACL">
            <defs>
              <pattern id="grid-ivlan" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E2E8F0" strokeWidth="0.6" />
              </pattern>
            </defs>
            <rect width="680" height="300" fill="url(#grid-ivlan)" rx="8" />

            {/* Server0 */}
            <rect x="260" y="18" width="160" height="46" rx="6" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.4" />
            <text x="340" y="38" textAnchor="middle" fill="#1E3A8A" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Server0 (Fa0/1 Trunk)</text>
            <text x="340" y="54" textAnchor="middle" fill="#1D4ED8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">192.168.10.10 · HTTP 80</text>
            <line x1="340" y1="64" x2="340" y2="104" stroke="#1D4ED8" strokeWidth="2.4" />

            {/* Multilayer Switch L3 */}
            <rect x="200" y="104" width="280" height="60" rx="8" fill="#0F172A" />
            <text x="340" y="128" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Multilayer Switch L3 (ip routing)</text>
            <text x="340" y="148" textAnchor="middle" fill="#93C5FD" fontSize="9.5" fontFamily="JetBrains Mono, monospace">SVI · Pools DHCP · Port-Security MAC · ACL 10 &amp; 110</text>

            {/* Distribution bus */}
            <line x1="340" y1="164" x2="340" y2="192" stroke="#0F172A" strokeWidth="2" />
            <line x1="96" y1="192" x2="584" y2="192" stroke="#0F172A" strokeWidth="2" />
            {[96, 258, 422, 584].map((x) => (
              <line key={x} x1={x} y1="192" x2={x} y2="212" stroke="#475569" strokeWidth="1.6" />
            ))}

            {[
              { x: 24, t: 'VLAN 10 · RH', ip: '192.168.10.0/24', p: 'Fa0/2–5 · GW .10.1', fill: '#FFFFFF', stroke: '#CBD5E1' },
              { x: 186, t: 'VLAN 20 · Technicien', ip: '192.168.20.0/24', p: 'Fa0/6–8 · ACL 110', fill: '#FFFFFF', stroke: '#93C5FD' },
              { x: 350, t: 'VLAN 30 · Client', ip: '192.168.30.0/24', p: 'Fa0/9–11 · Bloqué→10', fill: '#FEF2F2', stroke: '#FCA5A5' },
              { x: 512, t: 'VLAN 40 · Admin', ip: '192.168.40.0/24', p: 'Fa0/12 · GW .40.1', fill: '#EFF6FF', stroke: '#1D4ED8' },
            ].map((v) => (
              <g key={v.t}>
                <rect x={v.x} y="212" width="144" height="66" rx="6" fill={v.fill} stroke={v.stroke} strokeWidth="1.3" />
                <text x={v.x + 72} y="234" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">{v.t}</text>
                <text x={v.x + 72} y="251" textAnchor="middle" fill="#1D4ED8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">{v.ip}</text>
                <text x={v.x + 72} y="267" textAnchor="middle" fill="#475569" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif">{v.p}</text>
              </g>
            ))}
          </svg>
        );

      case 'invitora-digital':
        return (
          <svg viewBox="0 0 680 280" className={svgClass} role="img" aria-label="Flux de création des cartes d’invitation digitales Invitora">
            <defs>
              <pattern id="grid-inv" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E2E8F0" strokeWidth="0.6" />
              </pattern>
            </defs>
            <rect width="680" height="280" fill="url(#grid-inv)" rx="8" />

            {[
              { x: 24, n: '01', t: 'Brief client', s: 'Mariage ou anniversaire', d: 'Date · lieu · palette · langue', bg: '#FFFFFF', b: '#CBD5E1', tc: '#0F172A' },
              { x: 186, n: '02', t: 'Design digital', s: 'Mobile-first & typographie', d: 'Thème sur-mesure FR / AR / EN', bg: '#FFFFFF', b: '#CBD5E1', tc: '#0F172A' },
              { x: 348, n: '03', t: 'Interactivité', s: 'Liens & confirmation', d: 'RSVP · localisation · compte à rebours', bg: '#EFF6FF', b: '#1D4ED8', tc: '#1E3A8A' },
              { x: 510, n: '04', t: 'Diffusion', s: '@invit_ora & partage', d: 'Instagram · WhatsApp · lien web', bg: '#0F172A', b: '#0F172A', tc: '#FFFFFF' },
            ].map((step, i) => (
              <g key={step.n}>
                <rect x={step.x} y="66" width="146" height="148" rx="10" fill={step.bg} stroke={step.b} strokeWidth="1.4" />
                <text x={step.x + 18} y="96" fill={i === 3 ? '#93C5FD' : '#1D4ED8'} fontSize="11" fontWeight="600" fontFamily="JetBrains Mono, monospace">{step.n}</text>
                <text x={step.x + 18} y="124" fill={step.tc} fontSize="13.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">{step.t}</text>
                <text x={step.x + 18} y="148" fill={i === 3 ? '#CBD5E1' : '#334155'} fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">{step.s}</text>
                <text x={step.x + 18} y="182" fill={i === 3 ? '#93C5FD' : '#64748B'} fontSize="8.8" fontFamily="JetBrains Mono, monospace">{step.d}</text>
                {i < 3 && (
                  <line x1={step.x + 146} y1="140" x2={step.x + 162} y2="140" stroke="#1D4ED8" strokeWidth="2.2" />
                )}
              </g>
            ))}

            <text x="340" y="246" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
              Invitora (@invit_ora) — Invitations numériques personnalisées prêtes à partager sur mobile
            </text>
          </svg>
        );
    }
  };

  return <div className={wrapperClass}>{renderDiagram()}</div>;
}
