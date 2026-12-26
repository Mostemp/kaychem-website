import React, { useState, useEffect } from 'react';
import flyerBase from './assets/flyer-layers/base.png';
import stone1 from './assets/flyer-layers/stone-1.png';
import stone2 from './assets/flyer-layers/stone-2.png';
import stone3 from './assets/flyer-layers/stone-3.png';
import stone4 from './assets/flyer-layers/stone-4.png';
import stone5 from './assets/flyer-layers/stone-5.png';
import stone6 from './assets/flyer-layers/stone-6.png';
import stone7 from './assets/flyer-layers/stone-7.png';
import mineTunnelBg from './assets/mine-bg/mine-tunnel.jpg';
import mineTrainLayer from './assets/mine-bg/mine-train.png';
import BoilerBlueprint from './components/BoilerBlueprint';
import { 
  Flame, 
  Sparkles, 
  ShieldCheck, 
  Clock, 
  MapPin, 
  Phone, 
  MessageCircle, 
  Layers, 
  CheckCircle2, 
  ArrowRight, 
  Calculator, 
  Gauge, 
  Fuel, 
  Building2, 
  ExternalLink,
  Menu,
  X
} from 'lucide-react';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'boilers', label: 'Industrial Boilers' },
  { id: 'calculator', label: 'Recovery Calculator' },
  { id: 'process', label: 'Our Process' },
  { id: 'location', label: 'Msasa Facility' },
];

const VALID_TABS = new Set([...NAV_LINKS.map((l) => l.id), 'quote']);

// Real gold stone cutouts from the flyer, with individual gravity/mass physics to fall 1-by-1
const FLYER_STONES = [
  { id: 1, src: stone1, left: '14.41%', top: '22.662%', width: '17.535%', height: '10.971%', delay: '0.15s', dur: '0.80s', dropY: '-115px', driftX: '-6px', rot: '-16deg', impactTilt: '3deg', reboundTilt: '-1.5deg', sinkY: '2.5px', z: 10 },
  { id: 3, src: stone3, left: '51.562%', top: '26.619%', width: '17.014%', height: '14.568%', delay: '0.95s', dur: '0.84s', dropY: '-130px', driftX: '5px', rot: '13deg', impactTilt: '-2.5deg', reboundTilt: '1.2deg', sinkY: '2.5px', z: 11 },
  { id: 4, src: stone4, left: '77.431%', top: '23.561%', width: '16.319%', height: '14.568%', delay: '1.75s', dur: '0.82s', dropY: '-125px', driftX: '7px', rot: '-14deg', impactTilt: '2.5deg', reboundTilt: '-1deg', sinkY: '2.5px', z: 12 },
  { id: 2, src: stone2, left: '37.5%', top: '40.647%', width: '14.236%', height: '13.489%', delay: '2.55s', dur: '0.86s', dropY: '-155px', driftX: '-8px', rot: '18deg', impactTilt: '-3deg', reboundTilt: '1.5deg', sinkY: '3px', z: 15 },
  { id: 5, src: stone5, left: '85.417%', top: '33.813%', width: '13.889%', height: '11.151%', delay: '3.35s', dur: '0.84s', dropY: '-145px', driftX: '6px', rot: '14deg', impactTilt: '2.5deg', reboundTilt: '-1.2deg', sinkY: '2.5px', z: 16 },
  { id: 6, src: stone6, left: '59.028%', top: '31.295%', width: '28.472%', height: '28.957%', delay: '4.15s', dur: '0.96s', dropY: '-175px', driftX: '-4px', rot: '-9deg', impactTilt: '2deg', reboundTilt: '-1deg', sinkY: '4px', z: 20 },
  { id: 7, src: stone7, left: '94.965%', top: '48.921%', width: '5.035%', height: '13.129%', delay: '4.95s', dur: '0.78s', dropY: '-160px', driftX: '3px', rot: '12deg', impactTilt: '-2deg', reboundTilt: '1deg', sinkY: '2px', z: 18 },
];

function getTabFromHash() {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'contact') return 'quote';
  return VALID_TABS.has(hash) ? hash : 'home';
}

function KaychemWordmark() {
  return (
    <span className="inline-flex items-baseline whitespace-nowrap">
      <span>K</span>
      <span className="text-amber-400">Λ</span>
      <span>YCH</span>
      <svg
        viewBox="0 0 16 20"
        className="inline-block w-[0.58em] h-[0.72em] align-baseline mx-[0.03em] text-amber-400 fill-current"
        aria-label="E"
        role="img"
      >
        <rect x="0" y="0" width="16" height="3.4" rx="0.5" />
        <rect x="0" y="8.3" width="16" height="3.4" rx="0.5" />
        <rect x="0" y="16.6" width="16" height="3.4" rx="0.5" />
      </svg>
      <span>M</span>
    </span>
  );
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(getTabFromHash);
  const [stoneCycle, setStoneCycle] = useState(0);
  const [stonesFading, setStonesFading] = useState(false);

  useEffect(() => {
    const onHashChange = () => setActiveTab(getTabFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (activeTab !== 'home') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const fadeTimer = setTimeout(() => setStonesFading(true), 9800);
    const resetTimer = setTimeout(() => {
      setStonesFading(false);
      setStoneCycle((c) => c + 1);
    }, 10500);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(resetTimer);
    };
  }, [activeTab, stoneCycle]);

  const navigateTo = (tabId) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    const targetHash = tabId === 'home' ? '#home' : `#${tabId}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  // WhatsApp & Contact settings
  const [phone] = useState("+263 77 331 5488");
  const [whatsappNumber] = useState("263773315488"); // international format without +
  const exactCoordinates = "-17.849232,31.126521";
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${exactCoordinates}`;
  const googleMapsEmbedUrl = `https://maps.google.com/maps?q=${exactCoordinates}&z=18&output=embed`;

  // Calculator State
  const [carbonWeightKg, setCarbonWeightKg] = useState(1000);
  const [carbonGradeGpt, setCarbonGradeGpt] = useState(3500); // 3500 g/t Au
  const [strippingEfficiency, setStrippingEfficiency] = useState(99.2);

  // Quote Form State
  const [quoteForm, setQuoteForm] = useState({
    name: '',
    phone: '',
    service: 'Gold Carbon Elution',
    carbonQuantity: '1 Tonne',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  // Calculations
  const totalGoldGramsInCarbon = (carbonWeightKg / 1000) * carbonGradeGpt;
  const estimatedRecoveredGrams = (totalGoldGramsInCarbon * (strippingEfficiency / 100)).toFixed(1);
  const estimatedOunces = (estimatedRecoveredGrams / 31.1035).toFixed(2);
  const estimatedTurnaround = carbonWeightKg <= 1000 ? "24 - 36 Hours" : "36 - 48 Hours";

  const handleWhatsAppQuote = () => {
    const text = encodeURIComponent(
      `Hello Kaychem Team, I would like an elution quote for:\n` +
      `- Carbon Weight: ${carbonWeightKg} kg\n` +
      `- Estimated Grade: ${carbonGradeGpt} g/t\n` +
      `- Expected Yield: ~${estimatedRecoveredGrams}g (${estimatedOunces} oz)\n` +
      `Please let me know your availability at your Msasa facility.`
    );
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, '_blank');
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // Also build a quick whatsapp redirect option
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#090b10] text-gray-100 font-sans selection:bg-amber-500 selection:text-black relative overflow-x-clip">
      {/* Ambient Animated Golden Mist Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[28%] left-[42%] w-[28rem] h-[28rem] bg-amber-500/20 rounded-full blur-3xl animate-gold-mist-a"></div>
        <div className="absolute top-[18%] right-[8%] w-80 h-80 bg-yellow-500/15 rounded-full blur-3xl animate-gold-mist-b"></div>
        <div className="absolute bottom-[12%] left-[12%] w-96 h-96 bg-amber-600/15 rounded-full blur-3xl animate-gold-mist-c"></div>
      </div>
      {/* Top Banner Bar */}
      <div className="relative z-10 bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-700 text-black text-xs font-semibold py-1 px-4 text-center tracking-wide flex flex-wrap items-center justify-center gap-2 md:gap-4">
        <span className="flex items-center gap-1">
          <MapPin className="w-3.5 h-3.5 inline" /> 26 Whites Way, Msasa, Harare
        </span>
        <span className="hidden md:inline">|</span>
        <span className="flex items-center gap-1.5 font-bold">
          <Phone className="w-3.5 h-3.5 inline" /> Call or WhatsApp: 
          <a href={`tel:${phone.replace(/\s+/g, '')}`} className="underline hover:text-white transition-colors">{phone}</a>
        </span>
        <span className="hidden lg:inline">|</span>
        <span className="hidden lg:flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5" /> High-Recovery Elution Systems &amp; Boilers
        </span>
      </div>

      {/* Main Navigation */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#090b10]/95 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-6 h-16">
            {/* Logo */}
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="flex items-center gap-3 shrink-0 group text-left cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-yellow-300 flex items-center justify-center text-black shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform">
                <Flame className="w-6 h-6 text-black fill-current" />
              </div>
              <div className="flex flex-col justify-center leading-none">
                <div className="text-xl sm:text-2xl font-black tracking-wider text-white whitespace-nowrap">
                  <KaychemWordmark />
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="h-0.5 w-10 bg-amber-400 rounded-full"></span>
                  <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-gray-400 whitespace-nowrap">
                    Pvt Ltd
                  </span>
                </div>
              </div>
            </button>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center justify-center gap-1.5 xl:gap-2.5 text-sm font-medium">
              {NAV_LINKS.map((link) => {
                const isActive = activeTab === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => navigateTo(link.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative whitespace-nowrap px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-amber-500/15 text-amber-400 border-amber-500/40 font-semibold shadow-[0_0_15px_-4px_rgba(245,158,11,0.35)]'
                        : 'text-gray-300 border-transparent hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </nav>

            {/* Right Action + Mobile Toggle */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => navigateTo('quote')}
                aria-current={activeTab === 'quote' ? 'page' : undefined}
                className={`hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-yellow-500 text-black font-bold text-sm whitespace-nowrap hover:from-amber-400 hover:to-yellow-400 transition-all shadow-md shadow-amber-500/20 hover:scale-[1.02] cursor-pointer ${
                  activeTab === 'quote' ? 'ring-2 ring-amber-200 ring-offset-2 ring-offset-[#090b10]' : ''
                }`}
              >
                <span>Get Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg bg-gray-800/90 border border-white/10 text-gray-300 hover:text-white cursor-pointer"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0e1118] border-b border-white/10 px-4 pt-3 pb-6 space-y-2">
            {NAV_LINKS.map((link) => {
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => navigateTo(link.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full flex items-center justify-between py-2.5 px-3 rounded-lg text-left border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-amber-500/15 border-amber-500/35 text-amber-400 font-semibold'
                      : 'border-transparent text-gray-200 hover:text-amber-400 hover:bg-white/5 font-medium'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="w-2 h-2 rounded-full bg-amber-400"></span>}
                </button>
              );
            })}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigateTo('quote')}
                className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-amber-500 text-black font-bold text-sm cursor-pointer ${
                  activeTab === 'quote' ? 'ring-2 ring-amber-200' : ''
                }`}
              >
                <span>Get Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1 relative z-10">
      {/* HERO SECTION (HOME WINDOW) */}
      {activeTab === 'home' && (
      <section className="relative overflow-hidden py-6 lg:py-8 lg:min-h-[calc(100vh-5.75rem)] flex items-center">
        {/* Continuous Underground Mine Tunnel & Moving Ore Train Background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <svg
            viewBox="0 0 635 478"
            preserveAspectRatio="xMidYMid slice"
            className="w-full h-full opacity-55"
          >
            <image href={mineTunnelBg} x="0" y="0" width="635" height="478" />
            <g style={{ transformOrigin: '240px 316px' }} className="animate-mine-train">
              <image href={mineTrainLayer} x="0" y="0" width="635" height="478" />
            </g>
            {/* Soft warm glow over distant tunnel lights */}
            <circle
              cx="176"
              cy="242"
              r="72"
              fill="rgba(251, 191, 36, 0.22)"
              style={{ transformOrigin: '176px 242px' }}
              className="animate-tunnel-light"
            />
          </svg>
          {/* Contrast & atmospheric golden-dark scrim so hero text & flyer stay crisp */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#090b10]/92 via-[#090b10]/72 to-[#090b10]/45"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#090b10] via-transparent to-[#090b10]/70"></div>
        </div>

        {/* Local Hero Gold Mist Accent */}
        <div className="absolute top-1/3 left-1/2 w-[26rem] h-[26rem] bg-amber-400/15 rounded-full blur-3xl pointer-events-none animate-gold-mist-a"></div>
        <div className="absolute top-16 right-12 w-72 h-72 bg-yellow-500/15 rounded-full blur-3xl pointer-events-none animate-gold-mist-b"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            
            {/* Left Column: Headline and Pitch */}
            <div className="lg:col-span-7 space-y-4">
              
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold tracking-wide">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
                <span>HARARE'S PREMIER GOLD PROCESSING HUB</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold tracking-tight text-white leading-[1.08]">
                Gold Carbon{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-500">
                  Elution Services
                </span>
                <span className="block text-xl sm:text-2xl lg:text-3xl font-bold text-gray-200 mt-1.5 font-mono">
                  &amp; Industrial Boilers
                </span>
              </h1>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                Operating at <strong>26 Whites Way, Msasa</strong> (along Mutare Road), Harare, Kaychem Pvt Ltd delivers maximum gold yield through Ministry-approved 1,000 kg elution boilers (Units B, C &amp; D), controlled 115°C stripping, and complete metallurgical security.
              </p>

              {/* Tagline Box from Flyer */}
              <div className="px-4 py-3 rounded-xl bg-gradient-to-r from-black/80 to-[#141822] border-l-4 border-amber-500 shadow-lg">
                <div className="text-[11px] uppercase tracking-wider text-amber-400 font-bold mb-0.5">Our Commitment</div>
                <div className="text-base sm:text-lg font-black text-white italic tracking-wide">
                  "FOR BEST RESULTS, CHOOSE KAYCHEM"
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => navigateTo('calculator')}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-black font-extrabold text-sm hover:from-amber-400 hover:to-yellow-400 shadow-xl shadow-amber-500/20 flex items-center gap-2 hover:scale-[1.02] transition-all cursor-pointer"
                >
                  <Calculator className="w-4 h-4" />
                  <span>Estimate Carbon Recovery</span>
                </button>

                <a 
                  href={`https://wa.me/${whatsappNumber}?text=Hello%20Kaychem,%20I%20would%20like%20to%20inquire%20about%20your%20Elution%20and%20Boiler%20Services%20in%20Msasa.`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-[#18202f] hover:bg-[#202b3f] text-emerald-400 border border-emerald-500/40 font-bold text-sm flex items-center gap-2 transition-all hover:scale-[1.02]"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              {/* Key Trust Signals */}
              <div className="grid grid-cols-3 gap-4 pt-3.5 border-t border-white/10">
                <div>
                  <div className="text-xl sm:text-2xl font-black text-amber-400">99%+</div>
                  <div className="text-xs text-gray-400 font-medium">Stripping Efficiency</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-black text-white">24-48h</div>
                  <div className="text-xs text-gray-400 font-medium">Fast Turnaround</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-black text-amber-400">100%</div>
                  <div className="text-xs text-gray-400 font-medium">Fidelity &amp; CID Witnessed</div>
                </div>
              </div>

            </div>

            {/* Right Column: Visual Card with Official Flyer Branding */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-sm lg:max-w-[390px]">
                {/* Glowing border card */}
                <div className="relative rounded-2xl bg-[#12151e] border-2 border-amber-500/40 p-2.5 shadow-2xl shadow-amber-500/20 overflow-hidden group">
                  
                  {/* Actual Flyer Image - Uncropped with Real Falling Gold Stones */}
                  <div className="relative rounded-xl overflow-hidden aspect-square bg-black flex items-center justify-center">
                    <div className="relative w-full aspect-[576/556] overflow-hidden group-hover:scale-[1.03] transition-transform duration-500">
                      <img
                        src={flyerBase}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = '/kaychem-flyer.png';
                        }}
                        alt="Kaychem Gold Carbon Elution Services"
                        className="w-full h-full object-fill block select-none"
                      />

                      {/* Existing Flyer Gold Stones Falling 1-by-1 onto the Carbon Bed */}
                      <div
                        key={stoneCycle}
                        className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${
                          stonesFading ? 'opacity-0' : 'opacity-100'
                        }`}
                        aria-hidden="true"
                      >
                        {FLYER_STONES.map((stone) => {
                          const centerLeft = `calc(${stone.left} + ${parseFloat(stone.width) / 2}%)`;
                          const baseTop = `calc(${stone.top} + ${parseFloat(stone.height) * 0.88}%)`;
                          return (
                            <React.Fragment key={stone.id}>
                              {/* Approaching contact shadow on carbon surface */}
                              <span
                                className="absolute rounded-full bg-black/85 blur-[4px] animate-stone-shadow"
                                style={{
                                  left: centerLeft,
                                  top: baseTop,
                                  width: `calc(${stone.width} * 0.85)`,
                                  height: '4%',
                                  animationDelay: stone.delay,
                                  '--drop-dur': stone.dur,
                                  zIndex: stone.z - 2,
                                }}
                              />
                              {/* Fine carbon powder puff bursting outward on impact */}
                              <span
                                className="absolute rounded-full bg-neutral-700/75 ring-1 ring-amber-200/20 blur-[3px] animate-carbon-dust"
                                style={{
                                  left: centerLeft,
                                  top: baseTop,
                                  width: `calc(${stone.width} * 1.15)`,
                                  height: '5%',
                                  animationDelay: stone.delay,
                                  '--drop-dur': stone.dur,
                                  zIndex: stone.z - 1,
                                }}
                              />
                              {/* Real gold nugget layer from the flyer */}
                              <img
                                src={stone.src}
                                alt=""
                                className="absolute block drop-shadow-[0_6px_8px_rgba(0,0,0,0.65)] animate-real-stone-drop select-none"
                                style={{
                                  left: stone.left,
                                  top: stone.top,
                                  width: stone.width,
                                  height: stone.height,
                                  zIndex: stone.z,
                                  '--drop-y': stone.dropY,
                                  '--drift-x': stone.driftX,
                                  '--start-rot': stone.rot,
                                  '--tilt-impact': stone.impactTilt,
                                  '--tilt-rebound': stone.reboundTilt,
                                  '--sink-y': stone.sinkY,
                                  '--drop-dur': stone.dur,
                                  animationDelay: stone.delay,
                                }}
                              />
                            </React.Fragment>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Quick Feature Badges below card */}
                  <div className="mt-2.5 grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center gap-1.5 p-2 rounded-lg bg-black/60 border border-white/5 text-gray-300">
                      <Flame className="w-4 h-4 text-amber-400 shrink-0" />
                      <span className="truncate">115°C / 100 kPa Boilers</span>
                    </div>
                    <div className="flex items-center gap-1.5 p-2 rounded-lg bg-black/60 border border-white/5 text-gray-300">
                      <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span className="truncate">Ministry Approved</span>
                    </div>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
      )}

      {/* CORE CAPABILITIES & SERVICES WINDOW */}
      {activeTab === 'services' && (
      <section id="services" className="py-16 bg-[#0e111a] border-b border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs uppercase tracking-widest text-amber-400 font-bold mb-2">
              Comprehensive Metallurgy & Steam Solutions
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
              Engineered for Maximum Gold Recovery
            </h3>
            <p className="text-gray-400 text-sm sm:text-base mt-3">
              We provide mining enterprises, cooperatives, and small-to-large-scale miners with certified elution stripping and high-calibre boiler operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Card 1 */}
            <div className="bg-[#141824] rounded-2xl p-7 border border-white/10 hover:border-amber-500/50 transition-all duration-300 group hover:-translate-y-1 shadow-lg">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-6 group-hover:bg-amber-500 group-hover:text-black transition-all">
                <Sparkles className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                Gold Carbon Elution
              </h4>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                Advanced desorption of loaded activated carbon utilizing pressurized Zadra and Anglo American Research Laboratory (AARL) elution systems.
              </p>
              <ul className="space-y-2 text-xs text-gray-300 border-t border-white/5 pt-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>High recovery rates achieving &lt;50 g/t barren carbon</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Acid wash scaling removal (HCl) pre-treatment</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Efficient desorption of fine and coarse carbon</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Fidelity &amp; CID present on every elution run (by law)</span>
                </li>
              </ul>
            </div>

            {/* Card 2 */}
            <div className="bg-[#141824] rounded-2xl p-7 border border-white/10 hover:border-amber-500/50 transition-all duration-300 group hover:-translate-y-1 shadow-lg">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-6 group-hover:bg-amber-500 group-hover:text-black transition-all">
                <Flame className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                Certified Elution Boilers (B, C &amp; D)
              </h4>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                Custom-built 1,000 kg stainless and 6mm mild steel elution boilers powered by 9 heater elements and feed water pumps up to 115°C at 100 kPa.
              </p>
              <ul className="space-y-2 text-xs text-gray-300 border-t border-white/5 pt-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Approved by Chief Govt. Mining Engineer (Ministry of Mines)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Tested &amp; certified by Probitas Engineers</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Auto/manual pressure relief &amp; safety rupture protection</span>
                </li>
              </ul>
            </div>

            {/* Card 3 */}
            <div className="bg-[#141824] rounded-2xl p-7 border border-white/10 hover:border-amber-500/50 transition-all duration-300 group hover:-translate-y-1 shadow-lg">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-6 group-hover:bg-amber-500 group-hover:text-black transition-all">
                <Gauge className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                Electrowinning & Smelting
              </h4>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                Closed-circuit electrowinning cells with high surface area cathodes for direct gold deposition, followed by induction smelting into gold bars.
              </p>
              <ul className="space-y-2 text-xs text-gray-300 border-t border-white/5 pt-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Clean cathode sludge harvesting with zero loss</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Direct client witnessing of smelting and weighing</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Fidelity Gold Refinery &amp; CID compliant supervision</span>
                </li>
              </ul>
            </div>

            {/* Card 4 */}
            <div className="bg-[#141824] rounded-2xl p-7 border border-white/10 hover:border-amber-500/50 transition-all duration-300 group hover:-translate-y-1 shadow-lg">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-6 group-hover:bg-amber-500 group-hover:text-black transition-all">
                <Layers className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                Carbon Reactivation & Regeneration
              </h4>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                Restore spent carbon adsorption kinetics so your activated carbon can be recycled into CIP/CIL tanks with optimal activity.
              </p>
              <ul className="space-y-2 text-xs text-gray-300 border-t border-white/5 pt-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Thermal rotary kiln reactivation</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Screening and attrition loss minimization</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Substantial cost reduction on new carbon purchasing</span>
                </li>
              </ul>
            </div>

            {/* Card 5 */}
            <div className="bg-[#141824] rounded-2xl p-7 border border-white/10 hover:border-amber-500/50 transition-all duration-300 group hover:-translate-y-1 shadow-lg">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-6 group-hover:bg-amber-500 group-hover:text-black transition-all">
                <Fuel className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                Gold Mining Chemicals & Reagents
              </h4>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                Supply of high-grade process chemicals required for elution, leaching, cyanidation, pH control, and smelting fluxes.
              </p>
              <ul className="space-y-2 text-xs text-gray-300 border-t border-white/5 pt-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Sodium Cyanide (NaCN) & Caustic Soda (NaOH)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Hydrochloric acid (HCl) & activated coconut carbon</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Smelting fluxes (Borax, Silica, Soda Ash, Nitre)</span>
                </li>
              </ul>
            </div>

            {/* Card 6 */}
            <div className="bg-[#141824] rounded-2xl p-7 border border-white/10 hover:border-amber-500/50 transition-all duration-300 group hover:-translate-y-1 shadow-lg">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-6 group-hover:bg-amber-500 group-hover:text-black transition-all">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                Metallurgical Plant Consulting
              </h4>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                On-site auditing and troubleshooting of CIP/CIL circuits, boiler energy efficiency, and cyanide destruction compliance.
              </p>
              <ul className="space-y-2 text-xs text-gray-300 border-t border-white/5 pt-4">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Carbon-in-Leach gold recovery audits</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Boiler sizing and steam pipework engineering</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Tailings management & recovery optimization</span>
                </li>
              </ul>
            </div>

          </div>

        </div>
      </section>
      )}

      {/* BOILERS HIGHLIGHT & BLUEPRINT WINDOW */}
      {activeTab === 'boilers' && (
      <section id="boilers" className="py-16 relative bg-[#090b10] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[#121622] via-[#10131a] to-[#0a0c10] border border-amber-500/30 rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl relative overflow-hidden">
            <BoilerBlueprint whatsappNumber={whatsappNumber} />
          </div>
        </div>
      </section>
      )}

      {/* INTERACTIVE CARBON ELUTION & RECOVERY CALCULATOR WINDOW */}
      {activeTab === 'calculator' && (
      <section id="calculator" className="py-16 bg-[#0e111a] border-b border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-bold border border-amber-500/20 mb-3">
              <Calculator className="w-4 h-4" />
              <span>INTERACTIVE ESTIMATOR</span>
            </div>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
              Gold Carbon Elution Yield Estimator
            </h3>
            <p className="text-gray-400 text-sm sm:text-base mt-2">
              Calculate your projected gold recovery based on your carbon batch mass and head grade.
            </p>
          </div>

          <div className="max-w-4xl mx-auto bg-[#141824] rounded-3xl border border-amber-500/30 p-6 sm:p-10 shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              
              {/* Sliders & Inputs */}
              <div className="space-y-6">
                
                {/* Weight slider */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-semibold text-gray-300">
                      Loaded Carbon Weight (kg)
                    </label>
                    <span className="px-3 py-1 rounded-lg bg-black/60 font-mono text-amber-400 font-bold text-sm border border-white/10">
                      {carbonWeightKg.toLocaleString()} kg
                    </span>
                  </div>
                  <input 
                    type="range" 
                    min="200" 
                    max="5000" 
                    step="100"
                    value={carbonWeightKg}
                    onChange={(e) => setCarbonWeightKg(Number(e.target.value))}
                    className="w-full accent-amber-500 h-2 bg-gray-700 rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-gray-500 mt-1">
                    <span>200 kg (Small Batch)</span>
                    <span>1,000 kg</span>
                    <span>5,000 kg (Industrial Batch)</span>
                  </div>
                </div>

                {/* Grade slider */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-semibold text-gray-300">
                      Estimated Carbon Grade (g/tonne Au)
                    </label>
                    <span className="px-3 py-1 rounded-lg bg-black/60 font-mono text-amber-400 font-bold text-sm border border-white/10">
                      {carbonGradeGpt.toLocaleString()} g/t
                    </span>
                  </div>
                  <input 
                    type="range" 
                    min="500" 
                    max="12000" 
                    step="250"
                    value={carbonGradeGpt}
                    onChange={(e) => setCarbonGradeGpt(Number(e.target.value))}
                    className="w-full accent-amber-500 h-2 bg-gray-700 rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-gray-500 mt-1">
                    <span>500 g/t</span>
                    <span>3,500 g/t (Average)</span>
                    <span>12,000 g/t (High Grade)</span>
                  </div>
                </div>

                {/* Stripping Efficiency */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-semibold text-gray-300">
                      Kaychem Stripping Efficiency
                    </label>
                    <span className="px-3 py-1 rounded-lg bg-emerald-950/60 font-mono text-emerald-400 font-bold text-sm border border-emerald-500/20">
                      {strippingEfficiency}%
                    </span>
                  </div>
                  <input 
                    type="range" 
                    min="95" 
                    max="99.8" 
                    step="0.1"
                    value={strippingEfficiency}
                    onChange={(e) => setStrippingEfficiency(Number(e.target.value))}
                    className="w-full accent-emerald-500 h-2 bg-gray-700 rounded-lg cursor-pointer"
                  />
                  <span className="text-[11px] text-gray-400">
                    High-efficiency pressurized steam elution delivers 99%+ recovery down to barren levels.
                  </span>
                </div>

              </div>

              {/* Result Summary Box */}
              <div className="bg-gradient-to-b from-black to-[#0d1017] rounded-2xl p-6 border border-amber-500/40 text-center space-y-5 shadow-inner">
                
                <span className="text-xs uppercase tracking-widest text-gray-400 font-bold">
                  Projected Recovery
                </span>

                <div className="py-2">
                  <div className="text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-500 font-mono">
                    {Number(estimatedRecoveredGrams).toLocaleString()} g
                  </div>
                  <div className="text-sm font-bold text-gray-300 mt-1">
                    ≈ {estimatedOunces} Troy Ounces of Gold
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/10 text-left text-xs">
                  <div className="p-2.5 rounded-lg bg-white/5">
                    <div className="text-gray-400">Total Gold In Carbon</div>
                    <div className="font-bold text-white text-sm font-mono">{totalGoldGramsInCarbon.toFixed(1)} g</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/5">
                    <div className="text-gray-400">Est. Turnaround</div>
                    <div className="font-bold text-amber-400 text-sm font-mono">{estimatedTurnaround}</div>
                  </div>
                </div>

                <button 
                  onClick={handleWhatsAppQuote}
                  className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-extrabold text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-600/30 hover:scale-[1.02]"
                >
                  <MessageCircle className="w-5 h-5 fill-current" />
                  <span>Send Batch to WhatsApp</span>
                </button>

                <p className="text-[11px] text-gray-500">
                  *Note: Final yield depends on certified head assay and electrowinning cathode harvest.
                </p>

              </div>

            </div>
          </div>

        </div>
      </section>
      )}

      {/* 5-STEP ELUTION PROCESS WALKTHROUGH WINDOW */}
      {activeTab === 'process' && (
      <section id="process" className="py-16 bg-[#090b10] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs uppercase tracking-widest text-amber-400 font-bold mb-2">
              Transparent Metallurgical Process
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
              From Loaded Carbon to Bullion Bar
            </h3>
            <p className="text-gray-400 text-sm sm:text-base mt-2">
              Every step at our Msasa facility is executed with maximum precision, client visibility, and full statutory oversight with <strong>Fidelity &amp; CID</strong> present on every elution as required by law.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            
            {/* Step 1 */}
            <div className="bg-[#121520] p-6 rounded-2xl border border-white/5 relative group hover:border-amber-500/40 transition-all">
              <div className="text-3xl font-black text-amber-400/30 mb-2 font-mono">01</div>
              <h4 className="text-base font-bold text-white mb-2">Intake & Assaying</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Loaded carbon batch is weighed and verified under security cameras in Msasa. Representative head samples are taken for gold grade determination.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-[#121520] p-6 rounded-2xl border border-white/5 relative group hover:border-amber-500/40 transition-all">
              <div className="text-3xl font-black text-amber-400/30 mb-2 font-mono">02</div>
              <h4 className="text-base font-bold text-white mb-2">Acid Wash</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Dilute hydrochloric acid wash strips calcium carbonate, copper, and base metal scales, unblocking the carbon pores for pure gold elution.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-[#121520] p-6 rounded-2xl border border-white/5 relative group hover:border-amber-500/40 transition-all">
              <div className="text-3xl font-black text-amber-400/30 mb-2 font-mono">03</div>
              <h4 className="text-base font-bold text-white mb-2">Boiler Elution</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Our 9-element heated elution boilers circulate hot eluant (up to 115°C at 100 kPa, NaOH + NaCN) through the 1,000 kg vessel and trapping box into the pregnant circuit.
              </p>
            </div>

            {/* Step 4 */}
            <div className="bg-[#121520] p-6 rounded-2xl border border-white/5 relative group hover:border-amber-500/40 transition-all">
              <div className="text-3xl font-black text-amber-400/30 mb-2 font-mono">04</div>
              <h4 className="text-base font-bold text-white mb-2">Electrowinning</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Pregnant solution enters our high-efficiency electrowinning cells. Pure gold ions are electroplated onto stainless steel wire mesh cathodes.
              </p>
            </div>

            {/* Step 5 */}
            <div className="bg-[#121520] p-6 rounded-2xl border border-white/5 relative group hover:border-amber-500/40 transition-all">
              <div className="text-3xl font-black text-amber-400/30 mb-2 font-mono">05</div>
              <h4 className="text-base font-bold text-white mb-2">Smelting &amp; Bar Handover</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Gold sludge is calcined, smelted into bullion bars, and officially verified with Fidelity &amp; CID oversight before handover or refinery deposit.
              </p>
            </div>

          </div>

          {/* Statutory Compliance Callout: Fidelity & CID */}
          <div className="mt-8 p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-emerald-950/50 via-[#121824] to-amber-950/30 border border-emerald-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-emerald-400 font-bold mb-0.5">
                  100% Legal &amp; Regulatory Compliance
                </div>
                <h4 className="text-base sm:text-lg font-bold text-white">
                  Fidelity &amp; CID Present on Every Elution Run
                </h4>
                <p className="text-xs sm:text-sm text-gray-300 mt-1 leading-relaxed">
                  In strict compliance with Zimbabwean mining law, all carbon elution, electrowinning, and smelting operations at Kaychem include mandatory on-site verification by <strong>Fidelity Gold Refinery</strong> and <strong>ZRP CID</strong> officials.
                </p>
              </div>
            </div>
            <span className="px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-bold shrink-0">
              Statutory Gold Compliance
            </span>
          </div>

        </div>
      </section>
      )}

      {/* STRATEGIC LOCATION: MSASA ALONG MUTARE ROAD WINDOW */}
      {activeTab === 'location' && (
      <section id="location" className="py-16 bg-[#0e111a] border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-gradient-to-r from-[#141824] to-[#10131d] rounded-3xl border border-amber-500/30 p-8 sm:p-12 overflow-hidden shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-bold border border-amber-500/20">
                  <MapPin className="w-4 h-4" />
                  <span>PRIME MINING LOGISTICS HUB</span>
                </div>

                <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
                  Strategically Located at 26 Whites Way, Msasa
                </h3>

                <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                  Our processing and boiler facilities are located at <strong>26 Whites Way, Msasa</strong> (along Mutare Road), Harare. Msasa is Harare’s premier heavy industrial and mining supply corridor, offering fast transit access from major gold mining belts across Zimbabwe including Mashonaland East, Mutoko, Bindura, Shamva, Chegutu, and Manicaland.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                  <div className="p-4 rounded-xl bg-black/50 border border-white/5 space-y-1">
                    <span className="font-bold text-amber-400 flex items-center gap-1.5">
                      <Building2 className="w-4 h-4" /> Physical Address
                    </span>
                    <p className="text-gray-300">26 Whites Way, Msasa (Beside MSF Belgium Warehouse, Along Mutare Road), Harare</p>
                  </div>

                  <div className="p-4 rounded-xl bg-black/50 border border-white/5 space-y-1">
                    <span className="font-bold text-amber-400 flex items-center gap-1.5">
                      <Clock className="w-4 h-4" /> Operating Hours
                    </span>
                    <p className="text-gray-300">Mon - Sat: 07:30 - 17:30<br /><span className="text-emerald-400 font-semibold">24/7 continuous for active elution runs</span></p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 pt-2">
                  <a 
                    href={googleMapsUrl} 
                    target="_blank" 
                    rel="noreferrer"
                    className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm flex items-center gap-2 transition-all shadow-md"
                  >
                    <MapPin className="w-4 h-4" />
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <a 
                    href={`https://wa.me/${whatsappNumber}?text=Hello%20Kaychem,%20I%20am%20coming%20to%20your%20facility%20at%2026%20Whites%20Way,%20Msasa%20(beside%20MSF%20Belgium%20Warehouse),%20Harare.%20Pin:%20https://www.google.com/maps/search/?api=1%26query=${exactCoordinates}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-6 py-3 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/30 font-bold text-sm flex items-center gap-2 transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Get Directions on WhatsApp</span>
                  </a>
                </div>

              </div>

              {/* Map Preview Graphic */}
              <div className="lg:col-span-5">
                <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-black/80 p-5 space-y-4">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping"></div>
                      <span className="text-sm font-bold text-white">Facility Status: Open</span>
                    </div>
                    <span className="text-xs text-amber-400 font-mono">Beside MSF Belgium</span>
                  </div>

                  <div className="relative h-56 rounded-xl overflow-hidden border border-white/10 bg-[#1a202c]">
                    <iframe
                      title="Kaychem Pvt Ltd - 26 Whites Way, Msasa, Harare"
                      src={googleMapsEmbedUrl}
                      className="w-full h-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>

                  <div className="flex items-center justify-between text-[11px] bg-white/5 px-3 py-2 rounded-lg border border-white/5">
                    <span className="text-gray-300 font-mono">GPS: -17.849232, 31.126521</span>
                    <a
                      href={googleMapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-amber-400 hover:underline font-semibold flex items-center gap-1"
                    >
                      <span>Exact Pin</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  <div className="text-xs text-gray-400 space-y-1">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-400" />
                      <span>Dedicated heavy offloading bay for carbon bags & drums</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-amber-400" />
                      <span>Armed security escort support available upon request</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>
      )}

      {/* CONTACT & BOOKING FORM WINDOW */}
      {activeTab === 'quote' && (
      <section id="contact" className="py-16 bg-[#090b10] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Contact Info */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="text-xs uppercase tracking-widest text-amber-400 font-bold">
                  Get In Touch
                </span>
                <h3 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">
                  Ready to Process Your Carbon?
                </h3>
                <p className="text-gray-400 text-sm sm:text-base mt-3 leading-relaxed">
                  Reach out today to schedule your carbon elution run, book industrial boiler hire, or discuss tailored metallurgical support for your mine.
                </p>
              </div>

              <div className="space-y-4">
                <a 
                  href={`tel:${phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-[#141824] border border-white/5 hover:border-amber-500/40 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400 group-hover:bg-amber-500 group-hover:text-black transition-all">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">Direct Call / Hotline</div>
                    <div className="text-base font-bold text-white group-hover:text-amber-400 transition-colors">
                      {phone}
                    </div>
                  </div>
                </a>

                <a 
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-[#141824] border border-white/5 hover:border-emerald-500/40 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                    <MessageCircle className="w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">WhatsApp Instant Chat</div>
                    <div className="text-base font-bold text-white group-hover:text-emerald-400 transition-colors">
                      Fastest Response Time
                    </div>
                  </div>
                </a>

                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-[#141824] border border-white/5 hover:border-amber-500/40 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400 group-hover:bg-amber-500 group-hover:text-black transition-all">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">Msasa Plant (Open in Maps)</div>
                    <div className="text-sm font-semibold text-white group-hover:text-amber-400 transition-colors">
                      26 Whites Way, Msasa (Along Mutare Road), Harare, Zimbabwe
                    </div>
                  </div>
                </a>
              </div>
            </div>

            {/* Right Booking Form */}
            <div className="lg:col-span-7 bg-[#141824] rounded-3xl border border-white/10 p-8 sm:p-10 shadow-2xl">
              <h4 className="text-2xl font-bold text-white mb-2">Request an Elution / Boiler Quote</h4>
              <p className="text-gray-400 text-xs sm:text-sm mb-6">
                Fill out the details below and our metallurgical team in Msasa will contact you immediately.
              </p>

              {submitted ? (
                <div className="p-6 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h5 className="text-lg font-bold text-white">Thank You for Choosing Kaychem!</h5>
                  <p className="text-sm text-gray-300">
                    Your inquiry has been received. You can also send this directly to our metallurgical desk on WhatsApp for immediate priority scheduling:
                  </p>
                  <a 
                    href={`https://wa.me/${whatsappNumber}?text=Hi%20Kaychem,%20I%20just%20submitted%20a%20request%20for%20${quoteForm.service}%20(${quoteForm.carbonQuantity}).%20My%20name%20is%20${quoteForm.name}.`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-sm transition-all"
                  >
                    <MessageCircle className="w-5 h-5 fill-current" />
                    <span>Open in WhatsApp Now</span>
                  </a>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                        Your Full Name / Mining Company
                      </label>
                      <input 
                        type="text" 
                        required
                        placeholder="e.g. John Moyo / Shamva Mining Co."
                        value={quoteForm.name}
                        onChange={(e) => setQuoteForm({...quoteForm, name: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-amber-400"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                        Phone / WhatsApp Number
                      </label>
                      <input 
                        type="text" 
                        required
                        placeholder="+263 77 ..."
                        value={quoteForm.phone}
                        onChange={(e) => setQuoteForm({...quoteForm, phone: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                        Service Required
                      </label>
                      <select 
                        value={quoteForm.service}
                        onChange={(e) => setQuoteForm({...quoteForm, service: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white text-sm focus:outline-none focus:border-amber-400"
                      >
                        <option value="Gold Carbon Elution">Gold Carbon Elution</option>
                        <option value="Industrial Boiler Hire / Steam">Industrial Boiler Hire / Steam</option>
                        <option value="Electrowinning & Smelting">Electrowinning & Smelting</option>
                        <option value="Carbon Reactivation">Carbon Reactivation</option>
                        <option value="Chemicals Supply">Chemicals Supply</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                        Carbon Batch Quantity (Est.)
                      </label>
                      <input 
                        type="text" 
                        placeholder="e.g. 500kg, 1 Tonne, 2.5 Tonnes"
                        value={quoteForm.carbonQuantity}
                        onChange={(e) => setQuoteForm({...quoteForm, carbonQuantity: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                      Batch Notes / Specific Requirements (Optional)
                    </label>
                    <textarea 
                      rows={3}
                      placeholder="Specify your mine location, expected date for delivery to Msasa, or custom boiler questions..."
                      value={quoteForm.message}
                      onChange={(e) => setQuoteForm({...quoteForm, message: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-amber-400"
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-black font-extrabold text-base transition-all shadow-xl shadow-amber-500/20 hover:scale-[1.01]"
                  >
                    Submit Batch Request for Best Results
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>
      </section>
      )}
      </main>

      {/* FOOTER */}
      <footer className="relative z-10 bg-black border-t border-white/10 py-12 text-gray-400 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-white/10">
            
            <div className="md:col-span-2 space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-md bg-amber-500 flex items-center justify-center font-black text-black">
                  <Flame className="w-4 h-4 fill-current" />
                </div>
                <div className="text-xl font-black tracking-wider text-white">
                  <KaychemWordmark /> <span className="text-xs text-gray-400 font-normal">Pvt Ltd</span>
                </div>
              </div>
              <p className="max-w-sm text-gray-400 text-xs leading-relaxed">
                Leaders in Gold Carbon Elution and Industrial Boilers for gold processing. Dedicated to maximum bullion recovery, rapid cycle turnaround, and transparent metallurgical service in Zimbabwe.
              </p>
              <div className="text-amber-400 font-semibold italic text-xs">
                "FOR BEST RESULTS, CHOOSE KAYCHEM"
              </div>
            </div>

            <div>
              <div className="text-white font-bold mb-3 text-sm">Services</div>
              <ul className="space-y-2">
                <li><button type="button" onClick={() => navigateTo('services')} className="hover:text-amber-400 cursor-pointer">Gold Carbon Elution</button></li>
                <li><button type="button" onClick={() => navigateTo('boilers')} className="hover:text-amber-400 cursor-pointer">Industrial Boilers for Gold Processing</button></li>
                <li><button type="button" onClick={() => navigateTo('services')} className="hover:text-amber-400 cursor-pointer">Electrowinning &amp; Smelting</button></li>
                <li><button type="button" onClick={() => navigateTo('services')} className="hover:text-amber-400 cursor-pointer">Carbon Reactivation &amp; Regeneration</button></li>
                <li><button type="button" onClick={() => navigateTo('services')} className="hover:text-amber-400 cursor-pointer">Mining Chemicals &amp; Reagents</button></li>
              </ul>
            </div>

            <div>
              <div className="text-white font-bold mb-3 text-sm">Location</div>
              <p className="text-gray-400 mb-2">
                26 Whites Way, Msasa<br />
                Along Mutare Road<br />
                Harare, Zimbabwe
              </p>
              <p className="text-amber-400 font-mono font-semibold">
                Mutare Road Transport Corridor
              </p>
            </div>

          </div>

          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-gray-500">
            <div>
              © {new Date().getFullYear()} KAYCHEM Pvt Ltd. All rights reserved.
            </div>
            <div className="flex items-center gap-4">
              <span>Gold Processing Solutions</span>
              <span>•</span>
              <span>26 Whites Way, Msasa, Harare</span>
            </div>
          </div>
        </div>
      </footer>

      {/* PERSISTENT FLOATING CALL & WHATSAPP BUTTONS (FOR ZIMBABWE CLIENTS) */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col sm:flex-row items-end sm:items-center gap-2">
        <a 
          href={`tel:${phone.replace(/\s+/g, '')}`}
          className="group flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs shadow-2xl shadow-amber-500/40 hover:scale-105 transition-all"
          aria-label="Call Kaychem"
        >
          <Phone className="w-4 h-4 fill-black" />
          <span className="hidden sm:inline">Call {phone}</span>
          <span className="sm:hidden font-bold">Call Us</span>
        </a>

        <a 
          href={`https://wa.me/${whatsappNumber}?text=Hello%20Kaychem,%20I%20am%20interested%20in%20your%20Gold%20Carbon%20Elution%20and%20Boiler%20Services.`}
          target="_blank"
          rel="noreferrer"
          className="group flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs shadow-2xl shadow-emerald-500/50 hover:scale-105 transition-all"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-4 h-4 fill-black" />
          <span className="hidden sm:inline">WhatsApp Kaychem</span>
          <span className="sm:hidden font-bold">WhatsApp</span>
        </a>
      </div>

    </div>
  );
}
