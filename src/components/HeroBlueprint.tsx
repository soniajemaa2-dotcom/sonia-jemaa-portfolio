export function HeroBlueprint() {
  return (
    <div className="h-full min-h-[280px] rounded-2xl bg-[#111C30]/90 backdrop-blur-sm border border-[#1E2B45] p-5 sm:p-7 flex flex-col justify-between card-interactive">
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#1E2B45]">
        <div>
          <p className="text-xs font-medium text-[#60A5FA]">
            Vue d’ensemble des domaines
          </p>
          <h2 className="text-base font-semibold text-[#F8FAFC] tracking-tight mt-0.5">
            Architecture type d’infrastructure maîtrisée
          </h2>
        </div>
        <span className="text-xs font-mono text-[#94A3B8] tabular-nums whitespace-nowrap shrink-0">
          13 études de cas
        </span>
      </div>

      <div className="my-auto py-4">
        <svg
          viewBox="0 0 600 320"
          className="w-full h-auto"
          role="img"
          aria-label="Schéma global des infrastructures réseaux, VPN, cybersécurité, virtualisation et supervision"
        >
          <defs>
            <pattern id="hero-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(148,163,184,0.08)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="600" height="320" fill="url(#hero-grid)" rx="8" />

          {/* Base connections */}
          <line x1="150" y1="54" x2="250" y2="112" stroke="#243451" strokeWidth="2" />
          <line x1="450" y1="54" x2="350" y2="112" stroke="#243451" strokeWidth="2" />
          <line x1="300" y1="152" x2="300" y2="196" stroke="#334155" strokeWidth="2.2" />
          <line x1="90" y1="196" x2="510" y2="196" stroke="#334155" strokeWidth="1.8" />
          {[90, 230, 370, 510].map((x) => (
            <line key={x} x1={x} y1="196" x2={x} y2="226" stroke="#243451" strokeWidth="1.6" />
          ))}

          {/* Animated signal pulses */}
          <line x1="150" y1="54" x2="250" y2="112" stroke="#3B82F6" strokeWidth="2.3" strokeLinecap="round" className="signal-flow" />
          <line x1="450" y1="54" x2="350" y2="112" stroke="#60A5FA" strokeWidth="2.3" strokeLinecap="round" className="signal-flow-slow" />
          <line x1="300" y1="152" x2="300" y2="196" stroke="#60A5FA" strokeWidth="2.4" strokeLinecap="round" className="signal-flow" />
          {[90, 230, 370, 510].map((x, idx) => (
            <line
              key={`pulse-${x}`}
              x1={x}
              y1="196"
              x2={x}
              y2="226"
              stroke="#3B82F6"
              strokeWidth="2.1"
              strokeLinecap="round"
              className={idx % 2 === 0 ? 'signal-flow' : 'signal-flow-slow'}
            />
          ))}

          {/* Junction nodes */}
          <circle cx="300" cy="196" r="3.5" fill="#60A5FA" className="node-pulse" />
          {[90, 230, 370, 510].map((x, idx) => (
            <circle
              key={`node-${x}`}
              cx={x}
              cy="196"
              r="3"
              fill="#3B82F6"
              className="node-pulse"
              style={{ animationDelay: `${idx * 0.35}s` }}
            />
          ))}

          {/* Top nodes: VPN & Fiber */}
          <rect x="30" y="18" width="200" height="56" rx="8" fill="#13233F" stroke="#2563EB" strokeWidth="1.4" />
          <text x="130" y="42" textAnchor="middle" fill="#F8FAFC" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            VPN IPsec &amp; WireGuard
          </text>
          <text x="130" y="59" textAnchor="middle" fill="#60A5FA" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            Multi-sites &amp; Télétravail
          </text>

          <rect x="370" y="18" width="200" height="56" rx="8" fill="#0F192D" stroke="#243451" strokeWidth="1.4" />
          <text x="470" y="42" textAnchor="middle" fill="#F8FAFC" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Accès Fibre GPON / FTTH
          </text>
          <text x="470" y="59" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            OLT · Splitter · ONT
          </text>

          {/* Center core: Firewall + Cisco */}
          <rect x="190" y="102" width="220" height="58" rx="8" fill="#2563EB" />
          <circle cx="208" cy="118" r="3" fill="#BFDBFE" className="node-pulse" />
          <text x="300" y="127" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Pare-feu DMZ &amp; Cœur Cisco
          </text>
          <text x="300" y="145" textAnchor="middle" fill="#DBEAFE" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            VLAN 802.1Q · ACL · 802.1X
          </text>

          {/* Bottom 4 pillars */}
          {[
            { x: 24, t: 'Proxmox VE', s: 'KVM · LXC · Backup', c: '#0F192D', b: '#243451' },
            { x: 164, t: 'Windows AD', s: 'DNS · DHCP · GPO', c: '#0F192D', b: '#243451' },
            { x: 304, t: 'Nagios Core', s: 'SNMP · NRPE · Grafana', c: '#13233F', b: '#2563EB' },
            { x: 444, t: 'Sécurité & VoIP', s: 'Suricata · 3CX · Yealink', c: '#0F192D', b: '#243451' },
          ].map((box) => (
            <g key={box.t}>
              <rect x={box.x} y="226" width="132" height="68" rx="8" fill={box.c} stroke={box.b} strokeWidth="1.2" />
              <text x={box.x + 66} y="253" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                {box.t}
              </text>
              <text x={box.x + 66} y="273" textAnchor="middle" fill="#94A3B8" fontSize="9" fontFamily="JetBrains Mono, monospace">
                {box.s}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="pt-4 border-t border-[#1E2B45] flex flex-wrap items-center justify-between gap-2 text-xs text-[#94A3B8]">
        <span>Schémas vectoriels &amp; captures réelles du PFF</span>
        <span className="font-mono text-[#CBD5E1]">Cisco · Linux · 3CX · Nagios</span>
      </div>
    </div>
  );
}
