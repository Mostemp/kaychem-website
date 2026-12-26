import React, { useState } from 'react';
import {
  FileCheck2,
  Maximize2,
  X,
  CheckCircle2,
  ShieldCheck,
  Layers,
  Flame,
  Gauge
} from 'lucide-react';
import blueprintB from '../assets/blueprint-boiler-b.jpg';
import blueprintC from '../assets/blueprint-boiler-c.jpg';
import blueprintD from '../assets/blueprint-boiler-d.jpg';

const BOILER_UNITS = [
  { id: 'B', label: 'Elution Boiler No. B', image: blueprintB },
  { id: 'C', label: 'Elution Boiler No. C', image: blueprintC },
  { id: 'D', label: 'Elution Boiler No. D', image: blueprintD },
];

const SCHEMATIC_CALLOUTS = {
  vessel: {
    title: 'Carbon Vessel (1110 × 2550 mm)',
    detail: '1,000 kg loaded carbon capacity constructed with 6mm Mild Steel & Stainless Steel internals, 1260 mm top flange, and heat-resistant rubber gasket.',
  },
  relief: {
    title: 'Pressure Relief & Safety Chamber (600 × 450 mm)',
    detail: 'Triple-layer protection: Auto Release Valve, Manual Pressure Release Valve, and Safety Rupture Unit certified for 100 kPa maximum safe working pressure.',
  },
  heater: {
    title: 'Heating Chamber — 9× Heater Elements (600 × 1000 mm)',
    detail: 'Bank of 9 industrial heater elements delivering controlled thermal energy up to 115°C for consistent gold stripping.',
  },
  trapping: {
    title: 'Trapping Box (900 × 400 mm)',
    detail: 'Captures and routes heated eluant flow safely back into the closed-loop circuit via the feed water pump.',
  },
  pump: {
    title: 'Feed Water Pump & Circulation Line',
    detail: 'Maintains continuous closed-loop fluid circulation through the heating chamber, carbon column, and trapping box.',
  },
};

const DESIGN_DATA = [
  { label: 'Manufactured By', value: 'Kaychem Pvt Ltd', highlight: false },
  { label: 'Certified Boiler Units', value: 'Serial No. B, C & D', highlight: true },
  { label: 'Carbon Capacity', value: '1,000 kg / vessel', highlight: true },
  { label: 'Max Safe Working Pressure', value: '100 kPa (1.0 Bar)', highlight: false },
  { label: 'Max Operating Temperature', value: '115°C', highlight: true },
  { label: 'Boiler Shell Material', value: 'Stainless & Mild Steel (6mm M.S)', highlight: false },
  { label: 'Heating Configuration', value: '9× Heater Elements + Feed Pump', highlight: false },
  { label: 'Testing Authority', value: 'Probitas Engineers (Govt. Accredited)', highlight: false },
  { label: 'Ministry Approval', value: 'Chief Govt. Mining Engineer (20 Dec 2023)', highlight: 'emerald' },
];

export default function BoilerBlueprint({ whatsappNumber }) {
  const [viewMode, setViewMode] = useState('schematic'); // 'schematic' | 'scans'
  const [selectedUnit, setSelectedUnit] = useState('C');
  const [activePart, setActivePart] = useState('vessel');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const currentUnit = BOILER_UNITS.find((u) => u.id === selectedUnit) || BOILER_UNITS[1];
  const currentCallout = SCHEMATIC_CALLOUTS[activePart];

  return (
    <div className="space-y-8">
      {/* Top Grid: Engineering Overview + Interactive Blueprint Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Engineering Summary & Design Data */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/25">
            <FileCheck2 className="w-4 h-4" />
            <span>MINISTRY OF MINES APPROVED • PROBITAS TESTED</span>
          </div>

          <h3 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            Certified 1,000 kg Elution Boilers (Units B, C & D)
          </h3>

          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
            Our Msasa elution plant runs custom-manufactured <strong>Kaychem Elution Boilers (Serials B, C & D)</strong>, inspected by <strong>Probitas Engineers</strong> and officially approved by the <strong>Ministry of Mines & Mining Development (Chief Govt. Mining Engineer)</strong>. Each vessel strips 1,000 kg of loaded carbon under tightly controlled 115°C thermal circulation.
          </p>

          {/* 4 Engineering Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-1">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                <Flame className="w-4 h-4" /> 9× Heater Elements
              </div>
              <p className="text-xs text-gray-400">
                Dedicated 600 × 1000 mm heating chamber with 9 elements and feed water pump reaching 115°C cleanly.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-1">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                <ShieldCheck className="w-4 h-4" /> Triple Safety Relief
              </div>
              <p className="text-xs text-gray-400">
                Auto release valve, manual pressure release valve, and safety rupture unit rated at 100 kPa.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-1">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                <Layers className="w-4 h-4" /> 6mm M.S & Stainless Shell
              </div>
              <p className="text-xs text-gray-400">
                Heavy 1110 × 2550 mm carbon column with heat-resistant rubber gasket and 900 × 400 mm trapping box.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-black/40 border border-white/5 space-y-1">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                <Gauge className="w-4 h-4" /> Multi-Unit Capacity
              </div>
              <p className="text-xs text-gray-400">
                Certified Units B, C & D run 1,000 kg batches each, supporting parallel runs for multi-tonne clients.
              </p>
            </div>
          </div>

          {/* Official Blueprint Design Data Table */}
          <div className="bg-black/75 rounded-2xl p-5 border border-white/10 shadow-inner">
            <div className="border-b border-white/10 pb-3 mb-3 flex justify-between items-center">
              <div>
                <span className="text-[11px] text-amber-400 font-bold uppercase tracking-wider">
                  Official Blueprint Design Data
                </span>
                <h5 className="text-base font-bold text-white">Section Through Elution Boiler</h5>
              </div>
              <span className="px-2.5 py-1 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-[11px] font-mono font-semibold">
                Approved 20 Dec 2023
              </span>
            </div>

            <div className="space-y-2 text-xs">
              {DESIGN_DATA.map((row) => (
                <div
                  key={row.label}
                  className="flex justify-between items-center gap-3 py-1.5 border-b border-white/5 last:border-0"
                >
                  <span className="text-gray-400">{row.label}</span>
                  <span
                    className={`font-mono font-bold text-right ${
                      row.highlight === 'emerald'
                        ? 'text-emerald-400'
                        : row.highlight
                        ? 'text-amber-400'
                        : 'text-white'
                    }`}
                  >
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Interactive CAD Blueprint + Original Scans Viewer */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-[#0b1320] rounded-2xl border border-amber-500/30 p-4 sm:p-5 shadow-2xl">
            {/* Mode Switcher Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
              <div className="flex bg-black/60 p-1 rounded-xl border border-white/10">
                <button
                  type="button"
                  onClick={() => setViewMode('schematic')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    viewMode === 'schematic'
                      ? 'bg-amber-500 text-black shadow'
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  Interactive CAD Schematic
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('scans')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    viewMode === 'scans'
                      ? 'bg-amber-500 text-black shadow'
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  Signed Blueprints (B / C / D)
                </button>
              </div>

              {viewMode === 'scans' ? (
                <div className="flex items-center gap-1.5">
                  {BOILER_UNITS.map((unit) => (
                    <button
                      key={unit.id}
                      type="button"
                      onClick={() => setSelectedUnit(unit.id)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border transition-all cursor-pointer ${
                        selectedUnit === unit.id
                          ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                          : 'bg-black/40 border-white/10 text-gray-400 hover:text-white'
                      }`}
                    >
                      Unit {unit.id}
                    </button>
                  ))}
                </div>
              ) : (
                <span className="text-[11px] font-mono text-sky-300/80">
                  Click any component to inspect
                </span>
              )}
            </div>

            {viewMode === 'schematic' ? (
              <div className="pt-4 space-y-4">
                {/* CAD Blueprint Grid SVG matching the Probitas Engineers Drawing */}
                <div
                  className="relative rounded-xl border border-sky-400/25 bg-[#07111e] p-3 overflow-hidden"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(56,189,248,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.06) 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                  }}
                >
                  <div className="flex items-center justify-between text-[10px] font-mono text-sky-300/80 mb-2">
                    <span>SECTION THROUGH ELUTION BOILER (UNITS B, C, D)</span>
                    <span className="px-2 py-0.5 rounded border border-emerald-400/40 bg-emerald-500/10 text-emerald-300 font-bold">
                      APPROVED • 20 DEC 2023
                    </span>
                  </div>

                  <svg
                    viewBox="0 0 640 390"
                    className="w-full h-auto select-none"
                    role="img"
                    aria-label="Section through Kaychem Elution Boiler schematic"
                  >
                    {/* Top Dimension 1260 / 1110 */}
                    <line x1="165" y1="30" x2="255" y2="30" stroke="#7dd3fc" strokeWidth="1" />
                    <text x="210" y="24" fill="#7dd3fc" fontSize="10" textAnchor="middle" fontFamily="monospace">
                      1260 mm
                    </text>
                    <text x="210" y="54" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="monospace">
                      1110 mm ID
                    </text>

                    {/* Carbon Vessel (Center Tall Column) */}
                    <g
                      onClick={() => setActivePart('vessel')}
                      className="cursor-pointer"
                    >
                      {/* Top cap + flange */}
                      <rect
                        x="185"
                        y="36"
                        width="50"
                        height="10"
                        fill={activePart === 'vessel' ? 'rgba(245,158,11,0.28)' : 'rgba(14,165,233,0.08)'}
                        stroke={activePart === 'vessel' ? '#fbbf24' : '#38bdf8'}
                        strokeWidth="1.5"
                      />
                      <line x1="160" y1="46" x2="260" y2="46" stroke="#fbbf24" strokeWidth="2.5" />
                      {/* Main 2550mm column */}
                      <rect
                        x="170"
                        y="46"
                        width="80"
                        height="240"
                        fill={activePart === 'vessel' ? 'rgba(245,158,11,0.16)' : 'rgba(14,165,233,0.07)'}
                        stroke={activePart === 'vessel' ? '#fbbf24' : '#38bdf8'}
                        strokeWidth="2"
                      />
                      {/* Bottom discharge cone */}
                      <polygon
                        points="250,245 278,252 278,268 250,275"
                        fill="rgba(56,189,248,0.08)"
                        stroke="#38bdf8"
                        strokeWidth="1.2"
                      />
                      {/* Height dimension 2550 */}
                      <line x1="154" y1="46" x2="154" y2="286" stroke="#7dd3fc" strokeWidth="1" />
                      <text
                        x="148"
                        y="170"
                        fill="#7dd3fc"
                        fontSize="10"
                        textAnchor="middle"
                        fontFamily="monospace"
                        transform="rotate(-90 148 170)"
                      >
                        2550 mm
                      </text>
                      <text x="210" y="155" fill="#f8fafc" fontSize="11" fontWeight="bold" textAnchor="middle">
                        CARBON
                      </text>
                      <text x="210" y="170" fill="#f8fafc" fontSize="11" fontWeight="bold" textAnchor="middle">
                        VESSEL
                      </text>
                      <text x="210" y="188" fill="#fbbf24" fontSize="10" fontFamily="monospace" textAnchor="middle">
                        1,000 kg
                      </text>
                      <text x="210" y="203" fill="#94a3b8" fontSize="9" fontFamily="monospace" textAnchor="middle">
                        6mm M.S Shell
                      </text>
                    </g>

                    {/* Left Pressure Relief Chamber (600 x 450, 475 span) */}
                    <g
                      onClick={() => setActivePart('relief')}
                      className="cursor-pointer"
                    >
                      {/* Connecting pipe */}
                      <rect
                        x="95"
                        y="86"
                        width="75"
                        height="14"
                        fill="rgba(56,189,248,0.1)"
                        stroke={activePart === 'relief' ? '#fbbf24' : '#38bdf8'}
                        strokeWidth="1.5"
                      />
                      <text x="132" y="114" fill="#7dd3fc" fontSize="9" textAnchor="middle" fontFamily="monospace">
                        475 mm
                      </text>
                      {/* Box 600x450 */}
                      <rect
                        x="35"
                        y="70"
                        width="60"
                        height="65"
                        fill={activePart === 'relief' ? 'rgba(245,158,11,0.22)' : 'rgba(14,165,233,0.08)'}
                        stroke={activePart === 'relief' ? '#fbbf24' : '#38bdf8'}
                        strokeWidth="2"
                      />
                      {/* Valves on top */}
                      <line x1="48" y1="54" x2="48" y2="70" stroke="#fbbf24" strokeWidth="2" />
                      <circle cx="48" cy="52" r="4" fill="#fbbf24" />
                      <line x1="65" y1="54" x2="65" y2="70" stroke="#38bdf8" strokeWidth="2" />
                      <line x1="82" y1="56" x2="82" y2="70" stroke="#f87171" strokeWidth="2" />
                      <text x="65" y="42" fill="#e2e8f0" fontSize="8" textAnchor="middle" fontFamily="monospace">
                        Relief & Rupture
                      </text>
                      <text x="65" y="102" fill="#f8fafc" fontSize="9" fontWeight="bold" textAnchor="middle">
                        100 kPa
                      </text>
                      <text x="65" y="115" fill="#94a3b8" fontSize="8" textAnchor="middle" fontFamily="monospace">
                        600×450
                      </text>
                    </g>

                    {/* Right Heating Chamber (600 x 1000, 390 span) */}
                    <g
                      onClick={() => setActivePart('heater')}
                      className="cursor-pointer"
                    >
                      {/* Pipe from vessel to heater */}
                      <rect
                        x="250"
                        y="82"
                        width="110"
                        height="10"
                        fill="rgba(56,189,248,0.1)"
                        stroke={activePart === 'heater' ? '#fbbf24' : '#38bdf8'}
                        strokeWidth="1.5"
                      />
                      <text x="305" y="106" fill="#7dd3fc" fontSize="9" textAnchor="middle" fontFamily="monospace">
                        390 mm
                      </text>
                      {/* Heater Box */}
                      <rect
                        x="360"
                        y="56"
                        width="90"
                        height="112"
                        fill={activePart === 'heater' ? 'rgba(245,158,11,0.2)' : 'rgba(14,165,233,0.08)'}
                        stroke={activePart === 'heater' ? '#fbbf24' : '#38bdf8'}
                        strokeWidth="2"
                      />
                      {/* 3 vertical element banks representing 9x elements */}
                      <rect x="382" y="112" width="10" height="44" rx="2" fill="#f59e0b" opacity="0.85" />
                      <rect x="400" y="112" width="10" height="44" rx="2" fill="#f59e0b" opacity="0.85" />
                      <rect x="418" y="112" width="10" height="44" rx="2" fill="#f59e0b" opacity="0.85" />
                      <text x="405" y="76" fill="#f8fafc" fontSize="9" fontWeight="bold" textAnchor="middle">
                        HEATER TANK
                      </text>
                      <text x="405" y="90" fill="#fbbf24" fontSize="9" fontFamily="monospace" textAnchor="middle">
                        Elements × 9
                      </text>
                      <text x="405" y="102" fill="#94a3b8" fontSize="8" fontFamily="monospace" textAnchor="middle">
                        600×1000 mm
                      </text>
                      <text x="472" y="115" fill="#fbbf24" fontSize="9" fontFamily="monospace">
                        115°C
                      </text>
                    </g>

                    {/* Trapping Box (900 x 400) */}
                    <g
                      onClick={() => setActivePart('trapping')}
                      className="cursor-pointer"
                    >
                      {/* Pipe from heater to trapping box */}
                      <polyline
                        points="360,152 292,152 292,226 355,226"
                        fill="none"
                        stroke={activePart === 'trapping' ? '#fbbf24' : '#38bdf8'}
                        strokeWidth="2"
                      />
                      <rect
                        x="355"
                        y="206"
                        width="115"
                        height="64"
                        fill={activePart === 'trapping' ? 'rgba(245,158,11,0.22)' : 'rgba(14,165,233,0.08)'}
                        stroke={activePart === 'trapping' ? '#fbbf24' : '#38bdf8'}
                        strokeWidth="2"
                      />
                      {/* Legs */}
                      <line x1="365" y1="270" x2="365" y2="310" stroke="#64748b" strokeWidth="2" />
                      <line x1="460" y1="270" x2="460" y2="310" stroke="#64748b" strokeWidth="2" />
                      <text x="412" y="236" fill="#f8fafc" fontSize="10" fontWeight="bold" textAnchor="middle">
                        TRAPPING BOX
                      </text>
                      <text x="412" y="252" fill="#7dd3fc" fontSize="9" fontFamily="monospace" textAnchor="middle">
                        900 × 400 mm
                      </text>
                    </g>

                    {/* Feed Water Pump & Return Loop */}
                    <g
                      onClick={() => setActivePart('pump')}
                      className="cursor-pointer"
                    >
                      <polyline
                        points="470,238 525,238 525,332 342,332"
                        fill="none"
                        stroke={activePart === 'pump' ? '#34d399' : '#38bdf8'}
                        strokeWidth="2"
                      />
                      <polyline
                        points="300,332 250,332 250,286"
                        fill="none"
                        stroke={activePart === 'pump' ? '#34d399' : '#38bdf8'}
                        strokeWidth="2"
                      />
                      <rect
                        x="300"
                        y="316"
                        width="42"
                        height="30"
                        rx="4"
                        fill={activePart === 'pump' ? 'rgba(16,185,129,0.28)' : 'rgba(16,185,129,0.14)'}
                        stroke={activePart === 'pump' ? '#34d399' : '#10b981'}
                        strokeWidth="2"
                      />
                      <circle cx="321" cy="331" r="7" fill="none" stroke="#34d399" strokeWidth="1.5" />
                      <text x="321" y="362" fill="#34d399" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                        FEED WATER PUMP
                      </text>
                    </g>
                  </svg>
                </div>

                {/* Component Selector Pills */}
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: 'vessel', name: 'Carbon Vessel' },
                    { id: 'relief', name: 'Relief & Rupture' },
                    { id: 'heater', name: '9× Heater Elements' },
                    { id: 'trapping', name: 'Trapping Box' },
                    { id: 'pump', name: 'Feed Water Pump' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActivePart(item.id)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-all cursor-pointer ${
                        activePart === item.id
                          ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                          : 'bg-black/40 border-white/10 text-gray-400 hover:text-white'
                      }`}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>

                {/* Active Component Description */}
                <div className="p-3.5 rounded-xl bg-black/60 border border-amber-500/25">
                  <div className="text-xs font-bold text-amber-400 mb-1">{currentCallout.title}</div>
                  <p className="text-xs text-gray-300 leading-relaxed">{currentCallout.detail}</p>
                </div>
              </div>
            ) : (
              /* Original Photographed Blueprints View */
              <div className="pt-4 space-y-4">
                <div
                  onClick={() => setLightboxOpen(true)}
                  className="relative rounded-xl overflow-hidden border border-white/15 bg-black cursor-pointer group"
                >
                  <img
                    src={currentUnit.image}
                    alt={`${currentUnit.label} Ministry Approved Blueprint`}
                    className="w-full h-72 sm:h-80 object-cover object-center group-hover:scale-[1.02] transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30 flex flex-col justify-between p-4">
                    <div className="flex justify-between items-center">
                      <span className="px-2.5 py-1 rounded-md bg-black/80 border border-amber-400/50 text-amber-300 text-xs font-mono font-bold">
                        {currentUnit.label}
                      </span>
                      <span className="px-2.5 py-1 rounded-md bg-black/80 border border-white/20 text-white text-xs flex items-center gap-1.5">
                        <Maximize2 className="w-3.5 h-3.5 text-amber-400" /> Click to Enlarge
                      </span>
                    </div>
                    <div className="text-xs text-gray-200 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>
                        Signed by Chief Govt. Mining Engineer (20 Dec 2023) • Probitas Engineers
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-gray-400 text-center">
                  Viewing official engineering drawing for <strong className="text-white">{currentUnit.label}</strong>. Switch units above or click the image to inspect full dimensions.
                </p>
              </div>
            )}
          </div>

          {/* CTA under blueprint box */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25">
            <div className="text-xs text-amber-200">
              <strong className="text-amber-400 block text-sm">Need 1,000 kg+ Carbon Stripping?</strong>
              Book time on our Ministry-certified Boiler Units B, C, or D in Msasa.
            </div>
            <a
              href={`https://wa.me/${whatsappNumber}?text=Hello%20Kaychem,%20I%20would%20like%20to%20book%20an%20elution%20run%20on%20your%20certified%201,000kg%20boilers%20at%2026%20Whites%20Way,%20Msasa.`}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs sm:text-sm transition-all shrink-0"
            >
              Book Boiler Run →
            </a>
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Full-Screen Blueprint Inspection */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-w-5xl w-full bg-[#111520] rounded-2xl border border-amber-500/40 p-3 sm:p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
              <div className="flex items-center gap-3">
                <span className="text-sm sm:text-base font-bold text-white">
                  {currentUnit.label} — Ministry of Mines Approved Blueprint
                </span>
                <div className="hidden sm:flex gap-1.5">
                  {BOILER_UNITS.map((unit) => (
                    <button
                      key={unit.id}
                      type="button"
                      onClick={() => setSelectedUnit(unit.id)}
                      className={`px-2.5 py-1 rounded text-xs font-mono font-bold cursor-pointer ${
                        selectedUnit === unit.id
                          ? 'bg-amber-500 text-black'
                          : 'bg-white/10 text-gray-300 hover:bg-white/20'
                      }`}
                    >
                      Unit {unit.id}
                    </button>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                aria-label="Close blueprint preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={currentUnit.image}
              alt={`${currentUnit.label} full blueprint`}
              className="w-full max-h-[80vh] object-contain rounded-lg bg-black"
            />
          </div>
        </div>
      )}
    </div>
  );
}
