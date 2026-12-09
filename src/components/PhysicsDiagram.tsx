import React from 'react';

interface PhysicsDiagramProps {
  diagramId: string;
}

export const PhysicsDiagram: React.FC<PhysicsDiagramProps> = ({ diagramId }) => {
  switch (diagramId) {
    case 'least-squares':
      return (
        <svg viewBox="0 0 480 210" className="w-full h-auto max-h-56 text-slate-800 dark:text-slate-200">
          <line x1="60" y1="175" x2="440" y2="175" stroke="currentColor" strokeWidth="1.5" />
          <line x1="60" y1="20" x2="60" y2="175" stroke="currentColor" strokeWidth="1.5" />
          <line x1="65" y1="164" x2="425" y2="34" stroke="#0284c7" strokeWidth="2.5" />
          {[
            [95, 148],
            [140, 142],
            [185, 115],
            [230, 108],
            [275, 84],
            [320, 76],
            [365, 50],
            [405, 44],
          ].map(([cx, cy], i) => {
            const lineY = 164 - ((cx - 65) / 360) * 130;
            return (
              <g key={i}>
                <line x1={cx} y1={cy} x2={cx} y2={lineY} stroke="#dc2626" strokeWidth="1.5" strokeDasharray="3 2" />
                <circle cx={cx} cy={cy} r="4" fill="#0284c7" />
              </g>
            );
          })}
          <text x="230" y="198" textAnchor="middle" className="fill-current text-[11px] font-mono">
            Position xᵢ (cm)
          </text>
          <text x="24" y="100" textAnchor="middle" transform="rotate(-90 24 100)" className="fill-current text-[11px] font-mono">
            Voltage Vᵢ (V)
          </text>
          <text x="310" y="34" className="fill-sky-600 dark:fill-sky-400 text-[12px] font-mono font-semibold">
            y = mx + b
          </text>
          <text x="155" y="132" className="fill-rose-600 dark:fill-rose-400 text-[10px] font-mono">
            residual dᵢ = yᵢ − (mxᵢ + b)
          </text>
        </svg>
      );

    case 'vernier-micrometer':
      return (
        <svg viewBox="0 0 500 200" className="w-full h-auto max-h-56 text-slate-800 dark:text-slate-200">
          {/* Fixed Scale */}
          <rect x="30" y="35" width="380" height="36" fill="none" stroke="currentColor" strokeWidth="1.5" rx="3" />
          {Array.from({ length: 16 }).map((_, i) => {
            const x = 50 + i * 22;
            return (
              <g key={i}>
                <line x1={x} y1="71" x2={x} y2={i % 5 === 0 ? 52 : 60} stroke="currentColor" strokeWidth="1.4" />
                {i % 5 === 0 && (
                  <text x={x} y="47" textAnchor="middle" className="fill-current text-[10px] font-mono">
                    {30 + i}
                  </text>
                )}
              </g>
            );
          })}
          {/* Vernier Sliding Scale */}
          <rect x="204" y="73" width="198" height="34" fill="none" stroke="#0284c7" strokeWidth="1.8" rx="3" />
          {Array.from({ length: 11 }).map((_, i) => {
            const x = 212 + i * 18;
            const highlight = i === 3;
            return (
              <g key={i}>
                <line
                  x1={x}
                  y1="73"
                  x2={x}
                  y2={highlight ? 96 : 86}
                  stroke={highlight ? '#059669' : '#0284c7'}
                  strokeWidth={highlight ? 2.4 : 1.3}
                />
                {(i === 0 || i === 3 || i === 5 || i === 10) && (
                  <text
                    x={x}
                    y="103"
                    textAnchor="middle"
                    className={`text-[10px] font-mono ${
                      highlight ? 'fill-emerald-600 dark:fill-emerald-400 font-bold' : 'fill-sky-600 dark:fill-sky-400'
                    }`}
                  >
                    {i}
                  </text>
                )}
              </g>
            );
          })}
          <text x="212" y="128" textAnchor="middle" className="fill-sky-700 dark:fill-sky-400 text-[11px] font-mono">
            0 index → 37.0 mm
          </text>
          <text x="330" y="128" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 text-[11px] font-mono">
            3rd mark coincides (+0.3 mm)
          </text>
          {/* Micrometer Sleeve & Thimble preview */}
          <rect x="40" y="148" width="220" height="32" fill="none" stroke="currentColor" strokeWidth="1.4" rx="2" />
          <line x1="40" y1="164" x2="260" y2="164" stroke="currentColor" strokeWidth="1.2" />
          {Array.from({ length: 8 }).map((_, i) => (
            <g key={i}>
              <line x1={60 + i * 22} y1="164" x2={60 + i * 22} y2="152" stroke="currentColor" strokeWidth="1.3" />
              <line x1={71 + i * 22} y1="164" x2={71 + i * 22} y2="173" stroke="currentColor" strokeWidth="1.1" />
            </g>
          ))}
          <rect x="260" y="142" width="120" height="44" fill="none" stroke="#0284c7" strokeWidth="1.6" rx="3" />
          <text x="320" y="168" textAnchor="middle" className="fill-sky-700 dark:fill-sky-400 text-[11px] font-mono">
            Thimble (0.01 mm)
          </text>
        </svg>
      );

    case 'force-table':
      return (
        <svg viewBox="0 0 480 210" className="w-full h-auto max-h-56 text-slate-800 dark:text-slate-200">
          <circle cx="170" cy="105" r="76" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="80" y1="105" x2="260" y2="105" stroke="currentColor" strokeWidth="0.9" opacity="0.4" />
          <line x1="170" y1="15" x2="170" y2="195" stroke="currentColor" strokeWidth="0.9" opacity="0.4" />
          {/* F1 */}
          <line x1="170" y1="105" x2="215" y2="79" stroke="#0284c7" strokeWidth="2.5" />
          <text x="220" y="76" className="fill-sky-600 dark:fill-sky-400 text-[11px] font-mono">
            F₁ (30°)
          </text>
          {/* F2 */}
          <line x1="170" y1="105" x2="205" y2="44" stroke="#0284c7" strokeWidth="2.5" />
          <text x="208" y="42" className="fill-sky-600 dark:fill-sky-400 text-[11px] font-mono">
            F₂ (60°)
          </text>
          {/* F3 */}
          <line x1="170" y1="105" x2="88" y2="105" stroke="#0284c7" strokeWidth="2.5" />
          <text x="80" y="97" className="fill-sky-600 dark:fill-sky-400 text-[11px] font-mono">
            F₃ (180°)
          </text>
          {/* Resultant */}
          <line x1="170" y1="105" x2="152" y2="32" stroke="#059669" strokeWidth="2.8" />
          <text x="150" y="24" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[11px] font-mono font-bold">
            F_R (102°)
          </text>
          {/* Equilibrant */}
          <line x1="170" y1="105" x2="188" y2="178" stroke="#dc2626" strokeWidth="2.4" strokeDasharray="5 3" />
          <text x="195" y="188" className="fill-rose-600 dark:fill-rose-400 text-[11px] font-mono font-bold">
            F_E (282°)
          </text>
          {/* Right side note */}
          <text x="300" y="88" className="fill-current text-[12px] font-semibold">
            Equilibrium Condition
          </text>
          <text x="300" y="108" className="fill-current text-[11px] font-mono">
            |F_E| = |F_R|
          </text>
          <text x="300" y="126" className="fill-current text-[11px] font-mono">
            θ_E = θ_R ± 180°
          </text>
        </svg>
      );

    case 'projectile':
      return (
        <svg viewBox="0 0 480 210" className="w-full h-auto max-h-56 text-slate-800 dark:text-slate-200">
          {/* Table */}
          <path d="M 30 65 L 130 65 L 130 180" fill="none" stroke="currentColor" strokeWidth="2" />
          {/* Floor */}
          <line x1="20" y1="180" x2="450" y2="180" stroke="currentColor" strokeWidth="2" />
          {/* Marble A Vertical Path */}
          <line x1="145" y1="58" x2="145" y2="176" stroke="#0284c7" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="145" cy="58" r="6" fill="#0284c7" />
          <text x="155" y="54" className="fill-sky-600 dark:fill-sky-400 text-[11px] font-mono">
            Marble A (dropped)
          </text>
          {/* Marble B Parabolic Path */}
          <path d="M 130 58 Q 280 58 390 176" fill="none" stroke="#059669" strokeWidth="2.5" />
          <circle cx="390" cy="176" r="6" fill="#059669" />
          <text x="300" y="74" className="fill-emerald-600 dark:fill-emerald-400 text-[11px] font-mono">
            Marble B (v₀ = X/t)
          </text>
          {/* Impact velocity arrow */}
          <line x1="390" y1="176" x2="430" y2="198" stroke="#dc2626" strokeWidth="2" />
          <text x="395" y="164" className="fill-rose-600 dark:fill-rose-400 text-[10px] font-mono">
            v = √(vₓ² + vᵧ²)
          </text>
          {/* Dimension labels */}
          <text x="90" y="125" className="fill-current text-[11px] font-mono">
            Y = ½gt²
          </text>
          <text x="268" y="196" textAnchor="middle" className="fill-current text-[11px] font-mono">
            Horizontal Range X = v₀·t
          </text>
        </svg>
      );

    case 'atwood':
      return (
        <svg viewBox="0 0 460 210" className="w-full h-auto max-h-56 text-slate-800 dark:text-slate-200">
          <circle cx="210" cy="45" r="24" fill="none" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="210" cy="45" r="3" fill="currentColor" />
          {/* Strings */}
          <line x1="186" y1="45" x2="186" y2="145" stroke="currentColor" strokeWidth="1.6" />
          <line x1="234" y1="45" x2="234" y2="95" stroke="currentColor" strokeWidth="1.6" />
          {/* M2 left (lighter, rising) */}
          <rect x="171" y="145" width="30" height="30" fill="#e2e8f0" stroke="currentColor" strokeWidth="1.5" rx="3" />
          <text x="186" y="164" textAnchor="middle" className="fill-slate-900 text-[11px] font-mono font-semibold">
            M₂
          </text>
          <text x="148" y="164" textAnchor="end" className="fill-sky-600 dark:fill-sky-400 text-[11px] font-mono">
            ↑ rises
          </text>
          {/* M1 right (heavier, falling) */}
          <rect x="219" y="95" width="30" height="36" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.8" rx="3" />
          <text x="234" y="117" textAnchor="middle" className="fill-slate-900 text-[11px] font-mono font-bold">
            M₁
          </text>
          <line x1="262" y1="95" x2="262" y2="170" stroke="#059669" strokeWidth="1.6" strokeDasharray="3 2" />
          <text x="272" y="135" className="fill-emerald-600 dark:fill-emerald-400 text-[11px] font-mono">
            Δy = y₂ − y₁
          </text>
          <text x="330" y="75" className="fill-current text-[11px] font-mono">
            a = 2Δy / T²
          </text>
          <text x="330" y="98" className="fill-current text-[11px] font-mono">
            a = g(M₁−M₂)/(M₁+M₂+½M_p)
          </text>
        </svg>
      );

    case 'inclined-friction':
      return (
        <svg viewBox="0 0 480 210" className="w-full h-auto max-h-56 text-slate-800 dark:text-slate-200">
          {/* Ramp */}
          <polygon points="60,175 390,175 390,65" fill="none" stroke="currentColor" strokeWidth="2" />
          <text x="122" y="168" className="fill-current text-[11px] font-mono">
            θ = 30°
          </text>
          {/* Block rotated on incline */}
          <g transform="translate(230,118) rotate(-18.4)">
            <rect x="-28" y="-22" width="56" height="22" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.8" rx="2" />
            {/* Normal force */}
            <line x1="0" y1="-22" x2="0" y2="-75" stroke="#059669" strokeWidth="2.2" />
            <text x="6" y="-66" className="fill-emerald-600 dark:fill-emerald-400 text-[11px] font-mono font-bold">
              η = W cos θ
            </text>
            {/* Applied pull F_s up incline */}
            <line x1="28" y1="-11" x2="98" y2="-11" stroke="#0284c7" strokeWidth="2.4" />
            <text x="65" y="-20" className="fill-sky-600 dark:fill-sky-400 text-[11px] font-mono font-bold">
              F_s (pull)
            </text>
            {/* Friction down incline */}
            <line x1="-28" y1="-4" x2="-88" y2="-4" stroke="#dc2626" strokeWidth="2.2" />
            <text x="-90" y="-14" textAnchor="end" className="fill-rose-600 dark:fill-rose-400 text-[11px] font-mono font-bold">
              f_s + W sin θ
            </text>
          </g>
          {/* Weight vertical */}
          <line x1="230" y1="118" x2="230" y2="172" stroke="currentColor" strokeWidth="1.6" strokeDasharray="3 2" />
          <text x="236" y="162" className="fill-current text-[11px] font-mono">
            W = mg
          </text>
        </svg>
      );

    case 'work-energy':
      return (
        <svg viewBox="0 0 480 210" className="w-full h-auto max-h-56 text-slate-800 dark:text-slate-200">
          {/* Table & Floor */}
          <line x1="30" y1="185" x2="450" y2="185" stroke="currentColor" strokeWidth="2" />
          <path d="M 40 120 L 200 120 L 200 185" fill="none" stroke="currentColor" strokeWidth="1.8" />
          {/* Curved Track A to B */}
          <path d="M 65 36 Q 90 120 198 114" fill="none" stroke="#0284c7" strokeWidth="3" />
          {/* Free flight B to C */}
          <path d="M 198 114 Q 300 114 375 182" fill="none" stroke="#059669" strokeWidth="2.5" strokeDasharray="5 3" />
          <circle cx="68" cy="36" r="6" fill="#0284c7" />
          <circle cx="198" cy="114" r="6" fill="#0284c7" />
          <circle cx="375" cy="182" r="6" fill="#059669" />
          <text x="82" y="38" className="fill-sky-600 dark:fill-sky-400 text-[11px] font-mono font-bold">
            A (Y_A, v=0)
          </text>
          <text x="206" y="102" className="fill-sky-600 dark:fill-sky-400 text-[11px] font-mono font-bold">
            B (Y_B, v_B)
          </text>
          <text x="382" y="174" className="fill-emerald-600 dark:fill-emerald-400 text-[11px] font-mono font-bold">
            C (v_C)
          </text>
          <text x="128" y="88" className="fill-rose-600 dark:fill-rose-400 text-[10px] font-mono">
            Friction loss W_f
          </text>
          <text x="295" y="198" textAnchor="middle" className="fill-current text-[11px] font-mono">
            Range X
          </text>
        </svg>
      );

    case 'hooke-law':
      return (
        <svg viewBox="0 0 480 200" className="w-full h-auto max-h-56 text-slate-800 dark:text-slate-200">
          {/* Top support */}
          <line x1="60" y1="22" x2="220" y2="22" stroke="currentColor" strokeWidth="3" />
          {/* Unstretched Spring */}
          <path d="M 100 22 L 100 38 L 90 46 L 110 54 L 90 62 L 110 70 L 100 78 L 100 90" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <text x="100" y="108" textAnchor="middle" className="fill-current text-[10px] font-mono">
            x = 0 (equilibrium)
          </text>
          {/* Stretched Spring */}
          <path d="M 180 22 L 180 38 L 170 50 L 190 62 L 170 74 L 190 86 L 170 98 L 190 110 L 180 122 L 180 135" fill="none" stroke="#0284c7" strokeWidth="2" />
          <rect x="164" y="135" width="32" height="24" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.6" rx="2" />
          <text x="180" y="151" textAnchor="middle" className="fill-slate-900 text-[10px] font-mono font-bold">
            mg
          </text>
          <line x1="130" y1="90" x2="155" y2="90" stroke="#dc2626" strokeWidth="1.2" strokeDasharray="3 2" />
          <line x1="130" y1="135" x2="155" y2="135" stroke="#dc2626" strokeWidth="1.2" strokeDasharray="3 2" />
          <text x="142" y="116" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 text-[11px] font-mono font-bold">
            x
          </text>
          {/* Graph on right */}
          <line x1="275" y1="165" x2="435" y2="165" stroke="currentColor" strokeWidth="1.5" />
          <line x1="275" y1="35" x2="275" y2="165" stroke="currentColor" strokeWidth="1.5" />
          <line x1="275" y1="165" x2="415" y2="50" stroke="#059669" strokeWidth="2.4" />
          <text x="355" y="185" textAnchor="middle" className="fill-current text-[11px] font-mono">
            Displacement x (m)
          </text>
          <text x="255" y="100" textAnchor="middle" transform="rotate(-90 255 100)" className="fill-current text-[11px] font-mono">
            Load F = mg (N)
          </text>
          <text x="358" y="88" className="fill-emerald-600 dark:fill-emerald-400 text-[11px] font-mono font-bold">
            Slope = k (N/m)
          </text>
        </svg>
      );

    case 'torque-balance':
      return (
        <svg viewBox="0 0 480 200" className="w-full h-auto max-h-56 text-slate-800 dark:text-slate-200">
          {/* Meter stick */}
          <rect x="45" y="75" width="390" height="14" fill="#f8fafc" stroke="currentColor" strokeWidth="1.8" rx="2" />
          {/* Fulcrum at 75 cm (right offset) */}
          <polygon points="315,89 298,125 332,125" fill="none" stroke="#0284c7" strokeWidth="2" />
          <text x="315" y="142" textAnchor="middle" className="fill-sky-600 dark:fill-sky-400 text-[11px] font-mono font-bold">
            Pivot (75 cm)
          </text>
          {/* Stick weight at 50 cm */}
          <line x1="240" y1="89" x2="240" y2="145" stroke="#059669" strokeWidth="2.2" />
          <text x="240" y="160" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[11px] font-mono font-bold">
            Stick M (c.g. = 50 cm)
          </text>
          {/* Known mass 300 g */}
          <line x1="382" y1="89" x2="382" y2="128" stroke="#dc2626" strokeWidth="2" />
          <rect x="366" y="128" width="32" height="24" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.6" rx="2" />
          <text x="382" y="144" textAnchor="middle" className="fill-slate-900 text-[10px] font-mono font-bold">
            300g
          </text>
          <text x="277" y="64" textAnchor="middle" className="fill-current text-[11px] font-mono">
            r_stick = 25 cm
          </text>
          <text x="355" y="64" textAnchor="middle" className="fill-current text-[11px] font-mono">
            r_known = 8.75 cm
          </text>
        </svg>
      );

    case 'pendulum':
      return (
        <svg viewBox="0 0 480 210" className="w-full h-auto max-h-56 text-slate-800 dark:text-slate-200">
          <line x1="80" y1="22" x2="250" y2="22" stroke="currentColor" strokeWidth="3" />
          {/* Equilibrium vertical */}
          <line x1="165" y1="22" x2="165" y2="165" stroke="currentColor" strokeWidth="1.3" strokeDasharray="4 3" />
          {/* Displaced pendulum */}
          <line x1="165" y1="22" x2="225" y2="155" stroke="#0284c7" strokeWidth="2" />
          <circle cx="225" cy="155" r="12" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
          <circle cx="165" cy="165" r="12" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 2" />
          <path d="M 110 155 Q 165 178 220 155" fill="none" stroke="#059669" strokeWidth="1.6" />
          <text x="165" y="196" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[11px] font-mono">
            1 Cycle: 0 → A → 0 → −A → 0 (θ ≈ 5°)
          </text>
          <text x="290" y="75" className="fill-current text-[11px] font-mono">
            L = L_string + D/2
          </text>
          <text x="290" y="100" className="fill-current text-[11px] font-mono">
            T = 2π √(L / g)
          </text>
          <text x="290" y="125" className="fill-sky-600 dark:fill-sky-400 text-[11px] font-mono font-bold">
            T² = (4π²/g) L
          </text>
        </svg>
      );

    case 'archimedes':
    default:
      return (
        <svg viewBox="0 0 480 205" className="w-full h-auto max-h-56 text-slate-800 dark:text-slate-200">
          {/* Beaker 1: R1 both in air */}
          <text x="85" y="22" textAnchor="middle" className="fill-current text-[11px] font-mono font-bold">
            (a) R₁ (air)
          </text>
          <rect x="65" y="34" width="40" height="22" fill="#fef3c7" stroke="#d97706" strokeWidth="1.6" rx="2" />
          <text x="85" y="49" textAnchor="middle" className="fill-slate-900 text-[10px] font-mono">
            Wood
          </text>
          <rect x="45" y="110" width="80" height="70" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <line x1="45" y1="132" x2="125" y2="132" stroke="#0284c7" strokeWidth="1.5" />

          {/* Beaker 2: R2 sinker submerged */}
          <text x="240" y="22" textAnchor="middle" className="fill-current text-[11px] font-mono font-bold">
            (b) R₂ (sinker in water)
          </text>
          <rect x="220" y="50" width="40" height="22" fill="#fef3c7" stroke="#d97706" strokeWidth="1.6" rx="2" />
          <line x1="240" y1="72" x2="240" y2="148" stroke="currentColor" strokeWidth="1.2" />
          <rect x="200" y="110" width="80" height="70" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <line x1="200" y1="132" x2="280" y2="132" stroke="#0284c7" strokeWidth="1.5" />
          <circle cx="240" cy="156" r="10" fill="#94a3b8" stroke="currentColor" strokeWidth="1.4" />

          {/* Beaker 3: R3 both submerged */}
          <text x="395" y="22" textAnchor="middle" className="fill-current text-[11px] font-mono font-bold">
            (c) R₃ (both submerged)
          </text>
          <rect x="355" y="102" width="80" height="78" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <line x1="355" y1="118" x2="435" y2="118" stroke="#0284c7" strokeWidth="1.5" />
          <rect x="375" y="126" width="40" height="18" fill="#fef3c7" stroke="#d97706" strokeWidth="1.6" rx="2" />
          <circle cx="395" cy="162" r="10" fill="#94a3b8" stroke="currentColor" strokeWidth="1.4" />
          <text x="240" y="198" textAnchor="middle" className="fill-sky-700 dark:fill-sky-400 text-[11px] font-mono font-bold">
            Light Solid Density: ρ = [R₁ / (R₂ − R₃)] · ρ_water
          </text>
        </svg>
      );
  }
};
